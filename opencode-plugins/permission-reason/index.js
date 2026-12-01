import matcher from "./match.js";

export async function setup(ctx) {
  const before = async (input, output) => {
    try {
      if (input?.tool !== "bash" && input?.tool !== "shell") return;
      const command = output?.args?.command ?? output?.args?.cmd;
      const form = matcher.match(command);
      if (!form) return;
      throw new Error(`rule shell:${form} → код через оболочку запрещён; используй code-agent или файл в репозитории`);
    } catch (error) {
      if (error && String(error.message).startsWith("rule shell:")) throw error;
      // Internal errors leave the call untouched.
    }
  };

  try {
    if (typeof ctx?.tool?.hook === "function") {
      await ctx.tool.hook("execute.before", before);
    } else if (typeof ctx?.shell?.hook === "function") {
      await ctx.shell.hook("create.before", before);
    }
  } catch {
    // Keep plugin loading fail-open if hook registration is unavailable.
  }
}

export default { id: "permission-reason", setup };
