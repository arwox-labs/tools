# Atom 80.7: open PR for FieldMapper totals union atom
id: 80.7

## Goal
Create branch codex/80-totals-union from current main, update only src/FieldMapper.php with the clone version using `$fields += self::paymentFields($totals)`, and open a PR to main; do not merge.

## Allowed files
Remote GitHub branch codex/80-totals-union and PR; read /tmp/opencode/kint-b24-lego/src/FieldMapper.php. No local repo edits, no main tree, no DB/PM2/Bitrix24, no secrets.

## Contract
1) Record `MAIN=$(gh api repos/arwoxbx24/kint-b24/git/ref/heads/main --jq .object.sha)`.
2) Create ref `codex/80-totals-union` at $MAIN: `gh api repos/arwoxbx24/kint-b24/git/refs -f ref=refs/heads/codex/80-totals-union -f sha=$MAIN` (if exists, report and reuse only if head is $MAIN).
3) Read existing blob `SHA=$(gh api repos/arwoxbx24/kint-b24/contents/src/FieldMapper.php?ref=codex/80-totals-union --jq .sha)`.
4) PUT only src/FieldMapper.php: `gh api -X PUT repos/arwoxbx24/kint-b24/contents/src/FieldMapper.php -f message='refactor(sync): simplify invoice totals delegation (80.6)' -f content="$(base64 -w0 /tmp/opencode/kint-b24-lego/src/FieldMapper.php)" -f sha=$SHA -f branch=codex/80-totals-union`.
5) Verify `gh api repos/arwoxbx24/kint-b24/compare/$MAIN...codex/80-totals-union --jq '.files[].filename'` prints exactly src/FieldMapper.php.
6) Open PR: `gh pr create --base main --head codex/80-totals-union --title "refactor(sync): invoice totals single owner merge (80.6)" --body "Atom 80.6: invoiceFields uses paymentFields union; 1 file changed; php -l clean."`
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
