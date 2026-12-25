# Atom 80.356: consolidated stage-8 transfer with policy amendment

## Goal
Builder: in /tmp/opencode/kint-big (clean clone of current main) implement the full stage-8 transfer in ONE change set: (1) amend bin/check.sh policy so a consolidated transfer PR may move methods from src/SyncEngine.php into MULTIPLE allowlisted destination files (each destination file <=800 lines, net deletion of SyncEngine >0, all destinations from base allowlist) — also exempt check.sh change itself from the mixed-change block; (2) move ALL 13 transfer groups listed in /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md out of src/SyncEngine.php into their destination files (must exist in allowlist; add missing allowlist entries in same PR if policy allows), so that `wc -l src/SyncEngine.php` <=1500; (3) run `php -l` on every changed PHP file, `bash bin/check.sh --policy $(git rev-parse HEAD)` must exit 0 on the working diff (or report exact policy error). No commit/push. If any part cannot be completed, still write partial diff and state exactly what remains.

## Allowed files
/tmp/opencode/kint-big/** only: src/SyncEngine.php, allowlisted destination files, bin/check.sh, bin/codesize-transfer-allowlist.txt. Read-only artifacts in /root/workspaces/tools/docs/codex-audit/20261221/. No other trees, no tests, no secrets.

## Contract
1) Quote plan 80.207 method groups.
2) Apply moves; quote `wc -l src/SyncEngine.php`, per-destination `wc -l`, and `git diff --stat`.
3) `php -l` all changed PHP files exit 0; policy self-check output quoted.
4) PASS only if engine <=1500, every destination <=800, php -l clean, policy passes.
5) PASS/FAIL.

## Checks
wc engine <=1500; destination <=800; php -l; policy; PASS/FAIL.

## Prohibitions
No tests, no secrets, no commit/push, no files outside /tmp/opencode/kint-big.

## Fail condition
Engine >1500, destination >800, syntax error, policy failure.

## Roadmap
- [ ] Amend policy for consolidated multi-destination transfer
- [ ] Move all 13 groups, verify wc/php -l/policy
