import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const warningLog = "/root/workspaces/tools/state/shell-visible.log";
const database = "/root/.local/share/opencode/opencode.db";
const leadSessions = new Map();
const detachProgram = /^(?:setsid|nohup|daemonize|systemd-run|disown)$/;
const codexProgram = /^(?:codex-role|codex-swarm|codex-atom)$/;
const shellWord = /(?:\\[\s\S]|"(?:\\[\s\S]|[^"\\])*"|'[^']*'|[^\s;&|<>"'\\])+/;
const writeRedirect = /&>>?|\d*(?:>>|>\||>&|<>|>)/;
const readRedirect = /\d*(?:<<<|<<-|<<|<&|<)/;
const boundary = /&&|;;?&|[;\n&|]/;
const comment = /#[^\n]*/;
const writeToken = new RegExp(
  "(" + writeRedirect.source + ")|(" + readRedirect.source + ")|(" +
  boundary.source + ")|" + comment.source + "|(" + shellWord.source + ")",
  "g",
);
const destinationPart = /\\[\s\S]|'[^']*'|`(?:\\[\s\S]|[^`\\])*`|\$[({]|["$]|[^\s;&|<>"'`\\$]+/y;
const expansionPart = /\\[\s\S]|'[^']*'|`(?:\\[\s\S]|[^`\\])*`|\$[({]|["(){}]/g;
const doubleQuotedPart = /\\[\s\S]|`(?:\\[\s\S]|[^`\\])*`|\$[({]|"/g;
const unknownDestination = /[$`*?\[]/;
const protectedPath = /^\/root\/(?:workspaces\/(?:projects|tools)|\.config\/opencode|\.codex|\.agents)(?=\/|$)/;
const launcherValueOptions = {
  tmux: ["-c", "-f", "-L", "-S", "-T"],
  pm2: ["-n", "-i", "-o", "-e", "-l", "-u", "--name", "--instances", "--output", "--error", "--log", "--user", "--cwd"],
  systemctl: ["-H", "-M", "-t", "-p", "-s", "--host", "--machine", "--type", "--property", "--signal", "--root"],
  docker: ["-H", "-l", "-f", "-p", "--host", "--context", "--config", "--log-level", "--file", "--project-name", "--project-directory", "--env-file"],
  "docker-compose": ["-f", "-p", "--file", "--project-name", "--project-directory", "--env-file"],
};

function isProtectedPath(path, directory) {
  if (typeof path !== "string" || path.length === 0) return false;
  const target = resolve(directory ?? process.cwd(), path);
  const root = protectedPath.exec(target)?.[0];
  if (!root) return false;
  const scratch = `${root}/.agent-work`;
  return target !== scratch && !target.startsWith(`${scratch}/`);
}

function sedDestinations(args) {
  let inPlace = false;
  let hasScript = false;
  let parseOptions = true;
  const operands = [];
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (parseOptions && arg === "--") {
      parseOptions = false;
    } else if (parseOptions && /^(?:-[Enrsuz]*i|--in-place(?:=|$))/.test(arg)) {
      inPlace = true;
    } else if (parseOptions && /^(?:-[Enrsuz]*[ef]|--(?:expression|file)(?:=|$))/.test(arg)) {
      hasScript = true;
      if (/^(?:-[Enrsuz]*[ef]|--expression|--file)$/.test(arg)) index += 1;
    } else if (!parseOptions || !arg.startsWith("-") || arg === "-") {
      operands.push(arg);
    }
  }
  return inPlace ? operands.slice(hasScript ? 0 : 1).filter((arg) => arg !== "-") : [];
}

function isSecretPath(path, directory) {
  return typeof path === "string" && path.length > 0 &&
    /(?:^|\/)secrets(?:\/|$)/.test(resolve(directory ?? process.cwd(), path.replace(/^~\//, "/root/")));
}

function commandDestinations([program, ...args], includeSecretOnlyWriters) {
  switch (program) {
    case "cp":
    case "mv":
    case "install":
      return args.slice(-1);
    case "sed":
      return sedDestinations(args);
    case "tee": {
      const optionsEnd = args.indexOf("--");
      return args.filter((arg, index) =>
        arg === "-" || !arg.startsWith("-") || (optionsEnd !== -1 && index > optionsEnd));
    }
    case "mkdir":
    case "touch":
    case "truncate":
      return includeSecretOnlyWriters ? args.filter((arg) => !arg.startsWith("-")) : [];
    default:
      return [];
  }
}

// Keep whitespace and operators inside quotes and expansions in the same word.
function destinationGroupEnd(command, start, opening) {
  const closing = opening === "(" ? ")" : opening === "{" ? "}" : '"';
  const parts = new RegExp(opening === '"' ? doubleQuotedPart : expansionPart);
  parts.lastIndex = start;
  let depth = 1;
  for (let part; (part = parts.exec(command));) {
    const value = part[0];
    if (value === closing && --depth === 0) return parts.lastIndex;
    if (value === opening) depth += 1;
    if (value === "$(" || value === "${" || value === '"') {
      parts.lastIndex = destinationGroupEnd(command, parts.lastIndex, value.at(-1));
    }
  }
  return command.length;
}

function* destinationTokens(command) {
  const tokens = new RegExp(writeToken);
  for (let token; (token = tokens.exec(command));) {
    if (token[4] !== undefined) {
      let end = token.index;
      destinationPart.lastIndex = end;
      for (let part; (part = destinationPart.exec(command));) {
        end = destinationPart.lastIndex;
        if (part[0] === "$(" || part[0] === "${" || part[0] === '"') {
          end = destinationGroupEnd(command, end, part[0].at(-1));
          destinationPart.lastIndex = end;
        }
      }
      if (end > token.index) {
        token[4] = command.slice(token.index, end);
        tokens.lastIndex = end;
      }
      if (token[4].replace(/\\\n/g, "") === "") continue;
    }
    yield token;
  }
}

function* shellDestinations(command, includeSecretOnlyWriters = false) {
  const tokens = [...destinationTokens(command)];
  let words = [];
  for (let index = 0; index < tokens.length; index += 1) {
    const [, write, read, separator, word] = tokens[index];
    if (write || read) {
      const operand = tokens[index + 1]?.[4];
      if (operand === undefined) continue;
      const target = unquoteShellWord(operand);
      const descriptor = write?.endsWith(">&") && /^(?:\d+|-)$/.test(target);
      if (write && !descriptor) yield [target, true];
      index += 1;
    } else if (separator) {
      for (const target of commandDestinations(words, includeSecretOnlyWriters)) yield [target, words[0] !== "install"];
      words = [];
    } else if (word !== undefined) {
      if (!words.length && /^[a-zA-Z_]\w*=/.test(word)) continue;
      const literal = unquoteShellWord(word);
      words.push(words.length ? literal : literal.split("/").at(-1));
    }
  }
  for (const target of commandDestinations(words, includeSecretOnlyWriters)) yield [target, words[0] !== "install"];
}

function shellWriteDenial(command, directory) {
  let protectedDestination = false;
  for (const [word, checkUnknown] of shellDestinations(command)) {
    if (checkUnknown && unknownDestination.test(word)) {
      return ["write_unknown", "destination is not statically known; write through .agent-work or a delegated atom"];
    }
    if (isProtectedPath(word, directory)) protectedDestination = true;
  }
  if (protectedDestination) return ["lead_write", "use a path under .agent-work for Shell writes"];
}

function skipLauncherOptions(args, start, valueOptions) {
  let index = start;
  while (args[index]?.startsWith("-") && args[index] !== "-") {
    const option = args[index++];
    if (option === "--") break;
    if (valueOptions?.includes(option) && index < args.length) index += 1;
  }
  return index;
}

function commandUsesLauncher([program, ...args]) {
  const valueOptions = Object.hasOwn(launcherValueOptions, program) ? launcherValueOptions[program] : undefined;
  const subcommandIndex = skipLauncherOptions(args, 0, valueOptions);
  const subcommand = args[subcommandIndex];
  switch (program) {
    case "pm2":
      return /^(?:start|restart|reload|resurrect|save|startup)$/.test(subcommand);
    case "tmux":
      return args.length === 0 ||
        /^(?:new|new-session|neww|new-window|attach|start|splitw|split-window|respawnp|respawn-pane|respawnw|respawn-window)$/.test(subcommand);
    case "screen":
      return args.length === 0 || /^-(?:[dDm]*m[dDm]*S?|S)$/.test(args[0]);
    case "byobu":
      return commandUsesLauncher(["tmux", ...args]) || commandUsesLauncher(["screen", ...args]);
    case "abduco":
      return /^-[Acn]$/.test(args[0]);
    case "dtach":
      return /^-[AcnN]$/.test(args[0]);
    case "at":
    case "batch":
    case "crontab":
      return args.length !== 1 || args[0] !== "-l";
    case "systemctl":
      return /^(?:start|restart|enable|daemon-reload)$/.test(subcommand);
    case "service":
      return /^(?:start|restart)$/.test(args[skipLauncherOptions(args, subcommandIndex + 1)]);
    case "docker":
    case "docker-compose": {
      const verb = program === "docker" && subcommand === "compose"
        ? args[skipLauncherOptions(args, subcommandIndex + 1, launcherValueOptions["docker-compose"])]
        : subcommand;
      return verb === "up" && args.some((arg) => arg === "-d" || arg === "--detach");
    }
    default:
      return false;
  }
}

function unquoteShellWord(word) {
  return word.replace(/'([^']*)'|"((?:\\[\s\S]|[^"\\])*)"|\\([\s\S])/g,
    (_, singleQuoted, doubleQuoted, escaped) => {
      if (singleQuoted !== undefined) return singleQuoted;
      if (doubleQuoted !== undefined) return doubleQuoted.replace(/\\\n|\\([$\x60"\\])/g, "$1");
      return escaped === "\n" ? "" : escaped;
    });
}

function* shellCommands(tokens) {
  let words = [];
  for (let index = 0; index < tokens.length; index += 1) {
    const [, write, read, separator, word] = tokens[index];
    if (write || read) {
      if (tokens[index + 1]?.[4] !== undefined) index += 1;
    } else if (separator) {
      if (words.length) yield words;
      words = [];
    } else if (word !== undefined) {
      if (!words.length && /^[a-zA-Z_]\w*=/.test(word)) continue;
      const literal = unquoteShellWord(word);
      words.push(words.length ? literal : literal.split("/").at(-1));
    }
  }
  if (words.length) yield words;
}

function gitDenial(args) {
  const hooksBypass = ["hooks_bypass", "git hooks cannot be bypassed; commit through the normal path"];
  const mutation = ["git_mutation", "use an authorized form for Git mutations"];

  let index = 0;
  while (args[index]?.startsWith("-")) {
    const option = args[index++];
    if (/^(?:-c|--config-env=)core\.hooksPath=/i.test(option) ||
        (["-c", "--config-env"].includes(option) && /^core\.hooksPath=/i.test(args[index]))) return hooksBypass;
    if (["-c", "-C", "--git-dir", "--work-tree", "--namespace", "--config-env"].includes(option)) index += 1;
  }

  const subcommand = args[index++];
  const operands = args.slice(index);
  if (/^(?:clean|filter-repo|filter-branch|revert|restore|rm|stash)$/.test(subcommand) ||
      (subcommand === "reset" && operands.includes("--hard")) ||
      (subcommand === "checkout" && (operands.includes("--") || operands.includes(".") || operands.some((arg) => arg.includes("opencode"))) &&
        !(operands[0] === "-b" && operands[1]?.includes("wip-snapshot"))) ||
      (subcommand === "worktree" && operands[0] === "remove")) return mutation;
  if (subcommand === "config" && operands.some((arg) => /^core\.hooksPath$/i.test(arg)) &&
      operands.join(" ") !== "--global core.hooksPath /root/workspaces/projects/.githooks" &&
      !operands.includes("--get")) return hooksBypass;
  if (subcommand !== "commit" && subcommand !== "push") return;
  const valueOptions = subcommand === "commit"
    ? ["-m", "--message", "-F", "--file", "-C", "--reuse-message", "-c", "--reedit-message", "-t", "--template", "--author", "--date", "--fixup", "--squash", "--cleanup", "--trailer", "--pathspec-from-file"]
    : ["--repo", "--receive-pack", "--exec", "-o", "--push-option"];
  for (; index < args.length && args[index] !== "--"; index += 1) {
    if (args[index] === "--no-verify" || (subcommand === "commit" && args[index] === "-n")) return hooksBypass;
    if (subcommand === "push" && /^(?:--force(?:-|=|$)|-[a-zA-Z]*f[a-zA-Z]*$|\+)/.test(args[index])) {
      return ["force_push", "force-push is prohibited"];
    }
    if (valueOptions.includes(args[index])) index += 1;
  }
  if (subcommand === "push") {
    const remoteIndex = operands.findIndex((arg) => !["-u", "-q", "--quiet", "--set-upstream"].includes(arg));
    const refs = operands.slice(remoteIndex + 1);
    if (operands[remoteIndex] !== "origin" || !refs.length || refs.some((ref) => /^(?:[-+])|:/.test(ref))) return mutation;
  }
}

function readSessionParent(sessionID) {
  const { DatabaseSync } = process.getBuiltinModule("node:sqlite");
  const db = new DatabaseSync(database, { readOnly: true });
  try {
    return db.prepare("SELECT parent_id FROM session_v2 WHERE id = ?").get(sessionID)?.parent_id;
  } finally {
    db.close();
  }
}

function isLeadSession(sessionID) {
  if (!sessionID) return false;
  try {
    if (!leadSessions.has(sessionID)) {
      leadSessions.set(sessionID, readSessionParent(sessionID) === null);
    }
    return leadSessions.get(sessionID);
  } catch {
    return false;
  }
}

const classBViolations = new Set([
  "lead_tool_write", "detach", "codex_foreground", "background_chain", "write_unknown", "lead_write", "launcher",
]);

function findFinding(event, ctx) {
  const tool = event?.tool ?? event?.name;
  const directory = event?.directory ?? event?.cwd ?? ctx?.directory ?? ctx?.cwd;
  const args = event?.input;
  const secretWrite = ["secret_write", "writing to secrets is prohibited"];
  if (tool === "write" || tool === "edit") {
    const path = args?.path ?? args?.filePath;
    if (typeof path !== "string" || !path.trim() || path.includes("\0")) {
      return ["tool_write_unknown", "write destination cannot be determined; specify a valid path"];
    }
    if (isSecretPath(path, directory)) return secretWrite;
    if (isProtectedPath(path, directory) && isLeadSession(event.sessionID)) {
      return ["lead_tool_write", "delegate repo writes to codex-role builder"];
    }
    return;
  }

  if (tool !== "bash" && tool !== "shell") return;

  const command = args?.command;
  if (typeof command !== "string") return;

  const tokens = [...command.matchAll(writeToken)];
  const commands = [...shellCommands(tokens)];
  for (const [program, ...operands] of commands) {
    if (program === "rm") return ["unsafe_remove", "use safe-delete for file deletion"];
    if (/^(?:kill|killall|pkill)$/.test(program) && !(program === "kill" && operands[0] === "-0")) {
      return ["agent_stop", "stopping processes requires operator authorization"];
    }
    if (program === "git") {
      const finding = gitDenial(operands);
      if (finding) return finding;
    }
  }
  for (const [path] of shellDestinations(command, true)) {
    if (isSecretPath(path, directory)) return secretWrite;
  }

  if (commands.some(([program]) => detachProgram.test(program))) {
    return ["detach", "keep the process attached to the Shell"];
  }
  if (args.background !== true && commands.some(([program, subcommand]) =>
    codexProgram.test(program) || (program === "codex" && subcommand === "exec")
  )) {
    return ["codex_foreground", "retry with background: true"];
  }

  if (tokens.some(([, , , separator]) => separator === "&")) {
    return ["background_chain", "use the Shell background option"];
  }

  if (isLeadSession(event.sessionID)) {
    const writeDenial = shellWriteDenial(command, directory);
    if (writeDenial) return writeDenial;
  }

  if (commands.some(commandUsesLauncher)) {
    return ["launcher", "start long-lived processes outside the agent: they are operator-owned services"];
  }
}

function beforeExecute(event, ctx) {
  const finding = findFinding(event, ctx);
  if (!finding) return;
  const [code, reason] = finding;
  let warnOnly = false;
  if (classBViolations.has(code)) {
    try {
      warnOnly = execFileSync("/root/workspaces/tools/bin/gates-mode", ["--mode"],
        { encoding: "utf8", timeout: 2000, stdio: ["ignore", "pipe", "pipe"] }).trim() === "warn";
    } catch {
      // A policy read failure preserves the existing refusal.
    }
  }
  if (warnOnly) {
    const tool = event.tool ?? event.name;
    const sessionID = typeof event.sessionID === "string" ? event.sessionID : null;
    const warning = `VISIBLE[WARN] ${code}: ${JSON.stringify({ tool, sessionID })}\n`;
    process.stderr.write(warning);
    try {
      fs.appendFileSync(warningLog, warning, { mode: 0o600 });
    } catch {
      process.stderr.write("VISIBLE[WARN] could not write shell-visible.log\n");
    }
    return;
  }

  const error = new Error(`VISIBLE[DENY] ${code}: ${reason}`);
  error.code = code;
  throw error;
}

export function createHooks(ctx) {
  return {
    "tool.execute.before": (event) => beforeExecute(event, ctx),
    "tool.execute.after": () => {},
  };
}

async function setup(ctx) {
  let active = false;
  try {
    const tool = ctx?.tool;
    if (typeof tool?.hook !== "function") return;
    const hooks = createHooks(ctx);
    await tool.hook("execute.before", (event) => {
      if (active) return hooks["tool.execute.before"](event);
    });
    await tool.hook("execute.after", (input, output) => {
      if (active) return hooks["tool.execute.after"](input, output);
    });
    active = true;
  } catch {
    return;
  }
}

export default { id: "shell-visible", setup };
