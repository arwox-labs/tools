# Atom 80.34: open PR for bin/sync.php numbered billing lock
id: 80.34

## Goal
Create branch codex/80-cli-numbered-lock from current main, update only bin/sync.php with the clone version wrapping numbered pairs in withBillingLock, and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-cli-numbered-lock and PR; read /tmp/opencode/kint-b24-lego/bin/sync.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`.
2) Create ref codex/80-cli-numbered-lock at $MAIN; if exists, reuse only if head is $MAIN.
3) Get blob SHA of bin/sync.php on the branch.
4) PUT only bin/sync.php from /tmp/opencode/kint-b24-lego/bin/sync.php with message "refactor(sync): lock numbered CLI billing pairs (80.28)".
5) Verify compare $MAIN...codex/80-cli-numbered-lock lists exactly 1 file bin/sync.php and numstat added+deleted <=80.
6) Open PR to main: title "refactor(sync): lock numbered CLI billing pairs (80.28)", body "Atom 80.28: numbered CLI pairs run process and flushBatches inside withBillingLock; old end-of-loop flush removed; 1 file changed (21 lines); php -l clean."
7) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. Compare lists exactly bin/sync.php with total changed <=80 lines.
2. PR number, URL, head SHA and checks verbatim.
3. $MAIN recorded.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no direct main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Extra file in compare, numstat >80, PR missing, or missing verbatim outputs.

## Roadmap
- [ ] Create branch from main and PUT bin/sync.php
- [ ] Verify compare and open PR; report PR and checks
