import test from "node:test"
import assert from "node:assert/strict"
import { setup, CORRECTION } from "./index.js"

function makeContext(message, atoms = []) {
  const prompts = []
  const storage = new Map()
  const subscriptions = []
  const ctx = {
    options: { bdList: async () => atoms },
    event: {
      subscribe(options) {
        subscriptions.push(options)
        return (async function* () {
          yield { type: "session.execution.succeeded", data: { sessionID: "ses_test" } }
        })()
      },
    },
    session: {
      hook: async () => {},
      context: async () => [{
        info: { role: "assistant", path: { cwd: "/no-such-no-tails-test-dir" } },
        parts: [{ type: "text", text: message }],
      }],
      prompt: async (prompt) => { prompts.push(prompt) },
    },
    storage: {
      get: async (key) => storage.get(key),
      set: async (key, value) => storage.set(key, value),
    },
  }
  return { ctx, prompts, subscriptions }
}

async function waitForPrompt(prompts) {
  for (let attempt = 0; attempt < 50 && prompts.length === 0; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }
}

test("prompts once with the correction for an open atom", async () => {
  const { ctx, prompts, subscriptions } = makeContext("Итог: осталось 2 шага", [
    { id: "atom_test", title: "[ses_test] unfinished", metadata: { session: "ses_test" } },
  ])

  await setup(ctx)
  await waitForPrompt(prompts)

  assert.deepEqual(subscriptions[0].types, ["session.execution.succeeded", "session.execution.failed"])
  assert.equal(prompts.length, 1)
  assert.ok(prompts[0].text.startsWith(CORRECTION))
})

test("does not prompt for a clean message", async () => {
  const { ctx, prompts } = makeContext("Готово. Все проверки прошли, ошибок нет.")

  await setup(ctx)
  await new Promise((resolve) => setTimeout(resolve, 20))

  assert.equal(prompts.length, 0)
})
