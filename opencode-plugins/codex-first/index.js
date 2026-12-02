import { shouldCorrect } from "./detect.js"

export const LAW =
  "CODEX-FIRST: реализация идёт через Codex. Атом запускается как `codex-role <role> <atom.md>` (12 ролей) или роем `codex-swarm <atoms-dir> --parallel N` (N≤5); доказательство — только машинная строка `RUNNER role=… model=… sandbox=… rc=0 …`, её печатает запускатель. Упоминание команды в тексте, вывод `FALLBACK:` из головы агента и правка через shell или субагента доказательством не считаются. Отказ Codex — только `rc=29` в отчёте RUNNER."
export const CORRECTION =
  "Ты изменил файлы (или передал правку субагенту) без отчёта RUNNER от Codex. Переделай по CODEX-FIRST: запиши атом в файл и запусти `codex-role <role> <atom.md> --project <repo>` через shell, покажи строку `RUNNER … rc=0`. Если квота кончилась, будет `RUNNER … rc=29` — только это законный фолбэк."
export const HALT =
  "STAGE DIAGNOSTIC: критерий не подтверждён строкой `RUNNER … rc=0` после 3 коррекций. Независимую разрешённую работу продолжай; в отчёте владельцу явно отметь неподтверждённый критерий. Повторных коррекций не будет."
export const MAX_CORRECTIONS = 3
export const COOLDOWN_MS = 60000

export async function setup(ctx) {
  await ctx.session.hook("context", (event) => {
    event.system.push({ type: "text", text: LAW })
  })

  const controller = new AbortController()
  void (async () => {
    try {
      for await (const ev of ctx.event.subscribe({ types: ["session.execution.succeeded", "session.execution.failed"], signal: controller.signal })) {
        try {
          const sessionID = ev.data?.sessionID ?? ev.sessionID ?? ev.properties?.sessionID
          if (!sessionID) continue

          const messages = await ctx.session.context({ sessionID })
          if (!shouldCorrect(messages)) continue

          const assistantCount = messages.filter((item) => item.info?.role === "assistant").length
          const lastText = messages.filter((item) => item.info?.role === "assistant").at(-1)?.parts?.filter((part) => part.type === "text").map((part) => part.text).join("") ?? ""
          const sig = assistantCount + "|" + lastText
          const sigKey = "codex-first-sig/" + sessionID
          if ((await ctx.storage.get(sigKey)) === sig) continue
          await ctx.storage.set(sigKey, sig)

          const key = "codex-first/" + sessionID
          const last = Number(await ctx.storage.get("codex-first-last/" + sessionID)) || 0
          if (Date.now() - last < COOLDOWN_MS) continue
          await ctx.storage.set("codex-first-last/" + sessionID, Date.now())
          const count = Number(await ctx.storage.get(key)) || 0
          if (count >= MAX_CORRECTIONS) {
            // Не выключаемся молча: один раз объявляем остановку стадии и держим счётчик исчерпанным.
            const haltKey = "codex-first-halt/" + sessionID
            if (await ctx.storage.get(haltKey)) continue
            await ctx.storage.set(haltKey, 1)
            await ctx.session.prompt({ sessionID, text: HALT })
            continue
          }
          await ctx.storage.set(key, count + 1)
          await ctx.session.prompt({ sessionID, text: CORRECTION })
        } catch (error) {
          if (error?.name === "AbortError") break
        }
      }
    } catch (error) {
      if (error?.name !== "AbortError") throw error
    }
  })()

  return () => controller.abort()
}

let Plugin
try { ({ Plugin } = await import("@opencode/plugin")) } catch {}
export default (Plugin ? Plugin.define({ id: "codex-first", setup }) : { id: "codex-first", setup })
