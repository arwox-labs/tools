import { createHash } from "node:crypto"
import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises"
import path from "node:path"

const DEFAULT_DIR = "/root/workspaces/projects/docs/plans/intake"
const skipped = new Set()

function slug(value) {
  return String(value || "session").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "session"
}

async function findSessionCard(dir, session) {
  let entries
  try { entries = await readdir(dir) } catch (error) {
    if (error?.code === "ENOENT") return null
    throw error
  }
  let best = null
  for (const name of entries) {
    if (!name.endsWith(".json")) continue
    const file = path.join(dir, name)
    let card
    try { card = JSON.parse(await readFile(file, "utf8")) } catch { continue }
    if (!Array.isArray(card?.sources) || !card.sources.some((source) => source?.session === session)) continue
    const at = String(card.sources.at(-1)?.at ?? "")
    if (!best || at > best.at) best = { file, card, at }
  }
  return best
}

export async function recordMessage(session, message, at = new Date().toISOString(), dir = process.env.INTAKE_DIR || DEFAULT_DIR, idOverride, messageID) {
  const text = String(message ?? "")
  const hash = createHash("sha256").update(text).digest("hex")
  const digest = hash.slice(0, 16)
  const chars = text.length
  await mkdir(dir, { recursive: true })
  // A follow-up message for the same session belongs to the atom already opened for it.
  const existing = idOverride ? null : await findSessionCard(dir, session)
  const task_id = idOverride || existing?.card?.task_id || `${slug(session)}-${hash.slice(0, 40)}`
  const file = existing?.file || path.join(dir, `${task_id}.json`)
  const card = existing?.card
  if (!card) {
    const next = { task_id, revision: 1, sources: [{ session, at, ...(messageID ? { messageID } : {}), digest, chars }], digest, chars, output: "", acceptance: [], constraints: [], prohibitions: [], done_proof: [] }
    await writeCard(file, next)
    return true
  } else {
    if (messageID && card.sources?.some((source) => source?.messageID === messageID)) return false
    if (card.sources?.some((source) => source.digest === digest && source.chars === chars)) return false
    const next = { ...card, revision: (Number(card.revision) || 0) + 1, sources: [...(card.sources || []), { session, at, ...(messageID ? { messageID } : {}), digest, chars }] }
    await writeCard(file, next)
    return true
  }
}

async function writeCard(file, card) {
  const tmp = `${file}.${process.pid}.tmp`
  await writeFile(tmp, `${JSON.stringify(card, null, 2)}\n`, "utf8")
  await rename(tmp, file)
}

export async function setup(ctx) {
  try {
    await ctx.session.hook("prompt", async (event) => {
      const session = event?.sessionID
      if (!session) return
      try {
        const message = event?.prompt?.text ?? ""
        if (message.trim()) await recordMessage(session, message, undefined, undefined, undefined, event?.messageID)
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
