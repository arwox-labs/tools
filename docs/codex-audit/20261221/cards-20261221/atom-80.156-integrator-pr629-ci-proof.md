# Atom 80.156: collect CI-per-head proof for PR #629

## Goal
Integrator: read-only GitHub query to bind PR #629 (head b51f1da89bcd45d0abdf3ba679ae45671227e1a2) CI result to that exact SHA so offline reviewer can verify. Do not merge or edit anything.

## Allowed files
GitHub read-only API for repo arwoxbx24/kint-b24 PR #629; read audit artifact 09-integrator-atom-80.153*.md and 10-reviewer-atom-80.154*.md. No writes, no merge, no local edits, no secrets.

## Contract
1) `gh pr view 629 --repo arwoxbx24/kint-b24 --json number,state,headRefOid,baseRefOid,mergeable` quote verbatim.
2) `gh pr checks 629 --repo arwoxbx24/kint-b24` quote verbatim.
3) Query check runs for exact head: `gh api repos/arwoxbx24/kint-b24/commits/b51f1da89bcd45d0abdf3ba679ae45671227e1a2/check-runs` with jq projection `{total_count, check_runs: [.check_runs[] | {name, head_sha, status, conclusion, html_url, id}]}` and quote. Confirm head_sha equals b51f1da... and conclusion success for all required checks.
4) Quote PR diff file list: `gh pr diff 629 --repo arwoxbx24/kint-b24 --name-only` (expect 1 file src/SyncEngine.php) and confirm headRefOid matches.
5) End with PASS if all tied evidence printed else FAIL.

## Checks
Verbatim outputs tied to head SHA; PASS/FAIL.

## Prohibitions
No writes/GitHub mutations/merge, no secrets, no tests.

## Fail condition
Missing tied check-run output or head mismatch.

## Roadmap
- [ ] Query PR #629 metadata and check runs for exact head
- [ ] Quote outputs and verdict
