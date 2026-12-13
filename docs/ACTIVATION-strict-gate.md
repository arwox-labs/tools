# Strict gate activation and rollback — W1

Prepared procedure only, 2026-12-13. No activation, reload, merge or runtime probe was performed by W1. Commands below are for the authorized A3 release executor after every entry condition is verified.

## 1. Preconditions and evidence

Activation entry condition, quoted from [designer A1 §6, A3 and activation condition](codex-audit/20261212-w10/04-designer-a1.md:109):

> После V1–V3 один release writer для активной конфигурации.
> Поэтому A1 независим, а A3 зависит от фактического V3.

Before running the activation command, require all of the following:

- V1, V2 and **actual V3 green for the exact deployed revision**. `bash bin/todo-gate-test --authority` must exit `0` with independently verified host-authority evidence, not fixtures or a standalone PASS line.
- Branch `codex/strict-gate-candidate` merged into the authorized base; the installed candidate, plugin and guards match that merged revision. Obtain merge and revision evidence from the release owner; this document performs no Git operations.
- Executable `/root/workspaces/tools/bin/kill-switch` present; the canonical sentinel `/root/workspaces/tools/state/gate.off` is present and `kill-switch status` reports `KILL-SWITCH effective=on sentinel=1 env=0`. `TODO_GATE_OFF=1` must be absent in the host process as well as the release shell. Removing it in a child shell does not change the host environment.
- Authorized A3 executor has staged only instruction blocks 16/46 matching designer §4, and recorded the original configuration, instructions, revision, panel and session before activation. The existing supported load path and `opencode reload` invocation must be confirmed for that host. No new service, authority boundary or permissions are authorized here.
- The host is able to run V4 in existing panel `cl:ba-conf`, session `ses_d9608ab23ffegxV0ebW0O38She`, with the registered task and independent receipt verifier. Preserve the actual task binding; do not invent a task ID or substitute a shell-produced fd 3.

Journal path, quoted from [V3 route, “Где остаются доказательства”, line 49](codex-audit/20261212-w10/v3-route-63.md:49):

> Внутри стенда H пишет `/root/workspaces/tools/state/todo-gate/roadmap-journal.json`.

For the exact task, evidence is `checks[item.evidence]`, equal to independent `readReceipt(scope,n,item.evidence)`. The proposed protected export is `$V3_ARTIFACTS/receipt.json`; the route explicitly says that export is not yet implemented. Never copy the test journal into the live host or treat a path alone as proof.

Observed readiness limitation: [todo-gate-test:5–8](/root/workspaces/tools/bin/todo-gate-test:5) currently implements `--authority` as `authority UNVERIFIED`, exit `2`. W1 does not establish V3 green or the merge. `opencode --help` could not be inspected because opening its log returned `EROFS`; reload below is specified by designer A3, not runtime-verified by W1. These prerequisites must be resolved and evidenced before execution.

## 2. Exact activation command

Run this **1 Bash command** only after §1 is satisfied. It reruns the designer's pre-reload checks on the installed candidate, disarms the emergency switch (`off` enables the gate), invokes the specified reload, and checks local health. Any failure after disarming attempts the §4 rollback and exits nonzero. A timeout is a failed activation, not permission to retry blindly.

```bash
bash -euc '
  cd /root/workspaces/tools
  test -x bin/kill-switch
  test "${TODO_GATE_OFF:-}" != 1
  test "$(bin/kill-switch status)" = "KILL-SWITCH effective=on sentinel=1 env=0"
  timeout -k 3s 90s node --test opencode-plugins/todo-gate/*.test.js
  for suite in todo-gate-test tail-guard-test answer-guard-test report-guard-test; do
    timeout -k 3s 90s bash "bin/$suite"
  done
  timeout -k 3s 90s bash bin/todo-gate-test --authority
  rollback_on_failure() {
    rc=$?
    trap - EXIT
    if [ "$rc" -ne 0 ]; then
      /root/workspaces/tools/bin/kill-switch on || exit 2
      env -u TODO_GATE_OFF /root/workspaces/tools/bin/kill-switch status || exit 2
    fi
    exit "$rc"
  }
  trap rollback_on_failure EXIT
  /root/workspaces/tools/bin/kill-switch off
  test "$(bin/kill-switch status)" = "KILL-SWITCH effective=off sentinel=0 env=0"
  timeout -k 3s 30s opencode reload
  test "$(bin/kill-switch status)" = "KILL-SWITCH effective=off sentinel=0 env=0"
  timeout -k 2s 6s env -u TODO_SESSION_ID -u OPENCODE_SESSION_ID bin/todo-gate </dev/null
  pwd
  trap - EXIT
'
```

