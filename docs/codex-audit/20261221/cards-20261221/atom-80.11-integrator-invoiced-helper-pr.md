# Atom 80.11: open PR for FieldMapper invoicedTotalFromRows helper
id: 80.11

## Goal
Create branch codex/80-invoiced-helper from current main, update only src/FieldMapper.php with the clone version adding invoicedTotalFromRows(), and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-invoiced-helper and PR; read /tmp/opencode/kint-b24-lego/src/FieldMapper.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`.
2) Create ref `codex/80-invoiced-helper` at $MAIN: `gh api repos/arwoxbx24/kint-b24/git/refs -f ref=refs/heads/codex/80-invoiced-helper -f sha=$MAIN` (if exists, report and reuse only if head is $MAIN).
3) Read blob SHA `SHA=$(gh api repos/arwoxbx24/kint-b24/contents/src/FieldMapper.php?ref=codex/80-invoiced-helper --jq .sha)`.
4) PUT only src/FieldMapper.php: `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/FieldMapper.php -f message='refactor(sync): add invoicedTotalFromRows helper (80.10)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/FieldMapper.php)" -f sha=$SHA -f branch=codex/80-invoiced-helper`.
5) Verify `gh api repos/arwoxbx24/kint-b24/compare/$MAIN...codex/80-invoiced-helper --jq '.files[].filename'` prints exactly src/FieldMapper.php.
6) Open PR: `gh pr create --base main --head codex/80-invoiced-helper --title "refactor(sync): add invoicedTotalFromRows helper (80.10)" --body "Atom 80.10: pure helper summing known invoice amounts; 1 PHP file changed; php -l clean."`
7) Report `gh pr view <n> --json number,url,headRefOid,state` and `gh pr checks <n>` verbatim.

## Checks
1. Compare against $MAIN lists exactly 1 file src/FieldMapper.php.
2. PR number, URL, head SHA and check status reported verbatim.
3. $MAIN recorded.

## Prohibitions
No merge, no force push, no branch deletion, no local git changes, no main edits, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Extra file in compare, PR missing, or missing verbatim outputs.

## Roadmap
- [ ] Create branch from main and PUT FieldMapper.php
- [ ] Verify compare and open PR; report PR and checks
