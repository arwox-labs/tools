# Strict candidate passport — 2026-12-13

Scope: independent verification of /tmp/opencode/candidate. No code, configuration, Git or reload operations.

## R1 — runner

Command: `cd /tmp/opencode/candidate && bash tests/v-runner.sh`

Observed exit code: `1`. Verbatim combined output:

```text
V1 0 42/0
V2a 0 306/0
V2b 0 249/0
V2c 0 94/0
V2d 0 70/0
V3 2
CANDIDATE-VERDICT: FAIL: V3
```

## R2 — authority

Command (working directory /tmp/opencode/candidate): `bash bin/todo-gate-test --authority`

Observed exit code: `2`. Verbatim combined output:

```text
todo-gate-test: authority unavailable: no verified real host binding; offline fd fixtures are not authority evidence
todo-gate-test --authority: 0 passed, 0 failed; authority UNVERIFIED
```

## R3 — observed verdict

| Check | Observed | Verdict |
| --- | --- | --- |
| V1 | `V1 0 42/0`; exit 0, 42 passed, 0 failed | PASS |
| V2a | `V2a 0 306/0`; exit 0, 306 passed, 0 failed | PASS |
| V2b | `V2b 0 249/0`; exit 0, 249 passed, 0 failed | PASS |
| V2c | `V2c 0 94/0`; exit 0, 94 passed, 0 failed | PASS |
| V2d | `V2d 0 70/0`; exit 0, 70 passed, 0 failed | PASS |
| V3 | `V3 2`; independent authority exit 2: no verified real host binding; offline fd fixtures are not authority evidence | BLOCKED |
| Runner verdict | `CANDIDATE-VERDICT: FAIL: V3`; exit 1 | FAIL |

R1–R3 recorded above; R4 prints the final line from this file. Passport contract: every row has an observed value and the final line is present. Recording success does not imply candidate acceptance.

PASSPORT: FAIL: V3 BLOCKED (exit 2): no verified real host binding; runner exit 1
