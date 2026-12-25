# Atom 80.235: collect base allowlist + tied CI proof for PR #635

## Goal
Integrator: read-only GitHub queries completing evidence for PR #635 (branch codex/80.89-transfer2, head e8c3f70778b78086a2ed433ec0c4dbc9f513eed6, base d169ce459a5da5c056cc86b45054e801b4cf22bc). No merge/edit.

## Allowed files
GitHub read-only arwoxbx24/kint-b24 PR #635; artifacts 09-integrator-atom-80.208*.md, 10-reviewer-atom-80.209*.md. No writes/merge/tests/secrets.

## Contract
1) `gh pr view 635 --json number,state,headRefOid,baseRefOid,mergeable` quote verbatim.
2) Base allowlist proof: `gh api repos/arwoxbx24/kint-b24/contents/bin/codesize-transfer-allowlist.txt?ref=d169ce459a5da5c056cc86b45054e801b4cf22bc --jq .content | base64 -d` quote verbatim, showing src/ProductRowWriter.php exact line.
3) Tied CI: `gh api repos/arwoxbx24/kint-b24/commits/e8c3f70778b78086a2ed433ec0c4dbc9f513eed6/check-runs` jq `{total_count, check_runs:[.check_runs[]|{name,head_sha,status,conclusion,id,html_url}]}` quote; confirm head_sha equals e8c3f707... and success.
4) Quote `gh pr diff 635 --name-only` (=2 files) and `gh api repos/arwoxbx24/kint-b24/compare/d169ce459a5da5c056cc86b45054e801b4cf22bc...e8c3f70778b78086a2ed433ec0c4dbc9f513eed6 --jq '.files[]|{filename,additions,deletions,status}'`.
5) PASS/FAIL.

## Checks
Tied evidence quoted; PASS/FAIL.

## Prohibitions
No writes/merge/tests/secrets.

## Fail condition
Head mismatch or missing allowlist/check-run evidence.

## Roadmap
- [ ] Query PR #635 metadata, base allowlist, check-runs
- [ ] Quote evidence and verdict
