# Atom 80.80: acceptance records without aggregates (80.64-B)

## Goal
Implement card 2 (80.64-B) of /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.64-analyst-stage4-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: acceptance fields must not carry invoice aggregates; acceptance signature stored under its own key acceptance:{id} while mapping type stays payment, so payment-* and acceptance-* do not confirm the same signature.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php.

## Contract
Read analyst card 2 and code at SyncEngine.php:5743/5750 and FieldMapper::paymentFields usage; apply minimal diff: remove aggregate amount fields from acceptance payload and store acceptance signature under acceptance:{id} key; keep mapping type payment and everything else unchanged.

## Checks
1. `php -l src/SyncEngine.php` exit 0.
2. `grep -n "acceptance:" src/SyncEngine.php` and grep for aggregate keys in acceptance path; quote lines.
3. Diff vs pre-edit <=25 changed lines, only SyncEngine.php; report counts.

## Prohibitions
No tests created/modified/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Acceptance still sends aggregates, signature key shared with payments, >25 lines, or missing outputs.

## Roadmap
- [ ] Separate acceptance aggregates and signature key
- [ ] Verify php -l, grep and diff count
