// Kill switch: set DELEGATION_ENFORCE_OFF=1 or create
// /root/workspaces/tools/state/delegation-enforce.off.
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { promisify } from "node:util";

const toolsRoot = "/root/workspaces/tools";
const gate = toolsRoot + "/bin/delegation-gate";
const offFile = toolsRoot + "/state/delegation-enforce.off";
const database = "/root/.local/share/opencode/opencode.db";
const workTools = new Set(["shell", "bash", "write", "edit", "execute", "subagent", "task"]);
const commandTools = new Set(["shell", "bash", "execute"]);
const execFileAsync = promisify(execFile);

function delegationLaunch(tool, args) {
  if (!commandTools.has(tool)) return null;
  const command = typeof args === "string" ? args : args?.command ?? args?.cmd;
  if (typeof command !== "string") return null;
  // Keep the recovery path open for a standalone invocation of either installed launcher.
  const match = /^\/root\/workspaces\/tools\/bin\/(codex-role|codex-swarm)(?:[ \t]+[\w./:@%+=,-]+)+$/
    .exec(command.trim());
  return match ? { command: command.trim(), launcher: match[1] } : null;
}

function readCounts(stdout) {
  const [line] = stdout.trim().split(/\r?\n/, 1);
  // The gate may forward JSON itself when jq is installed.
  if (line.startsWith("{")) return JSON.parse(line);
  const counts = {};
  for (const field of line.split(/\s+/)) {
    const [key, value, extra] = field.split("=");
    if (key !== "verdict" && key !== "codex" && key !== "shell_budgeted") continue;
    if (Object.hasOwn(counts, key) || extra !== undefined || !value) return {};
    if (key !== "verdict" && !/^\d+$/.test(value)) return {};
    counts[key] = key === "verdict" ? value : Number(value);
  }
  return counts;
}

async function readParentID(sessionID) {
  const { DatabaseSync } = await import("node:sqlite");
  const db = new DatabaseSync(database, { readOnly: true });
  try {
    return db.prepare("SELECT parent_id FROM session_v2 WHERE id = ?").get(sessionID)?.parent_id;
  } finally {
    db.close();
  }
}

export function createHooks({
  runGate = execFileAsync, fileExists = existsSync, getParentID = readParentID, env = process.env,
} = {}) {
  async function beforeExecute(input, output) {
    const tool = input?.tool ?? input?.name;
    const sessionID = input?.sessionID;
    const args = output?.args ?? input?.args ?? input?.input;
    const launch = delegationLaunch(tool, args);
    if (launch) {
      if (!/^ses_[A-Za-z0-9]+$/.test(sessionID ?? "")) {
        throw new Error("DELEGATION[DENY]: missing or invalid OpenCode session ID");
      }
      // Only codex-role accepts --opencode-session-id; codex-swarm rejects unknown options.
      if (launch.launcher !== "codex-role") return;
      // The shell tool exports its session ID. Bind the launcher to the
      // current hook invocation so it can reject an inconsistent environment.
      const boundCommand = `${launch.command} --opencode-session-id ${sessionID}`;
      if (output?.args !== undefined) {
        output.args = typeof args === "string" ? boundCommand : {
          ...args, [args.command !== undefined ? "command" : "cmd"]: boundCommand,
        };
      } else {
        input.input = typeof args === "string" ? boundCommand : {
          ...args, [args.command !== undefined ? "command" : "cmd"]: boundCommand,
        };
      }
      return;
    }

    let ownWork;
    try {
      if (!workTools.has(tool) || typeof sessionID !== "string" || !sessionID) return;
      if (env.DELEGATION_ENFORCE_OFF === "1" || fileExists(offFile)) return;
      if (await getParentID(sessionID) !== null) return null;

      try {
        await runGate(gate, [], {
          env: { ...env, OPENCODE_SESSION_ID: sessionID },
          timeout: 20_000,
          killSignal: "SIGKILL",
        });
        return;
      } catch (error) {
        // Only a confirmed audit verdict blocks; an unavailable decision stays inert.
        if (error?.killed || error?.signal || (error?.code !== 1 && error?.code !== 2)) return;
        const { verdict, codex, shell_budgeted } = readCounts(error.stdout);
        if (verdict !== "FAIL" || codex !== 0 ||
            !Number.isSafeInteger(shell_budgeted)) return;
        ownWork = shell_budgeted;
      }
    } catch {
      return;
    }

    const error = new Error(
      `DELEGATION[DENY]: own_work=${ownWork} runs=0: launch work through codex-role (tools/bin/codex-role) or record DELEGATION-EXEMPT`,
    );
    error.name = "Delegation";
    throw error;
  }

  return { "tool.execute.before": beforeExecute };
}

export async function setup(ctx, dependencies) {
  let active = false;
  try {
    const tool = ctx?.tool;
    if (typeof tool?.hook !== "function") return;
    const hooks = createHooks(dependencies);
    await tool.hook("execute.before", (input, output) => {
      if (active) return hooks["tool.execute.before"](input, output);
    });
    active = true;
  } catch {
    // Leave even a partially registered hook inert.
  }
}

export default { id: "delegation-enforce", setup };
