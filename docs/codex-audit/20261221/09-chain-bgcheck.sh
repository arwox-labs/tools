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

cat > "$D/atom-80.376-integrator-docdiff-650.md" <<'C376'
# Atom 80.376: embed verbatim diff of doc PR #650 for offline review

## Goal
Integrator: run `gh pr view 650 --repo arwoxbx24/kint-b24 --json state,headRefOid,baseRefOid,title` and `gh pr diff 650 --repo arwoxbx24/kint-b24`; write verbatim outputs into report artifact, with the full diff between markers BEGIN PR DIFF and END PR DIFF and `sha256sum` of raw diff text plus `gh pr checks 650` check-runs JSON. This supplies offline reviewers the exact §53 exception wording. No writes to GitHub.

## Allowed files
Read-only GitHub; report artifact only.

## Contract
1) Quote PR state/head/base.
2) Embed verbatim diff between markers + sha256.
3) Quote check-runs JSON tied to head.
4) PASS/FAIL.

## Checks
Diff embedded verbatim, checks tied; PASS/FAIL.

## Prohibitions
No writes/merges/tests/secrets.

## Fail condition
Missing diff or state mismatch.

## Roadmap
- [ ] Fetch PR #650 metadata and diff
- [ ] Embed verbatim diff, sha256, checks
C376

cat > "$D/atom-80.377-reviewer-doc-650.md" <<'C377'
# Atom 80.377: offline reviewer for doc PR #650 (§53 exception)

## Goal
Offline reviewer: review doc PR #650 using artifacts /root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.373*.md and 09-integrator-atom-80.376*.md. Verify diff adds to docs/agent-rules/kint/OPERATING-CONTRACT.md under §53 the exception for atom 5d covering all four: atom 5d/PR #649, head SHA f0e70f1e0058c5a6ea6eb136bb7207f4a8c1e45c, file src/SyncEngine.php, methods withBookingStatusFields, withKintStatusStage, withInvoiceStage; docs-only change allowed by policy; CI success tied to PR head. End with exactly: REVIEW: sha=<head> verdict=PASS rc=0 or ...FAIL rc=1 reason=<code>.

## Allowed files
Read-only artifacts. No edits/network/tests/secrets.

## Contract
1) Quote exception wording and confirm all four coverage items.
2) Quote PR head/base, CI tied check-run.
3) Emit exact REVIEW line.

## Checks
Coverage and CI quoted; exact REVIEW line; PASS/FAIL.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW, missing coverage item.

## Roadmap
- [ ] Verify exception wording and CI
- [ ] Emit REVIEW line
C377

cat > "$D/atom-80.378-integrator-merge-doc-650.md" <<'C378'
# Atom 80.378: merge doc PR #650 (§53 exception)

## Goal
Integrator: append verbatim REVIEW line from 80.377 to PR #650 body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA. PASS/FAIL.

## Allowed files
GitHub PR #650; artifacts 10-reviewer-atom-80.377*.md, 09-integrator-atom-80.376*.md.

## Contract
1) Require REVIEW matching 'REVIEW:? sha=<head> verdict=PASS rc=0', PR OPEN/head/base.
2) Append line via gh pr edit --body-file -; quote it.
3) gh pr checks pass; merge allowed method --match-head-commit <head> --delete-branch.
4) Print new main SHA. PASS/FAIL.

## Checks
REVIEW quoted, MERGED, main SHA; PASS/FAIL.

## Prohibitions
No force, no other PRs/tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error.

## Roadmap
- [ ] Verify reviewer line
- [ ] Merge and print new main SHA
C378

cat > "$D/atom-80.379-reviewer-5d-exception2.md" <<'C379'
# Atom 80.379: offline reviewer for PR #649 with §53 exception merged on main

