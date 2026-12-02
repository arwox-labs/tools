function search(value) {
  try {
    return JSON.stringify(value)
  } catch {
    return ""
  }
}

// OpenCode 2.4.x: сообщение ассистента — {type:"assistant", content:[{type:"text"|"reasoning"|"tool", …}]}.
// Форма V1 (message.parts, part.state.output) больше не приходит.
function parts(messages) {
  return (messages ?? [])
    .flatMap((message) => (Array.isArray(message?.content) ? message.content : []))
}

function isTool(part) {
  return part?.type === "tool"
}

// Доказательство запуска Codex — машинный отчёт запускателя, а не строка в командной строке:
//   RUNNER role=builder model=gpt-6-luna sandbox=workspace-write rc=0 bytes=… atom_sha=… out=…
// Печатает его только tools/bin/codex-role.
const RUNNER_OK = /RUNNER role=[a-z]+ model=\S+ sandbox=\S+ rc=0\b/
const RUNNER_QUOTA = /RUNNER role=[a-z]+ model=\S+ sandbox=\S+ rc=29\b/

// Запись через shell: правки в обход инструментов edit/write.
const SHELL_WRITE =
  /(?:^|[;&|]\s*)(?:sed\s+-i|tee\b|cp\s|mv\s|install\s+-m|truncate\s+-s|patch\b|git\s+apply\b|shred\b)|>>?\s*[^\s&|]+/

function outputText(part) {
  return search([part?.state?.content, part?.state?.metadata, part?.state?.output, part?.text])
}

function toolText(part) {
  return search([part?.name, part?.state?.input, part?.state?.metadata]) + " " + outputText(part)
}

export function ranCodex(messages) {
  return parts(messages).some((part) => isTool(part) && RUNNER_OK.test(outputText(part)))
}

export function sawFallback(messages) {
  return parts(messages).some((part) => isTool(part) && RUNNER_QUOTA.test(outputText(part)))
}

function shellCommand(part) {
  const input = part?.state?.input
  if (typeof input === "string") return input
  return input?.command ?? ""
}

export function didEdits(messages) {
  return parts(messages).some((part) => {
    if (!isTool(part)) return false
    const name = part?.name
    if (["edit", "write", "apply_patch", "patch"].includes(name)) return true
    if (name !== "shell" && name !== "bash") return false
    return SHELL_WRITE.test(shellCommand(part))
  })
}

// Правку может сделать и дочерняя сессия: тогда родитель обязан показать отчёт RUNNER ребёнка.
export function delegated(messages) {
  return parts(messages).some((part) => isTool(part) && ["subagent", "task"].includes(part?.name))
}

export function shouldCorrect(messages) {
  return (didEdits(messages) || delegated(messages)) && !ranCodex(messages) && !sawFallback(messages)
}