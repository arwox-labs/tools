import test from "node:test";
import assert from "node:assert/strict";
import plugin, { isDetachedAgentLaunch, setup } from "./index.js";

for (const command of [
  "nohup codex-role builder x",
  "codex-role builder x &",
  "( codex exec -m x ) &",
  "setsid opencode run",
  "codex-atom x &",
  "codex-swarm x; disown",
  "nohup claude x",
]) {
  test(`denies detached agent: ${command}`, () => {
    assert.equal(isDetachedAgentLaunch(command), true);
  });
}

for (const command of [
  "timeout 600 /root/workspaces/tools/bin/codex-role builder x",
  "git status && ls",
  "codex exec -m x && ls",
  "codex-role builder x &> output.log",
  "codex-role builder x > /tmp/a.log 2>&1",
  "nohup sleep 600 &",
  "setsid git status",
  "claude x",
  "",
  undefined,
  null,
  {},
]) {
  test(`passes foreground or unrelated command: ${String(command)}`, () => {
    assert.equal(isDetachedAgentLaunch(command), false);
  });
}

async function getBefore() {
  let before;
  await setup({ tool: { hook: async (event, handler) => {
    assert.equal(event, "execute.before");
    before = handler;
  } } });
  assert.equal(typeof before, "function");
  return before;
}

test("registers the plugin and denies through each argument source", async () => {
  assert.equal(plugin.setup, setup);
  assert.equal(plugin.id, "exec-contour-gate");
  const before = await getBefore();
  for (const [input, output] of [
    [{ tool: "bash" }, { args: { command: "nohup codex-role builder x" } }],
    [{ name: "shell", args: { cmd: "setsid opencode run" } }, undefined],
    [{ tool: "bash", input: { command: "( codex exec -m x ) &" } }, undefined],
    [{ tool: "shell", args: "nohup claude x" }, undefined],
  ]) {
    await assert.rejects(before(input, output), /вне терминала запрещён.*переднем плане.*владелец/s);
  }
});

test("preserves calls, foreground launchers, tool filtering and argument precedence", async () => {
  const before = await getBefore();
  const input = { tool: "bash", args: { command: "nohup codex-role builder x" } };
  const output = { args: { command: "timeout 600 /root/workspaces/tools/bin/codex-role builder x" } };
  const original = structuredClone({ input, output });
  await before(input, output);
  assert.deepEqual({ input, output }, original);
  await before({ tool: "read", name: "bash", args: input.args });
  await before({ tool: "bash", args: { command: "git status && ls" } });
  await before({ tool: "bash", args: { command: "codex-role builder x > /tmp/a.log 2>&1" } });
  await before();
});

test("internal errors leave the call untouched even with denial-like messages", async () => {
  const before = await getBefore();
  const broken = { get args() { throw new Error("Запуск агента вне терминала запрещён"); } };
  await assert.doesNotReject(before({ tool: "bash" }, broken));
  await assert.doesNotReject(before({ get tool() { throw new Error("broken input"); } }));
});

test("unavailable or failing registration leaves setup fail-open", async () => {
  await assert.doesNotReject(setup());
  await assert.doesNotReject(setup({ tool: { hook() { throw new Error("unavailable"); } } }));
  await assert.doesNotReject(setup({ get tool() { throw new Error("broken context"); } }));
});

test("uses the reference shell hook fallback", async () => {
  let before;
  await setup({ shell: { hook(event, handler) {
    assert.equal(event, "create.before");
    before = handler;
  } } });
  await assert.rejects(before({ tool: "shell", args: { command: "setsid opencode run" } }));
});
