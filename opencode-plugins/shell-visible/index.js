import fs from "node:fs";

const switchFile = "/root/workspaces/tools/state/shell-visible.off";
const detach = /(^|[\s;&|])(setsid|nohup|daemonize|systemd-run|disown)(\s|$)/;
const codex = /\b(?:codex-role|codex-swarm|codex-atom|codex\s+exec)\b/;
const shellWord = /(?:\\[\s\S]|"(?:\\[\s\S]|[^"\\])*"|'[^']*'|[^\s;&|<>"'\\])+/;
const shellToken = new RegExp(/&&|&>>?|>>?|[;&|<>]/.source + "|" + shellWord.source, "g");
const writeRedirect = /&>>?|\d*(?:>>|>\||>&|<>|>)/;
const readRedirect = /\d*(?:<<<|<<-|<<|<&|<)/;
const boundary = /[;\n&|]+/;
const comment = /#[^\n]*/;
const writeToken = new RegExp(
  "(" + writeRedirect.source + ")|(" + readRedirect.source + ")|(" +
  boundary.source + ")|" + comment.source + "|(" + shellWord.source + ")",
  "g",
);
const repositoryPath = /^\/root\/workspaces\/(?:projects|tools)(?:\/|$)/;

function isRepositoryPath(word) {
  const path = word?.replace(/^(['"])([\s\S]*)\1$/, "$2");
  return path !== undefined && repositoryPath.test(path) && !path.includes("/.agent-work/");
}

function sedWritesRepository(args) {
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
    } else if (parseOptions && /^(?:-[ef]|--(?:expression|file)(?:=|$))/.test(arg)) {
      hasScript = true;
      if (/^(?:-[ef]|--expression|--file)$/.test(arg)) index += 1;
    } else if (!parseOptions || !arg.startsWith("-") || arg === "-") {
      operands.push(arg);
    }
  }
  return inPlace && operands.slice(hasScript ? 0 : 1).some(isRepositoryPath);
}

function commandWritesRepository([program, ...args]) {
  switch (program) {
    case "cp":
    case "mv":
    case "install":
      return isRepositoryPath(args.at(-1));
    case "sed":
      return sedWritesRepository(args);
    case "tee":
      return args.some(isRepositoryPath);
    default:
      return false;
  }
}

function writesRepository(command) {
  const tokens = [...command.matchAll(writeToken)];
  let words = [];
  for (let index = 0; index < tokens.length; index += 1) {
    const [, write, read, separator, word] = tokens[index];
    if (write || read) {
      const target = tokens[index + 1]?.[4];
      if (target === undefined) continue;
      if (write && isRepositoryPath(target)) return true;
      index += 1;
    } else if (separator) {
      if (commandWritesRepository(words)) return true;
      words = [];
    } else if (word !== undefined) {
      words.push(word);
    }
  }
  return commandWritesRepository(words);
}

function findDenial(input, output) {
  if (process.env.SHELL_VISIBLE_OFF === "1" || fs.existsSync(switchFile)) return;

  const tool = input?.tool ?? input?.name;
  if (tool !== "bash" && tool !== "shell") return;

  const args = output?.args ?? input?.args ?? input?.input;
  const command = args?.command;
  if (typeof command !== "string") return;

  if (detach.test(command)) return ["detach", "keep the process attached to the Shell"];
  if (codex.test(command) && args.background !== true) {
    return ["codex_foreground", "retry with background: true"];
  }

  const tokens = [...command.matchAll(shellToken)];
  if (tokens.some(([token], index) => token === "&" && command[tokens[index].index - 1] === " ")) {
    return ["background_chain", "use the Shell background option"];
  }

  if (writesRepository(command)) {
    return ["lead_write", "use a path under .agent-work for Shell writes"];
  }
}

function beforeExecute(input, output) {
  let denial;
  try {
    denial = findDenial(input, output);
  } catch {
    return;
  }

  if (denial) {
    const [code, reason] = denial;
    const error = new Error(`VISIBLE[DENY] ${code}: ${reason}`);
    error.code = code;
    throw error;
  }
}

function setup(ctx) {
  try {
    const tool = ctx?.tool;
    if (typeof tool?.hook === "function") tool.hook("execute.before", beforeExecute);
  } catch {
    return;
  }
}

export default { id: "shell-visible", setup };
