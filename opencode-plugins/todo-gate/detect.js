const done = /^\s*[-*•]?\s*(\*\*)?([a-z]+\s+)?(done|pass|success|выполнено|готово|закрыто|завершено|готовы)(?![а-яёa-z])/im
const summary = /^\s*(\*\*)?(Итог|Status|Результат|Result)(\*\*)?\s*[:：]\s*(\*\*)?(все|all)(?![а-яёa-z])/im
const negated = /(не\s+(выполнено|готово|закрыто|завершено|готовы)|not\s+done)/i
const checkpoint = /^\s*(\*\*)?Контрольная точка:/i
const finalize = /(Проверка:|задача закрыта|открытых пунктов нет|хвостов нет|финализация)/i

function todosOf(part) {
  return part?.state?.input?.todos ?? part?.state?.output?.todos ?? part?.state?.metadata?.todos ?? []
}

function normalizedContent(todo) {
  return String(todo?.content ?? "").trim().replace(/\s+/g, " ").toLowerCase()
}

export function openItems(parts) {
  const list = (parts ?? []).map((item) => item?.parts ?? [item]).flat()
  const snapshots = list.filter((part) => part?.type === "tool" && part.name === "todowrite" && part.state?.status === "completed")
  const states = new Map()
  for (const snapshot of snapshots) {
    for (const todo of todosOf(snapshot)) {
      const key = normalizedContent(todo)
      if (key) states.set(key, { ...todo, content: todo.content })
    }
  }
  return [...states.values()].filter((todo) => todo.status === "pending" || todo.status === "in_progress")
}

export function openTodos(messages) {
  return openItems(messages)
}

export function claimsDone(text) {
  const lines = String(text ?? "").split(/\r?\n/)
  return lines.some((line) => {
    if (checkpoint.test(line) || negated.test(line)) return false
    return done.test(line) || summary.test(line) || finalize.test(line)
  })
}
