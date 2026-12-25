# Atom 80.105: analyst PR split plan for current accepted SyncEngine atoms

## Goal
Read-only: using audit artifacts (80.79 +5, 80.92 -2, 80.80 +6/-1, 80.81 +9/-1 accepted; 80.83/80.87/80.88/80.89 pending) and current clone src/SyncEngine.php, propose the exact PR split for accepted atoms so each PR touches 1 PHP file with added+deleted <=80 lines vs main 68710ff unless the 800-line allowlist exception applies; list what subset fits first PR with computed line sum.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/src/SyncEngine.php and audit artifacts. Write only own artifact in audit dir. No edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
1) Compute line sums from artifacts (list each referenced file and quoted numbers).
2) Propose first PR atom list and remaining groups, each <=80 changed lines (or 2-file <=800 if exception).
3) State next action for integrator (branch name, message, expected changed lines).

## Checks
Arithmetic and quoted artifact lines; PR groups within limits.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Unsummed claims or group over limit unflagged.

## Roadmap
- [ ] Sum accepted atom diff line counts
- [ ] Output PR split with limits and next integrator action
