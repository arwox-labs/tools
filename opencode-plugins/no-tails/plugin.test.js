import test from "node:test"
import assert from "node:assert/strict"
import { setup, CORRECTION, COOLDOWN_MS } from "./index.js"

function makeContext(message, atoms = [], events, sessionID = "ses_test", assistantCounts = [1]) {
  const prompts = []
  const storage = new Map()
  const subscriptions = []
  const ctx = {
    location: { directory: "/no-such-no-tails-test-dir" },
    options: { bdList: async () => atoms },
    event: {
      subscribe(options) {
        subscriptions.push(options)
        return (async function* () {
          for (const id of events ?? ["evt_test"]) {
            yield { id, type: "session.execution.succeeded", data: { sessionID } }
          }
        })()
      },
    },
    session: {
      hook: async () => {},
      context: async () => {
        const count = assistantCounts[Math.min(contextCalls++, assistantCounts.length - 1)]
        return Array.from({ length: count }, (_, index) => ({
          id: `msg_${index}`,
          type: "assistant",
          content: [{ type: "text", text: message }],
        }))
      },
      prompt: async (prompt) => { prompts.push(prompt) },
    },
    storage: {
      get: async (key) => storage.get(key),
      set: async (key, value) => {
        if (value === undefined) throw new TypeError("storage value cannot be undefined")
        storage.set(key, value)
      },
    },
  }
  let contextCalls = 0
  return { ctx, prompts, subscriptions, storage }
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

test("prompts for a V2 assistant tail in content", async () => {
  const { ctx, prompts } = makeContext("## Не доделано")
  await setup(ctx)
  await waitForPrompt(prompts)
  assert.equal(prompts.length, 1)
})

test("does not prompt for clean V2 assistant content", async () => {
  const { ctx, prompts } = makeContext("готово")
  await setup(ctx)
  await new Promise((resolve) => setTimeout(resolve, 20))
  assert.equal(prompts.length, 0)
})

test("deduplicates the same assistant message across different event IDs", async () => {
  const { ctx, prompts } = makeContext("Итог: 2 из 3 провалено", [], ["evt_one", "evt_two"], "ses_dup")

  await setup(ctx)
  for (let attempt = 0; attempt < 50 && prompts.length < 1; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 10))
  }

  await new Promise((resolve) => setTimeout(resolve, 20))
  assert.equal(prompts.length, 1)
})

test("cooldown suppresses a cascade when each execution changes the signature", async () => {
  const { ctx, prompts } = makeContext("Итог: 2 из 3 провалено", [], ["evt_one", "evt_two"], "ses_cascade", [1, 2])

  const originalNow = Date.now
  Date.now = () => 100000
  try {
    await setup(ctx)
    for (let attempt = 0; attempt < 50 && prompts.length < 1; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10))
    }
    await new Promise((resolve) => setTimeout(resolve, 10))
  } finally {
    Date.now = originalNow
  }

  assert.equal(prompts.length, 1)
})

test("allows another correction after the cooldown expires", async () => {
  const { ctx, prompts } = makeContext("Итог: 2 из 3 провалено", [], ["evt_one", "evt_two"], "ses_cooldown_expired", [1, 2])

  const originalNow = Date.now
  let now = 100000
  Date.now = () => {
    const result = now
    now += COOLDOWN_MS + 1
    return result
  }
  try {
    await setup(ctx)
    for (let attempt = 0; attempt < 50 && prompts.length < 2; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10))
    }
  } finally {
    Date.now = originalNow
  }

  assert.equal(prompts.length, 2)
})

test("processes a clean assistant message without relying on an ID", async () => {
  const { ctx, prompts, storage } = makeContext("Готово. Все проверки прошли, ошибок нет.", [], undefined, "ses_no_msg_id")

  await setup(ctx)
  await new Promise((resolve) => setTimeout(resolve, 20))

  assert.equal(prompts.length, 0)
  assert.equal(storage.get("tail-corrected/ses_no_msg_id"), 0)
  assert.equal(storage.has("tail-error/ses_no_msg_id"), false)
})
