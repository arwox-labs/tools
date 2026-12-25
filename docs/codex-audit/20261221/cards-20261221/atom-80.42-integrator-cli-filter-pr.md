# Atom 80.42: open PR for SyncTickClient batch invoice filter exclusion
id: 80.42

## Goal
After PR #621 is merged, create branch codex/80-cli-filter from current main, update only bin/sync.php with the clone version adding invoices-* exclusion in batch(), and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-cli-filter and PR; read /tmp/opencode/kint-b24-lego/bin/sync.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`; verify main bin/sync.php contains `withBillingLock` (PR #621 merged). If not, stop and report blocker.
2) Create ref codex/80-cli-filter at $MAIN.
3) Get blob SHA of bin/sync.php on branch; PUT rewrite from clone with message "refactor(sync): drop filtered invoices-* commands from batch (80.36)".
4) Verify compare $MAIN...codex/80-cli-filter lists exactly 1 file bin/sync.php and numstat added+deleted <=80 (expected ~4 lines).
5) Open PR to main: title "refactor(sync): drop filtered invoices-* commands from batch (80.36)", body "Atom 80.36: batch() excludes invoices-* commands whose params were changed by filterPortalFields so trimmed true never confirms original amounts; 1 file changed; php -l clean."
6) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. PR #621 presence in main bin/sync.php proven.
2. Compare lists exactly bin/sync.php with total changed <=80 lines.
3. PR number, URL, head SHA and checks verbatim.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no direct main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
PR #621 not in main, extra file, numstat >80, or missing verbatim outputs.

## Roadmap
- [ ] Verify main contains PR #621 and create branch/PUT bin/sync.php
- [ ] Check compare limits and open PR; report PR and checks
