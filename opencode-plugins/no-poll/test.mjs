import assert from "node:assert/strict"
import { waitReason } from "./index.js"

const cases = [
  ["sleep 210; tail -2 x", true],
  ["sleep 240", true],
  ["sleep 5; ls", false],
  ["sleep 90 && date", true],
  ["ls -la", false],
  ["sleepy 200", false],
]

let passed = 0
for (const [command, expectsReason] of cases) {
  try {
    const reason = waitReason(command)
    assert.equal(typeof reason === "string" && reason.length > 0, expectsReason)
    passed += 1
  } catch {
    console.log(`FAIL ${command}`)
  }
}
if (passed === cases.length) console.log(`PASS ${passed}/${cases.length}`)
else process.exitCode = 1
