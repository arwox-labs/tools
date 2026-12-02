import { execFile } from "node:child_process"
import { promisify } from "node:util"
import { detectTails } from "./detect.js"

const execFileAsync = promisify(execFile)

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
      .map((atom) => atom.id)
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

function eventSession(ev) {
  return ev.data?.sessionID ?? ev.sessionID ?? ev.properties?.sessionID
}

export async function setup(ctx) {
  await ctx.session.hook("context", (event) => {
    event.system.push({ type: "text", text: LAW })
  })

  const controller = new AbortController()
  void (async () => {
    for await (const ev of ctx.event.subscribe({ types: ["session.execution.succeeded", "session.execution.failed"], signal: controller.signal })) {
      let sessionID
      try {
        sessionID = eventSession(ev)
        if (!sessionID) continue

        const messages = await ctx.session.context({ sessionID })
        const assistant = messages.filter((item) => item.type === "assistant").at(-1)
        const text = assistant?.content?.filter((part) => part.type === "text").map((part) => part.text).join("") ?? ""
        const sig = messages.filter((item) => item.type === "assistant").length + "|" + text
        if (await ctx.storage.get("tail-sig/" + sessionID) === sig) continue
        await ctx.storage.set("tail-sig/" + sessionID, sig)
        const tails = detectTails(text)
        const atoms = await openAtoms(ctx, sessionID)
        const dirt = await dirtReason(ctx.location?.directory)
        if (!tails.length && !atoms.length && !dirt) {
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
