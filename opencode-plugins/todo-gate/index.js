import { claimsDone, openTodos } from "./detect.js"

export const LAW = "TODO-GATE (owner 24.11): the todo list is the acceptance record. While any todo is pending or in_progress you may NOT claim done/pass/success/gotovo/vyplneno. Acceptance = every todo completed or cancelled. Close each todo with todowrite before you claim completion. Never drop items from the list silently: a dropped item is an unfinished task."
export const CORRECTION = "Your reply claims completion while the todo list still has open items: <list>. Either finish them now and update todowrite, or state honestly which are open using exactly one line 'Контрольная точка: <owner action>' per item that truly needs the owner. Do not end with a partial status."
export const MAX_CORRECTIONS = 5

export async function setup(ctx) {
  let latest = []
  await ctx.session.hook("context", (event) => {
    const open = openTodos(latest)
    const block = open.length ? `\nOPEN TODOS (do not lose): ${open.map((todo) => `- ${todo.content} [${todo.status}]`).join(" ")}` : ""
    event.system.push({ type: "text", text: LAW + block })
  })

  const controller = new AbortController()
  void (async () => {
    try {
      for await (const ev of ctx.event.subscribe({ types: ["session.idle"], signal: controller.signal })) {
        const sessionID = ev.sessionID ?? ev.properties?.sessionID
        if (!sessionID) continue

        const messages = await ctx.session.context({ sessionID })
        latest = messages
        const open = openTodos(messages)
        if (!open.length) {
          ctx.storage.set("todo-gate/" + sessionID, 0)
          continue
        }
        const last = messages.filter((item) => item.info?.role === "assistant").at(-1)
        const text = last?.parts?.filter((part) => part.type === "text").map((part) => part.text).join("") ?? ""
        if (!claimsDone(text)) {
          ctx.storage.set("todo-gate/" + sessionID, 0)
          continue
        }

        const key = "todo-gate/" + sessionID
        const count = Number(ctx.storage.get(key)) || 0
        if (count >= MAX_CORRECTIONS) continue
        ctx.storage.set(key, count + 1)
        const list = open.map((todo) => todo.content).join("; ")
        await ctx.session.prompt({ sessionID, text: CORRECTION.replace("<list>", list) })
      }
    } catch (error) {
      if (error?.name !== "AbortError") throw error
    }
  })()

  return () => controller.abort()
}

let Plugin
try { ({ Plugin } = await import("@opencode/plugin")) } catch {}
export default (Plugin ? Plugin.define({ id: "todo-gate", setup }) : { id: "todo-gate", setup })
