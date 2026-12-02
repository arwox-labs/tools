const done = /^\s*[-*•]?\s*(\*\*)?([a-z]+\s+)?(done|pass|success|выполнено|готово|закрыто|завершено|готовы)(?![а-яёa-z])/im
const summary = /^\s*(\*\*)?(Итог|Status|Результат|Result)(\*\*)?\s*[:：]\s*(\*\*)?(все|all)(?![а-яёa-z])/im
const negated = /(не\s+(выполнено|готово|закрыто|завершено|готовы)|not\s+done)/i
const checkpoint = /^\s*(\*\*)?Контрольная точка:/i

function todosOf(part) {
  return part?.state?.input?.todos ?? part?.state?.output?.todos ?? part?.state?.metadata?.todos ?? []
}

export function openTodos(messages) {
  const list = (messages ?? []).map((message) => message?.parts ?? []).flat()
  const last = list.filter((part) => part?.type === "tool" && part.name === "todowrite" && part.state?.status === "completed").at(-1)
  if (!last) return []
  return todosOf(last).filter((todo) => todo.status === "pending" || todo.status === "in_progress")
}

export function claimsDone(text) {
  const lines = String(text ?? "").split(/\r?\n/)
  return lines.some((line) => {
    if (checkpoint.test(line) || negated.test(line)) return false
    return done.test(line) || summary.test(line)
  })
}