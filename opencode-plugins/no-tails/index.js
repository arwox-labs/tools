import { execFile } from "node:child_process"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"
import { detectTails } from "./detect.js"

const execFileAsync = promisify(execFile)
const gatesMode = fileURLToPath(new URL("../../bin/gates-mode", import.meta.url))
const completionMarker = /(?<![\p{L}\p{N}_])(?:готово|выполнено|закрыто|принято|PASSPORT:[ \t]*PASS|DONE)(?![\p{L}\p{N}_])/iu
const uncheckedItem = /^[ \t]*-[ \t]+\[ \]/m
const checklistItem = /^[ \t]*-[ \t]+\[[ xX]\]/m
const completionCorrection = "CORRECTION: Completion claim rejected because the atom has unchecked items. Continue the work and verify the open items before claiming completion."

export const LAW = 'NO-TAILS. Never end a reply with a tail status. Forbidden endings: headings "## Не доделано", "## Что осталось", "## Next steps"; status lines "Статус: не завершено", "Status: partially", "Итог: N из M провалено"; the phrases "не успел", "не доделал", "оставлено на следующий ход", "Остаток:", "deferred to later"; and an acceptance item "⚪ ... Остаток ... — проверяет агент". A turn ends only finished: fresh evidence, a PASS/FAIL verdict, verbatim command output, or the defect\'s exact cause. Unfinished work is a defect, never a report. The only allowed deferral is one line "Контрольная точка: <owner action>", and only when that action can be performed solely by the owner; a checkpoint naming an action the agent can perform is itself a defect. Every final answer is checked with `tools/bin/tail-guard` (rc=1 means a tail is present).'
export const CORRECTION = "Your reply ends with a forbidden tail status or leaves in-progress atoms open. Do not stop here. Finish now: run the verification command and report its verbatim output as PASS/FAIL, or state the defect's exact cause. Close every open atom of this session with bd close <id> --reason-file <file-with-command-and-output>. Finish now: no lists of undone items, no partial status, no 'не успел'. Either deliver or give one Контрольная точка line naming an owner-only action. Then re-run the ship gate and answer again."
export const MAX_CORRECTIONS = 5
export const COOLDOWN_MS = 60000

async function openAtoms(ctx, sessionID) {
  try {
    const list = ctx.options?.bdList
    const atoms = list
      ? await list(sessionID)
      : JSON.parse((await execFileAsync("bd", ["list", "--status", "in_progress", "--limit", "0", "--json"], { cwd: "/root/workspaces/projects" })).stdout)
    return atoms
      .filter((atom) => atom.metadata?.session === sessionID || atom.title?.includes(`[${sessionID}]`))
  } catch {
    return []
  }
}

async function dirtReason(dir) {
  try {
    const { stdout } = await execFileAsync("git", ["-C", dir, "status", "--porcelain"])
    const count = stdout.split("\n").filter(Boolean).length
    if (count) return `DIRTY: ${count} uncommitted path(s) in ${dir}`
  } catch {}
  try {
    const { stdout } = await execFileAsync("git", ["-C", dir, "worktree", "list", "--porcelain"])
    for (const line of stdout.split("\n")) {
      const path = line.startsWith("worktree ") ? line.slice(9) : ""
      if (path === dir) continue
      if (path.startsWith("/tmp/")) return `WORKTREE: ${path}`
    }
  } catch {}
  return null
}

function assistantReply(messages) {
  const assistants = messages.filter((item) => (item.type ?? item.info?.role) === "assistant")
  const last = assistants.at(-1)
  const text = (last?.content ?? last?.parts)?.filter((part) => part.type === "text").map((part) => part.text).join("") ?? ""
  return { text, signature: (last?.id ?? last?.info?.id ?? assistants.length) + "|" + text }
}

async function rejectCompletion(sessionID, atoms) {
  if (!atoms.some((atom) => uncheckedItem.test(atom.description ?? ""))) return false
  try {
    await execFileAsync("bash", ["-c", 'source "$1"; gate_decision B completion-claim-with-open-items 1', "no-tails", gatesMode], {
      env: { ...process.env, OPENCODE_SESSION_ID: sessionID },
    })
    return false
  } catch (error) {
    if (error.code === 1) return true
    throw error
  }
}

function eventSession(ev) {
  return ev.data?.sessionID ?? ev.sessionID ?? ev.properties?.sessionID ?? ev.session?.id
}

export async function setup(ctx) {
  await ctx.session.hook("context", async (event) => {
    event.system.push({ type: "text", text: LAW })
    const sessionID = eventSession(event)
    if (!sessionID) return
    try {
      const { text } = assistantReply(event.messages ?? await ctx.session.context({ sessionID }))
      if (completionMarker.test(text) && await rejectCompletion(sessionID, await openAtoms(ctx, sessionID))) {
        event.system.push({ type: "text", text: completionCorrection })
        return completionCorrection
      }
    } catch (error) {
      try { await ctx.storage.set("tail-error/" + sessionID, String(error?.message ?? error)) } catch {}
    }
  })

  const controller = new AbortController()
  void (async () => {
    for await (const ev of ctx.event.subscribe({ types: ["session.execution.succeeded", "session.execution.failed"], signal: controller.signal })) {
      let sessionID
      try {
        sessionID = eventSession(ev)
        if (!sessionID) continue

        const { text, signature } = assistantReply(await ctx.session.context({ sessionID }))
        if (await ctx.storage.get("tail-sig/" + sessionID) === signature) continue
        await ctx.storage.set("tail-sig/" + sessionID, signature)
        const tails = detectTails(text)
        const atoms = await openAtoms(ctx, sessionID)
        const claimsCompletion = completionMarker.test(text)
        if (claimsCompletion && await rejectCompletion(sessionID, atoms)) {
          await ctx.session.prompt({ sessionID, text: completionCorrection })
          continue
        }
        // On completion claims, checklist cards are governed by gates-mode.
        const legacyOpenAtoms = atoms.filter((atom) => !claimsCompletion || !checklistItem.test(atom.description ?? ""))
        const dirt = await dirtReason(ctx.location?.directory)
        if (!tails.length && !legacyOpenAtoms.length && !dirt) {
          await ctx.storage.set("tail-corrected/" + sessionID, 0)
          continue
        }

        const key = "tail-corrected/" + sessionID
        const count = Number(await ctx.storage.get(key)) || 0
        if (count >= MAX_CORRECTIONS) continue
        const last = Number(await ctx.storage.get("tail-last/" + sessionID)) || 0
        if (Date.now() - last < COOLDOWN_MS) continue
        await ctx.storage.set("tail-last/" + sessionID, Date.now())
        await ctx.storage.set(key, count + 1)
        const head = tails.length ? `TAIL-LINES: ${tails.slice(0, 3).join(" | ")}. ` : ""
        await ctx.session.prompt({ sessionID, text: dirt ? `${CORRECTION} ${head}${dirt}` : `${CORRECTION} ${head}` })
      } catch (error) {
        try { await ctx.storage.set("tail-error/" + sessionID, String(error?.message ?? error)) } catch {}
      }
    }
  })()

  return () => controller.abort()
}

let Plugin
try { ({ Plugin } = await import("@opencode/plugin")) } catch {}
export default (Plugin ? Plugin.define({ id: "no-tails", setup }) : { id: "no-tails", setup })
