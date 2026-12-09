export function waitReason(command) {
  if (typeof command !== "string") return null
  const match = /^\s*sleep\s+(\d+(?:\.\d+)?)(?:\s|;|&&|$)/.exec(command)
  if (!match || Number(match[1]) < 60) return null
  return `sleep ${match[1]} waits at least 60 seconds`
}

const BLOCK_MESSAGE = "POLL-GATE: ожидание в шелле сжигает контекст: каждый шаг стоит полного перечитыва контекста. Запусти нужную команду в фоне или закончи ход; предел ожидания — 60 с."

export default {
  id: "no-poll",
  async setup(ctx) {
    try {
      if (typeof ctx?.tool?.hook === "function") {
        await ctx.tool.hook("execute.before", (input, output) => {
          try {
            const tool = input?.tool ?? input?.name
            const args = output?.args ?? input?.args ?? input?.input
            const reason = tool === "shell" ? waitReason(args?.command) : null
            if (reason) throw new Error(BLOCK_MESSAGE)
          } catch (error) {
            if (error?.message === BLOCK_MESSAGE) throw error
            // Internal errors leave the call untouched.
          }
        })
      }
    } catch {
      // Tool hooks unavailable in this build: keep the plugin fail-open.
    }
  },
}