This command does not edit instructions, merge a branch or create a release record. Those are §1 entry conditions. Its exit `0` establishes only local command success; acceptance still requires the native V4 probe below. Keep the §4 command available throughout V4.

## 3. Health probe after activation

The activation command's local probe must exit `0`: switch state is `KILL-SWITCH effective=off sentinel=0 env=0`; the deliberately unbound non-claim CLI emits `TODO-GATE: WARN reason=source_unavailable` to stderr and exits `0`; `pwd` prints `/root/workspaces/tools`. This deliberately missing source is a fail-open control, not the live-source rollback signal.

Immediately perform the designer's **native V4 probe** through the existing host dispatcher in `cl:ba-conf`, session `ses_d9608ab23ffegxV0ebW0O38She`:

1. Execute native `todowrite` for the registered task with genuine independently checked evidence. Record its native ID and explicit successful result. Require exactly 1 host commit and read back its current revision.
2. Execute native `pwd`; require its actual output and successful tool result. A shell `pwd` outside this session cannot substitute for this check.
3. Submit the completion response through the host's normal release path. Require matching session/task/revision, independent receipt, internal `TODO-GATE: PASS revision=<n> open=0`, successful remaining guards (`WORK: COMPLETE`), and the host's release receipt for the actual emitted response. Revalidate the revision at release.

Designer A3 defines these native operations, but the inspected sources provide no verified CLI for submitting them to the live dispatcher. Do not invent such a CLI or replace the probe with fixtures. Availability of that dispatcher is a §1 prerequisite. If V4 cannot be executed or any check fails, preserve the failure evidence and run §4 immediately; do not report activation accepted.

## 4. Immediate rollback command and expected output

Verbatim emergency rollback command, executable from any directory:

```bash
/root/workspaces/tools/bin/kill-switch on
```

Expected: exit `0`, empty stdout and stderr. This enables emergency bypass by creating the canonical sentinel; repeating `on` is idempotent. Verify immediately:

```bash
env -u TODO_GATE_OFF /root/workspaces/tools/bin/kill-switch status
```

Expected: exit `0` and exactly:

```text
KILL-SWITCH effective=on sentinel=1 env=0
```

Implementation: [kill-switch:8](/root/workspaces/tools/bin/kill-switch:8), [on:35–44](/root/workspaces/tools/bin/kill-switch:35), [status:25–29](/root/workspaces/tools/bin/kill-switch:25). An unexpected sentinel type or access error returns `2`; rollback is then unconfirmed. Stop activation changes and retain that diagnostic. No reload is needed for the sentinel bypass because callbacks recheck it. This is gate bypass, not restoration of the previous release or permission to claim completion. With bypass active, `todo-gate --claim` must return `2`, `TODO-GATE: ERROR reason=gate_off`, with no PASS. Reconcile all roadmap changes and obtain fresh evidence before any later reactivation.

## 5. Immediate rollback signals and fail-open proof

Run §4 immediately on any of these **3 signals**:

1. **Tool call blocked by the roadmap gate**, including `pwd`, repair/edit or native `todowrite`. Preserve the native call ID and gate diagnostic. An independent host permission denial is not a roadmap-gate veto.
2. **GATE source_unavailable** on the expected authenticated live source after activation: `TODO-GATE: ERROR reason=source_unavailable` or a plugin warning for that live binding. Preserve session/task/revision and diagnostic metadata without secrets. The deliberately unbound local probe in §3 is excluded.
3. **Claim PASS without receipt**: any completion PASS or released completion buffer without the independent receipt for the exact provider/session/task/revision/item/target/check/result/outcome, or without the actual host release receipt. A model-written PASS string proves nothing.

The gate may block **only a completion claim, never a tool call**. Missing, unreadable, stale or foreign roadmap evidence must produce `WARN + ALLOW` for tools; it cannot grant completion. Canonical journal commits still require valid authority and evidence.

Concrete fail-open implementation, quoted from [index.js:228](/root/workspaces/tools/opencode-plugins/todo-gate/index.js:228):

```javascript
  } catch (error) { warn(reason(error), report) }
```

The actual `execute.before` hook also catches failures without rejecting the tool, [index.js:406–409](/root/workspaces/tools/opencode-plugins/todo-gate/index.js:406):

```javascript
      } catch (error) {
        if (isTodoWrite(input?.tool ?? input?.name)) issue(scope, reason(error))
        else warn(reason(error), report)
      }
```

CLI corroboration: [todo-gate:25–27](/root/workspaces/tools/bin/todo-gate:25) prints a warning and `return 0`; [todo-gate:253–254](/root/workspaces/tools/bin/todo-gate:253) selects the strict path only for `--claim`. Claim source failure returns `2` at [todo-gate:243–246](/root/workspaces/tools/bin/todo-gate:243). These are code citations read by W1, not a claim that V3/V4 passed.
