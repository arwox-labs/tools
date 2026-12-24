import matcher from "./match.js";

const RULE_PREFIX = "rule shell:";

function checkCommand(command) {
  const form = matcher.match(command);
  if (!form) return;
  throw new Error(`${RULE_PREFIX}${form} → код через оболочку запрещён; используй code-agent или файл в репозитории`);
}

function keepRuleError(error) {
  if (error && String(error.message).startsWith(RULE_PREFIX)) throw error;
  // Internal errors leave the call untouched.
}

let registrationErrorLogged = false;

function noteRegistrationError(error) {
  if (registrationErrorLogged) return;
  registrationErrorLogged = true;
  try {
    console.error(`permission-reason: hook registration failed: ${error?.message ?? String(error)}`);
  } catch {}
}

export async function setup(ctx) {
  // execute.before receives a single event; command lives in event.input.
  const executeBefore = async (event) => {
    try {
      const tool = event?.tool;
      if (typeof tool === "string" && tool !== "bash" && tool !== "shell") return;
      checkCommand(event?.input?.command ?? event?.input?.cmd);
    } catch (error) {
      keepRuleError(error);
    }
  };

  // shell.create.before receives a single event; command lives in event.command.
  const shellCreateBefore = async (event) => {
    try {
      checkCommand(event?.command);
    } catch (error) {
      keepRuleError(error);
    }
  };

  try {
    if (typeof ctx?.tool?.hook === "function") {
      await ctx.tool.hook("execute.before", executeBefore);
    }
    if (typeof ctx?.shell?.hook === "function") {
      await ctx.shell.hook("create.before", shellCreateBefore);
    }
  } catch (error) {
    // Keep plugin loading fail-open if hook registration is unavailable.
    noteRegistrationError(error);
  }
}

export default { id: "permission-reason", setup };