## Goal
Offline reviewer: review PR #649 using artifacts /root/workspaces/tools/docs/codex-audit/20261221/: 09-integrator-atom-80.378*.md (doc PR #650 merged, new main SHA, exception recorded in contract on base), 09-integrator-atom-80.376*.md (verbatim exception wording), 09-integrator-atom-80.369*.md (ancestry), 09-integrator-atom-80.366*.md (diff checksum 9affd939), 09-integrator-atom-80.361*.md (CI tied head f0e70f1e), 07-builder-atom-80.360*.md, 10-reviewer-atom-80.367*.md. Verify: exception on main covers atom 5d/PR #649, head f0e70f1e, src/SyncEngine.php, three methods; ancestry; diff checksum and 79 lines; both 80.271 fixes; CI tied success. Note on hashes: 09-integrator-atom-80.366 is the authoritative raw `gh pr diff` capture (sha256 9affd939...), superseding the earlier formatting-dependent hash recorded in 80.361 (afe04cf9...); 10-reviewer-atom-80.367 verified content equality by reproducing 9affd939. Cite artifacts; omit duplicate diff. End with exactly: REVIEW: sha=<head> verdict=PASS rc=0 or ...FAIL rc=1 reason=<code>.

## Allowed files
Read-only artifacts. No edits/network/tests/secrets.

## Contract
1) Quote exception wording coverage and merged main SHA from 80.378.
2) Confirm ancestry/checksum/fixes/CI.
3) Emit exact REVIEW line.

## Checks
All evidence quoted; exact REVIEW line; PASS/FAIL.

## Prohibitions
No edits/network/tests/secrets.

## Fail condition
Malformed REVIEW or missing evidence.

## Roadmap
- [ ] Verify merged exception and prior evidence
- [ ] Emit REVIEW line
C379

cat > "$D/atom-80.380-integrator-merge-5d-final.md" <<'C380'
# Atom 80.380: attach REVIEW and merge PR #649

## Goal
Integrator: append verbatim REVIEW line from 80.379 to PR #649 body, confirm CI green on exact head, merge allowed method --match-head-commit <head> --delete-branch, print new main SHA. PASS/FAIL.

## Allowed files
GitHub PR #649 branch codex/80.5d-status-owner2; artifacts 10-reviewer-atom-80.379*.md, 09-integrator-atom-80.361*.md.

## Contract
1) Require REVIEW matching 'REVIEW:? sha=<head> verdict=PASS rc=0', PR OPEN/head/base.
2) Append line via gh pr edit --body-file -; quote it.
3) gh pr checks pass; merge allowed method --match-head-commit <head> --delete-branch.
4) Print new main SHA. PASS/FAIL.

## Checks
REVIEW quoted, MERGED, main SHA; PASS/FAIL.

## Prohibitions
No force, no other PRs/tests/secrets.

## Fail condition
Reviewer FAIL, CI red, sha mismatch, merge error.

## Roadmap
- [ ] Verify reviewer line
- [ ] Merge and print new main SHA
C380

say "CHAIN7 START"
run_role 376 integrator "$D/atom-80.376-integrator-docdiff-650.md" /tmp/opencode/kint-b24-lego "--writable /tmp/opencode"
f=$(wait_art 09-integrator-atom-80.376 300) || { say P376_NO_ART; exit 1; }
grep -qE '^PASS$' "$f" || { say P376_FAIL; exit 1; }
run_role 377 reviewer "$D/atom-80.377-reviewer-doc-650.md" /tmp/opencode/kint-fresh ""
f=$(wait_art 10-reviewer-atom-80.377 600) || { say R377_NO_ART; exit 1; }
grep -qE '^REVIEW: sha=[0-9a-f]{40} verdict=PASS rc=0' "$f" || { say R377_FAIL; exit 1; }
run_role 378 integrator "$D/atom-80.378-integrator-merge-doc-650.md" /tmp/opencode/kint-b24-lego "--writable /tmp/opencode"
f=$(wait_art 09-integrator-atom-80.378 600) || { say M378_NO_ART; exit 1; }
grep -qE '^PASS$' "$f" || { say M378_FAIL; exit 1; }
run_role 379 reviewer "$D/atom-80.379-reviewer-5d-exception2.md" /tmp/opencode/kint-fresh ""
f=$(wait_art 10-reviewer-atom-80.379 600) || { say R379_NO_ART; exit 1; }
grep -qE '^REVIEW: sha=[0-9a-f]{40} verdict=PASS rc=0' "$f" || { say R379_FAIL; exit 1; }
run_role 380 integrator "$D/atom-80.380-integrator-merge-5d-final.md" /tmp/opencode/kint-b24-lego "--writable /tmp/opencode"
f=$(wait_art 09-integrator-atom-80.380 600) || { say M380_NO_ART; exit 1; }
grep -qE '^PASS$' "$f" || { say M380_FAIL; exit 1; }
say "CHAIN7 DONE"
