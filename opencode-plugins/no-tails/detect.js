const PARTIAL_RESULT = /(?:\d+\s+из\s+\d+\s+(?:пройдено|провалено)(?![\p{L}\p{N}_])|\bчастично\b|\bpartially\b)/iu
const CHECKPOINT = /^\s*(?:#{1,6}\s*)?(?:\*\*)?Контрольная точка\s*:/iu
const OWNER = /владел(?:ец|ьц\p{L}*)|\bowner\b/iu
const CHECKPOINT_LIST_ITEM = /^\s*(?:[-*•]|\d+[.)])/u
const BLOCK_HEADING = /^\s*##\s+(?:Не доделано|Не сделано|Что осталось|Не закрыто|Next steps|TODO)(?![\p{L}\p{N}_])/iu
const DIRECT_REMAINING = /не\s+успел(?![\p{L}\p{N}_])|не\s+доделал(?![\p{L}\p{N}_])|оставлено\s+на\s+следующий\s+ход|оставлю\s+на\s+следующий\s+ход|остаток\s*:|не\s+буду\s+делать|продолжу\s+позже/iu
const DIRECT_EXTERNAL_CONTEXT = /в\s+этом\s+случае|лимит|блокировк|до\s+вашего\s+решения|чтобы\s+не\s+продлевать/iu
const SUSPICIOUS = /остаток|осталось|оста[её]тся|позже|отложен\w*|в\s+работе|буду\s+делать|открытое\s+ограничение|не\s+закрыт\w*|не\s+доделан\w*|не\s+заверш[её]н\w*|продолжаю|запущено\s+в\s+фоне|next\s+steps|todo|частично|partially|контрольная\s+точка/iu
const HARD_TAIL = /а\s+не\s+недоделка|штатное\s+поведение,?\s+а\s+не|без\s+прикрас|это\s+не\s+недоделка/iu

function withoutCode(text) {
  return text.replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "")
}

function withoutQuoted(text) {
  return text.replace(/«[^»]*»/g, "")
}

function nextNonblank(lines, index) {
  for (let cursor = index + 1; cursor < lines.length; cursor += 1) {
    if (lines[cursor].trim()) return lines[cursor]
  }
  return ""
}

function hasNearbyEvidence(lines, index) {
  if (lines[index].includes("Доказательство:")) return true
  let remaining = 2
  for (let cursor = index + 1; cursor < lines.length && remaining > 0; cursor += 1) {
    const line = lines[cursor]
    if (!line.trim()) continue
    if (line.includes("Доказательство:")) return true
    remaining -= 1
  }
  return false
}

export function classify(text) {
  const cleaned = withoutCode(String(text))
  const lines = cleaned.split(/\r?\n/)
  const block = []
  const note = []
  const blockedLines = new Set()
  const notedLines = new Set()
  const addBlock = (prefix, line) => {
    const reason = `${prefix}: ${line.trim()}`
    if (!block.includes(reason)) block.push(reason)
    blockedLines.add(line)
  }

  const claimsDone = /^\s*(?:✅|\[Готово\]|Готово(?![\p{L}\p{N}_]))/u.test(cleaned) || /\[Готово\]/u.test(cleaned)
  const hasRunner = lines.some(line => /^RUNNER[ \t]+role=(?:analyst|plan|critic|designer|reviewer|verifier|builder|tester|integrator)[ \t]+model=\S+[ \t]+sandbox=(?:read-only|workspace-write|danger-full-access)[ \t]+rc=0(?:[ \t]+\S+=.*)?[ \t]*$/u.test(line))
  if (claimsDone && !hasRunner) addBlock("NO-CODEX-EVIDENCE", "report claims completion without a RUNNER line")

  for (const [index, line] of lines.entries()) {
    if (/^\s*⚪/u.test(line)) addBlock("ACCEPT-RESIDUAL", line)
    if (/^\s*(?:✅|\[Готово\]|Готово(?![\p{L}\p{N}_]))/u.test(line) && !hasNearbyEvidence(lines, index)) addBlock("GREEN-CHECK-NO-EVIDENCE", line)
    if (PARTIAL_RESULT.test(line)) addBlock("PARTIAL-RESULT", line)
    if (BLOCK_HEADING.test(line)) addBlock("REMAINING-HEADING", line)
    if (DIRECT_REMAINING.test(line) && !DIRECT_EXTERNAL_CONTEXT.test(line)) addBlock("DIRECT-REMAINING", line)
    if (HARD_TAIL.test(line)) addBlock("TAIL-EXCUSE", line)
    if (CHECKPOINT.test(line)) {
      if (!OWNER.test(line)) addBlock("CHECKPOINT-OWNER", line)
      if (CHECKPOINT_LIST_ITEM.test(nextNonblank(lines, index))) addBlock("CHECKPOINT-LIST", line)
    }
  }

  for (const line of lines) {
    const noteText = withoutQuoted(line)
    if (!blockedLines.has(line) && SUSPICIOUS.test(noteText) && !(CHECKPOINT.test(noteText) && OWNER.test(noteText))) {
      const reason = `NOTE: SUSPICIOUS: ${line.trim()}`
      if (!notedLines.has(reason)) note.push(reason)
      notedLines.add(reason)
    }
  }
  return { block, note }
}

export function detectTails(text) {
  return classify(text).block
}
