import { createHash } from "node:crypto"
const done = /^(?:(?!not\s)[a-z]+\s+)?(?:done|completed|pass|success|выполнено|готово|закрыто|завершено|готовы|сделано|выпущено|вс[её] сделано)(?![а-яёa-z])/i
const summary = /^(?:Итог|Status|Результат|Result)\s*[:：]\s*(?:вс[её]|all)(?![а-яёa-z])/i
const finalize = /Проверка:|PASSPORT:\s*PASS\b|задача закрыта|задача выполнена|открытых пунктов нет|хвостов нет|финализация/i
const negated = /(?:^|\s)(?:не|not)\s+(?:(?:вс[её]|all)\s+)?$/i
const prefix = /^\s*(?:(?:[-*•]|\d+[.)])\s+)?\*{0,2}/

const todoTools = new Set(["todowrite", "todo-write"])
export const isTodoWrite = (tool) => todoTools.has(tool)
export const nonblank = (value) => typeof value === "string" && value.trim().length > 0
const states = new Set(["in_progress", "completed", "failed", "cancelled"])
const violation = (code, item = {}) => ({ ...item, code, content: item?.content || code })

function own(record, key) {
  return record && Object.hasOwn(record, key) ? record[key] : undefined
}

function evidenceMatches(item, record) {
  const target = own(record?.targets, item.id)
  const check = own(record?.checks, item.evidence)
  return nonblank(target) && check?.item === item.id && check.target === target &&
    nonblank(check.check) && nonblank(check.result) &&
    check.outcome === (item.status === "completed" ? "pass" : "fail")
}

function replacementProblem(item, byID, record, claim) {
  const seen = new Set([item.id])
  let current = item
  while (current.status === "cancelled") {
    const next = byID.get(current.replacement_id)
    if (!next || seen.has(next.id)) return "invalid_replacement"
    if (record) {
      const target = own(record.targets, current.id)
      if (!nonblank(target) || target !== own(record.targets, next.id)) return "invalid_replacement"
    }
    seen.add(next.id)
    current = next
  }
  if (claim && (current.status !== "completed" || !evidenceMatches(current, record))) return "replacement_open"
}

export function inspectTodos(items, { previous = [], retained = [], record, claim = false } = {}) {
  if (!Array.isArray(items) || items.length === 0) return [violation("empty_list")]
  const prior = new Map(previous.map((item) => [item.id, item]))
  const usedIDs = new Set(items.map((item) => item?.id))
  const normalized = items.map((item) => {
    if (item?.id != null || !nonblank(item?.content)) return item
    for (const [id, old] of prior) {
      if (old.content !== item.content || !nonblank(id) || usedIDs.has(id)) continue
      usedIDs.add(id)
      return { ...item, id }
    }
    return item
  })
  const byID = new Map(normalized.map((item) => [item?.id, item]))
  const seen = new Set()
  const blockers = []
  for (const item of normalized) {
    const old = prior.get(item?.id)
    const code = itemProblem(item, old, seen, byID, record, claim)
    if (code) blockers.push(violation(code, item))
    seen.add(item?.id)
  }
  for (const id of new Set([...prior.keys(), ...retained])) {
    if (!byID.has(id)) blockers.push(violation("dropped_item", prior.get(id) ?? { id, content: id }))
  }
  if (claim && blockers.length === 0 && !normalized.some((item) => item.status === "completed")) {
    blockers.push(violation("no_completed_item"))
  }
  return blockers
}

function itemProblem(item, old, seen, byID, record, claim, previousCount = 0) {
  if (!nonblank(item?.id)) item = { ...item, id: "auto-" + createHash("sha256").update(String(item?.content ?? "")).digest("hex").slice(0,12) }
  if (!nonblank(item.content)) return "invalid_item"
  if (seen.has(item.id)) return "duplicate_id"
  if (!states.has(item.status)) return item.status === "pending" ? "pending" : "invalid_status"

  if (item.status === "completed" || item.status === "failed") {
    if (nonblank(item.evidence) && !evidenceMatches(item, record)) return "invalid_evidence"
  } else if (item.evidence !== undefined) {
    return "unexpected_evidence"
  }
  if (item.status === "cancelled") {
    const inlineReason = /^\s*\[cancel\]/i.test(String(item.content ?? ""))
    if (!nonblank(item.reason) && !inlineReason) return "missing_reason"
    if (item.disposition === "replaced" && !nonblank(item.replacement_id)) return "invalid_replacement"
  } else if (item.reason !== undefined || item.replacement_id !== undefined) {
    return "unexpected_cancellation"
  }

  if (!claim) {
    if (!old && previousCount > 0 && item.status !== "in_progress") return "invalid_transition"
    if (old?.status === "cancelled" &&
        (item.status !== old.status || item.reason !== old.reason || item.replacement_id !== old.replacement_id ||
         item.content !== old.content)) return "invalid_transition"
    if (old && item.status !== "in_progress" && old.content !== item.content) return "invalid_transition"
    if (old && old.status !== "in_progress" && item.status !== "in_progress" &&
        (item.status !== old.status || item.evidence !== old.evidence)) return "invalid_transition"
  } else if (item.status === "failed") {
    return "failed"
  } else if (item.status === "in_progress") {
    return "open"
  }
}

export function openItems(parts, record) {
  const snapshots = (parts ?? []).flatMap((item) => item?.parts ?? [item])
    .filter((part) => part?.type === "tool" && isTodoWrite(part.name) && part.state?.status === "completed")
  if (!snapshots.length) return [violation("source_unavailable")]

  const history = new Map()
  let blockers
  for (const { state } of snapshots) {
    const items = state.output?.todos ?? state.metadata?.todos ?? state.input?.todos
    const previous = [...history.values()]
    blockers = inspectTodos(items, { previous, record, claim: true })
    if (Array.isArray(items)) {
      for (const item of items) {
        if (nonblank(item?.id) && nonblank(item.content)) history.set(item.id, item)
      }
    }
  }
  return blockers
}

export const openTodos = openItems

export function claimsDone(text) {
  return String(text ?? "").split(/\r?\n/).some((line) => {
    if (/^Контрольная точка:/i.test(line.replace(prefix, "").replace(/\*\*/g, ""))) return false
    return line.split(/[;.!?]\s+|,\s+|\s+[—–]\s+/).some((clause) => {
      const clean = clause.replace(prefix, "").replace(/\*\*/g, "")
      if (done.test(clean) || summary.test(clean)) return true
      const match = finalize.exec(clean)
      return !!match && !negated.test(clean.slice(0, match.index))
    })
  })
}
