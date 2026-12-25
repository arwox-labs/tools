# Atom 78.1: confirm and merge PR #610 (document-only Lego plan fix)
id: 78.1

## Goal
Confirm GitHub state of PR #610 (document-only plan amendment kint-b24-9t5) and merge it into main only when open with green required checks on the exact head SHA; change nothing else.

## Allowed files
No repository file writes. Remote GitHub merge of PR #610 only. No local working-tree, DB, PM2, Bitrix24 or code changes.

## Contract
Repo /root/workspaces/projects/clients/sanatory-avto/kint-b24 (read-only); GitHub arwoxbx24/kint-b24 PR #610. Commands: `gh pr view 610 --json number,state,headRefOid,baseRefName,mergeStateStatus,files`; `gh pr checks 610` or `gh api repos/arwoxbx24/kint-b24/commits/<sha>/check-runs`; `gh api repos/arwoxbx24/kint-b24 --jq .allow_merge_commit,.allow_squash_merge,.allow_rebase_merge`. If state MERGED: report merged SHA. If OPEN, files contain only docs/plans/20261214-syncengine-split.md and all checks success on headRefOid: merge with `gh pr merge 610 <allowed-method> --match-head-commit <headRefOid>`; report result. Otherwise do not merge; report exact blocker. Artifact holds verbatim outputs.

## Checks
1. `gh pr view 610` reports state with headRefOid verbatim.
2. Files list shows only docs/plans/20261214-syncengine-split.md and checks for headRefOid are success.
3. After merge PR state is MERGED with merge commit SHA; else artifact names the refusal reason.

## Prohibitions
No file edits, no git pull/checkout/reset, no PM2/DB/Bitrix24 actions, no code files, no force push, no other PRs, no secrets.

## Fail condition
Merged with failing or unverified checks, non-doc files, any local or service change, or missing verbatim evidence.

## Roadmap
- [ ] Read PR #610 state, files and check-runs for head SHA
- [ ] Merge only if doc-only and checks green; else report blocker
- [ ] Record merged SHA or refusal evidence in artifact
