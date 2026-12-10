export function isDetachedAgentLaunch(command) {
  if (typeof command !== "string") return false;
  const launchesAgent = /codex-role|codex exec|codex-atom|codex-swarm|opencode run|claude /.test(command);
  const detaches = /nohup|setsid|disown|(?<![&>])&(?![&>])/.test(command);
  return launchesAgent && detaches;
}

export async function setup(ctx) {
  const before = async (input, output) => {
    let denied = false;
    try {
      const tool = input?.tool ?? input?.name;
      if (tool !== "bash" && tool !== "shell") return;
      const args = output?.args ?? input?.args ?? input?.input;
      const command = typeof args === "string" ? args : args?.command ?? args?.cmd;
      denied = isDetachedAgentLaunch(command);
    } catch {
      // Internal errors leave the call untouched.
      return;
    }
    if (denied) {
      throw new Error("Запуск агента вне терминала запрещён. Процесс должен работать на переднем плане, чтобы владелец видел его в терминале.");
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

export default { id: "exec-contour-gate", setup };
