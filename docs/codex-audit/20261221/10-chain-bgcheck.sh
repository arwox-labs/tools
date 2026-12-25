#!/bin/bash
set -u
A=/root/workspaces/tools/docs/codex-audit/20261221
D=/root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work/20261221-owner-safety
B=/root/workspaces/tools/bin/codex-role
LOG=/tmp/opencode/chain.log
say() { echo "$(date +%H:%M:%S) $*" >> "$LOG"; }
wait_art() {
  local pat=$1 t=${2:-600} i=0 f
  while [ $i -lt $t ]; do
    f=$(ls -t "$A/"*"$pat"*.md 2>/dev/null | head -1)
    if [ -n "${f:-}" ] && [ -s "$f" ] && { grep -qE '^REVIEW: sha=' "$f" || grep -qE '^(PASS|FAIL)$' "$f"; }; then echo "$f"; return 0; fi
    sleep 5; i=$((i+5))
  done
  return 1
}
run_role() { local id=$1 role=$2 card=$3 proj=$4 extra=${5:-}; say "RUN $id $role"; $B "$role" "$card" --project "$proj" $extra >> "$LOG" 2>&1; say "$id rc=$?"; }

cat > "$D/atom-80.416-builder-s8g7.md" <<'C416'
# Atom 80.416: transfer group 7 (companies) out of SyncEngine

## Goal
Builder: do NOT run git mutations; work in plain directory /tmp/opencode/kint-main-415 (export of GitHub main 346973a6119cdf5b2377db68dce33f000926ea6b; src/SyncEngine.php is 5308 lines, src/PaymentSync.php already exists). Read design /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.353-designer-s8g.md (group 7 -> src/CompanyProjection.php designed on f98196cc) and plan 04-designer-atom-80.207-designer-stage8-batches.md group 7. Rebase onto the current engine: create src/CompanyProjection.php and remove the moved methods from src/SyncEngine.php, preserving behavior exactly; keep current 5d, BookingStatusProjection, SearchDocSync and PaymentSync integrations intact. Keep any public/protected entry as delegate with original visibility/signature where the design or existing tests require it; keep private reflection-used delegates if tests call them (avoid adding @SuppressWarnings unless CI needs it; suppress PHPMD with quoted form and PHPStan issue only if required). Limits: destination <=800 lines, engine net deletion >0, only these 2 PHP files plus optional SyncEngine.before.php snapshot. Save `cp src/SyncEngine.php SyncEngine.before.php` before editing; report php -l both, wc -l both, `git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php`. No tests, no KINT calls, no secrets. End with PASS or FAIL line.

## Allowed files
/tmp/opencode/kint-main-415/src/SyncEngine.php, src/CompanyProjection.php, SyncEngine.before.php.

## Contract
1) Quote design and base anchors.
2) Implement transfer on current content.
3) Quote php -l, wc -l, numstat.
4) PASS/FAIL.

## Checks
php -l clean both, destination <=800 lines, engine net deletion, 2 PHP files only; PASS/FAIL.

## Prohibitions
No git mutations, no tests, no KINT calls, no secrets, no other source files.

## Fail condition
Syntax error, limit exceeded, third source file changed.

## Roadmap
- [ ] Read design 80.353 and current anchors
- [ ] Implement transfer and quote evidence
C416

cat > "$D/atom-80.417-integrator-s8g7-pr.md" <<'C417'
# Atom 80.417: publish group 7 transfer PR via GitHub API and embed diff

## Goal
Integrator: publish via GitHub git data API (gh): read main head SHA (must be 346973a6119cdf5b2377db68dce33f000926ea6b), create branch codex/80.416-s8g7-companies from it, upload src/SyncEngine.php and src/CompanyProjection.php contents from /tmp/opencode/kint-main-415 as blobs, create tree with base_tree of main head and create commit (message `refactor(sync): move company projection to CompanyProjection (80.416)`), update ref, open PR to main. Wait for CI check `test` completion; quote check-runs JSON with head_sha and conclusion. Run `gh pr diff <n>` and embed verbatim between markers BEGIN PR DIFF / END PR DIFF with sha256 of raw diff and numstat. Print PR number, head SHA, base SHA, CI status. No merge, no tests, no push to main.

## Allowed files
Branch codex/80.416-s8g7-companies and PR in arwoxbx24/kint-b24; report artifact. Read files in /tmp/opencode/kint-main-415.

## Contract
1) Create branch/commit via API from exact main head; quote PR number/head/base.
2) Wait CI; quote tied check-runs JSON.
3) Embed verbatim diff + sha256 + numstat.
4) PASS/FAIL.

