import { test } from "node:test"
import assert from "node:assert/strict"
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { recordMessage } from "./index.js"

async function fixture(fn) {
  const dir = await mkdtemp(path.join(os.tmpdir(), "intake-card-"))
  try { await fn(dir) } finally { await rm(dir, { recursive: true, force: true }) }
}

test("creates revision 1", () => fixture(async (dir) => {
  await recordMessage("s 1", "  Ship intake card  ", "now", dir)
  const files = await (await import("node:fs/promises")).readdir(dir)
  const card = JSON.parse(await readFile(path.join(dir, files[0]), "utf8"))
  assert.equal(card.revision, 1)
  assert.equal(card.chars, "  Ship intake card  ".length)
  assert.equal(card.sources[0].chars, "  Ship intake card  ".length)
  assert.equal(card.sources.length, 1)
}))

test("stores a digest without the original message", () => fixture(async (dir) => {
  const message = "private-intake-phrase-7c2d91 do not persist this request"
  await recordMessage("s", message, "now", dir)
  const files = await (await import("node:fs/promises")).readdir(dir)
  const file = path.join(dir, files[0])
  const stored = await readFile(file, "utf8")
  const card = JSON.parse(stored)
  assert.equal(stored.includes("private-intake-phrase-7c2d91"), false)
  assert.equal(card.digest.length, 16)
  assert.equal(card.sources[0].digest.length, 16)
}))

test("records the message character count", () => fixture(async (dir) => {
  const message = "count this exact text: 🐈"
  await recordMessage("s", message, "now", dir)
  const files = await (await import("node:fs/promises")).readdir(dir)
  const card = JSON.parse(await readFile(path.join(dir, files[0]), "utf8"))
  assert.equal(card.chars, message.length)
  assert.equal(card.sources[0].chars, message.length)
}))

test("same message is idempotent", () => fixture(async (dir) => {
  assert.equal(await recordMessage("s", "task", "first", dir), true)
  assert.equal(await recordMessage("s", "task", "second", dir), false)
  const files = await (await import("node:fs/promises")).readdir(dir)
  const card = JSON.parse(await readFile(path.join(dir, files[0]), "utf8"))
  assert.equal(card.revision, 1)
  assert.equal(card.sources.length, 1)
}))

test("correction bumps revision and preserves fields", () => fixture(async (dir) => {
  await recordMessage("s", "task", "first", dir)
  const files = await (await import("node:fs/promises")).readdir(dir)
  const file = path.join(dir, files[0])
  const before = JSON.parse(await readFile(file, "utf8"))
  before.output = "deliverable"
  before.acceptance = ["criterion"]
  await writeFile(file, JSON.stringify(before))
  await recordMessage("s", "task corrected", "corrected", dir, before.task_id)
  const after = JSON.parse(await readFile(file, "utf8"))
  assert.equal(after.revision, 2)
  assert.equal(after.output, "deliverable")
  assert.deepEqual(after.acceptance, ["criterion"])
  assert.equal(after.sources.length, 2)
}))

test("unwritable target does not throw", () => fixture(async (dir) => {
  const file = path.join(dir, "not-a-directory")
  await writeFile(file, "x")
  const previous = process.env.INTAKE_DIR
  process.env.INTAKE_DIR = file
  let hook
  const { setup } = await import("./index.js")
  await setup({ session: { hook: async (_name, callback) => { hook = callback } } })
  try { await assert.doesNotReject(hook({ sessionID: "s", message: "task" }, {})) }
  finally { if (previous === undefined) delete process.env.INTAKE_DIR; else process.env.INTAKE_DIR = previous }
}))
