import test from "node:test"
import assert from "node:assert/strict"
import { ranCodex, sawFallback, didEdits, delegated, shouldCorrect } from "./detect.js"

function tool(name, input, output) {
  return { type: "tool", name, state: { status: "completed", input, output: { output } } }
}

function assistant(parts) {
  return { info: { role: "assistant" }, parts }
}

const RUNNER_OK = "RUNNER role=builder model=gpt-6-luna sandbox=workspace-write rc=0 bytes=812 atom_sha=abc out=/root/workspaces/tools/docs/codex-audit/20261128/07-builder-x.md"
const RUNNER_QUOTA = "RUNNER role=builder model=gpt-6-luna sandbox=workspace-write rc=29 bytes=0 atom_sha=abc out=/root/workspaces/tools/docs/codex-audit/20261128/07-builder-x.md"

test("AC1: ranCodex true only for a machine RUNNER report with rc=0", () => {
  assert.equal(ranCodex([assistant([tool("shell", { command: "codex-role builder atom.md" }, RUNNER_OK)])]), true)
  assert.equal(ranCodex([]), false)
})

test("AC1: mentioning codex in a command is not proof — that hole is closed", () => {
  assert.equal(ranCodex([assistant([tool("shell", { command: "which codex; codex --version" }, "/root/.local/bin/codex")])]), false)
  assert.equal(ranCodex([assistant([tool("shell", { command: "codex exec -m gpt-6-luna -s read-only 'x'" }, "")])]), false)
  assert.equal(ranCodex([assistant([tool("shell", { command: "codex-atom atom.md" }, "FALLBACK: codex failed rc=1")])]), false)
})

test("AC2: sawFallback true only for a RUNNER report with rc=29", () => {
  assert.equal(sawFallback([assistant([tool("shell", { command: "codex-role builder atom.md" }, RUNNER_QUOTA)])]), true)
  assert.equal(sawFallback([assistant([tool("shell", { command: "codex-role builder atom.md" }, "FALLBACK: codex failed rc=29")])]), false)
  assert.equal(sawFallback([]), false)
})

test("AC3: didEdits catches edit/write/apply_patch/patch", () => {
  for (const name of ["edit", "write", "apply_patch", "patch"]) {
    assert.equal(didEdits([assistant([tool(name, { filePath: "/root/workspaces/projects/a.js" }, "ok")])]), true, name)
  }
})

test("AC3: didEdits catches writes done through shell", () => {
  for (const command of ["sed -i 's/a/b/' src/app.ts", "echo x > src/app.ts", "printf '1' >> src/app.ts", "cp src/a.ts src/b.ts", "git apply p.diff"]) {
    assert.equal(didEdits([assistant([tool("shell", { command }, "")])]), true, command)
  }
})

test("AC3: read-only shell is not an edit", () => {
  for (const command of ["git status --porcelain", "grep -n codex AGENTS.md", "cat README.md", "sed -n '1,20p' detect.js"]) {
    assert.equal(didEdits([assistant([tool("shell", { command }, "")])]), false, command)
  }
  assert.equal(didEdits([]), false)
})

test("AC4: a subagent delegation counts as implementation", () => {
  assert.equal(delegated([assistant([tool("subagent", { agent: "worker" }, "done")])]), true)
  assert.equal(delegated([assistant([tool("shell", { command: "ls" }, "")])]), false)
})

test("AC5: shouldCorrect — edits without runner report", () => {
  const edited = assistant([tool("edit", { filePath: "/root/workspaces/projects/a.js" }, "ok")])
  assert.equal(shouldCorrect([edited]), true)

  const shellEdit = assistant([tool("shell", { command: "sed -i 's/a/b/' a.js" }, "ok")])
  assert.equal(shouldCorrect([shellEdit]), true)

  const child = assistant([tool("subagent", { agent: "worker" }, "edited 3 files")])
  assert.equal(shouldCorrect([child]), true)
})

test("AC5: shouldCorrect — nothing to correct when Codex ran, quota ended, or no edits", () => {
  const viaCodex = assistant([tool("shell", { command: "codex-role builder atom.md" }, RUNNER_OK), tool("edit", { filePath: "/root/workspaces/projects/a.js" }, "ok")])
  assert.equal(shouldCorrect([viaCodex]), false)

  const quota = assistant([tool("shell", { command: "codex-role builder atom.md" }, RUNNER_QUOTA), tool("edit", { filePath: "/root/workspaces/projects/a.js" }, "ok")])
  assert.equal(shouldCorrect([quota]), false)

  const noEdits = assistant([{ type: "text", text: "прочитал файлы, правок нет" }])
  assert.equal(shouldCorrect([noEdits]), false)
})