## Checks
PR opened, CI success tied to head, diff embedded; PASS/FAIL.

## Prohibitions
No merge, no force, no tests, no secrets, no edits beyond the 2 builder files.

## Fail condition
CI red, head/base mismatch, diff missing.

## Roadmap
- [ ] Create branch and PR via API from builder files
- [ ] Wait CI and embed diff evidence
C417

cat > "$D/atom-80.418-reviewer-s8g7.md" <<'C418'
# Atom 80.418: offline reviewer for group 7 transfer PR

## Goal
Offline reviewer: review the group 7 transfer PR using artifacts in /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.417*.md (PR number/head/base, CI tied check-runs, verbatim diff between markers + sha256 + numstat), 07-builder-atom-80.416*.md, 04-designer-atom-80.353-designer-s8g.md (design), 04-designer-atom-80.207-designer-stage8-batches.md (plan; allowlist includes src/CompanyProjection.php). Verify: behavior-preserving move (methods removed from engine and present in new class, calls updated, 5d and prior group integrations kept); existing public/protected/reflection-used entries preserved per plan; exactly 2 PHP files (src/SyncEngine.php + src/CompanyProjection.php) both allowed; destination <=800 lines; engine net deletion >0; no tests/docs changed; CI success tied to exact head. Cite artifacts; omit duplicate full diff. End with exactly: REVIEW: sha=<head> verdict=PASS rc=0 or ...FAIL rc=1 reason=<code>.

## Allowed files
Read-only artifacts. No edits/network/tests/secrets.

## Contract
1) Quote PR/head/base, CI tie, numstat.
2) Verify transfer and limits.
3) Emit exact REVIEW line.

## Checks
Quoted evidence; exact REVIEW line; PASS/FAIL.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, wrong sha, blocking defect.

## Roadmap
- [ ] Verify PR diff against design and limits
- [ ] Emit REVIEW line
C418

cat > "$D/atom-80.419-integrator-s8g7-merge.md" <<'C419'
# Atom 80.419: attach REVIEW and merge group 7 transfer PR

## Goal
Integrator: find the PR for branch codex/80.416-s8g7-companies, append verbatim REVIEW line from 80.418 to PR body, confirm CI green on exact head, merge allowed method with --match-head-commit <head> --delete-branch, print new main SHA. PASS/FAIL.

## Allowed files
PR for branch codex/80.416-s8g7-companies; artifacts 10-reviewer-atom-80.418*.md, 09-integrator-atom-80.417*.md.

## Contract
1) Require REVIEW matching 'REVIEW:? sha=<head> verdict=PASS rc=0' and PR OPEN/head/base.
2) Append line via gh pr edit --body-file -; quote it.
3) Merge allowed method --match-head-commit <head> --delete-branch; print new main SHA.
4) PASS/FAIL.

## Checks
REVIEW quoted, MERGED, main SHA; PASS/FAIL.

## Prohibitions
No force, no other PRs, no tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error.

## Roadmap
- [ ] Verify reviewer line
- [ ] Merge and print new main SHA
C419

say "CHAIN15 START"
run_role 416 builder "$D/atom-80.416-builder-s8g7.md" /tmp/opencode/kint-main-415 "--writable /tmp/opencode"
f=$(wait_art 07-builder-atom-80.416 900) || { say B416_NO_ART; exit 1; }
grep -qE '^PASS$' "$f" || { say B416_FAIL; exit 1; }
run_role 417 integrator "$D/atom-80.417-integrator-s8g7-pr.md" /tmp/opencode/kint-b24-lego "--writable /tmp/opencode"
f=$(wait_art 09-integrator-atom-80.417 1200) || { say P417_NO_ART; exit 1; }
grep -qE '^PASS$' "$f" || { say P417_FAIL; exit 1; }
run_role 418 reviewer "$D/atom-80.418-reviewer-s8g7.md" /tmp/opencode/kint-b24-lego ""
f=$(wait_art 10-reviewer-atom-80.418 600) || { say R418_NO_ART; exit 1; }
grep -qE '^REVIEW: sha=[0-9a-f]{40} verdict=PASS rc=0' "$f" || { say R418_FAIL; exit 1; }
run_role 419 integrator "$D/atom-80.419-integrator-s8g7-merge.md" /tmp/opencode/kint-b24-lego "--writable /tmp/opencode"
f=$(wait_art 09-integrator-atom-80.419 600) || { say M419_NO_ART; exit 1; }
grep -qE '^PASS$' "$f" || { say M419_FAIL; exit 1; }
say "CHAIN15 DONE"
