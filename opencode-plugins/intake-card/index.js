import { createHash } from "node:crypto"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"

const DEFAULT_DIR = "/root/workspaces/projects/docs/plans/intake"
const skipped = new Set()

function slug(value) {
  return String(value || "session").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "session"
}

export async function recordMessage(session, message, at = new Date().toISOString(), dir = process.env.INTAKE_DIR || DEFAULT_DIR, idOverride) {
  const text = String(message ?? "")
  const hash = createHash("sha256").update(text).digest("hex")
  const digest = hash.slice(0, 16)
  const chars = text.length
  const task_id = idOverride || `${slug(session)}-${hash.slice(0, 40)}`
  const file = path.join(dir, `${task_id}.json`)
  await mkdir(dir, { recursive: true })
  let card
  try { card = JSON.parse(await readFile(file, "utf8")) } catch (error) {
    if (error?.code !== "ENOENT") throw error
  }
  if (!card) {
    card = { task_id, revision: 1, sources: [{ session, at, digest, chars }], digest, chars, output: "", acceptance: [], constraints: [], prohibitions: [], done_proof: [] }
  } else {
    if (card.sources?.some((source) => source.digest === digest && source.chars === chars)) return false
    card = { ...card, revision: (Number(card.revision) || 0) + 1, sources: [...(card.sources || []), { session, at, digest, chars }] }
  }
  await writeFile(file, `${JSON.stringify(card, null, 2)}\n`, "utf8")
  return true
}

function messageText(input, output) {
  const value = input?.message ?? input?.text ?? output?.message ?? output?.text
  if (typeof value === "string") return value
  if (Array.isArray(value)) return value.map((part) => part?.text ?? "").join("")
  return ""
}

export async function setup(ctx) {
  try {
    await ctx.session.hook("chat.message", async (input, output) => {
      const session = input?.sessionID ?? input?.session?.id ?? input?.sessionId
      if (!session) return
      try {
        const message = messageText(input, output)
        if (message.trim()) await recordMessage(session, message)
      } catch (error) { skipOnce(session, error) }
    })
  } catch (error) { skipOnce("plugin-setup", error) }
}

function skipOnce(session, error) {
  if (skipped.has(session)) return
  skipped.add(session)
  console.error(`INTAKE: skip ${error?.message || "write failed"}`)
}

export default { id: "intake-card", setup }
