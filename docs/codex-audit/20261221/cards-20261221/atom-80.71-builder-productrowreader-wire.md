# Atom 80.71: wire ProductRowReader under existing telemetry

## Goal
Implement card 1 of analyst artifact /root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.67-analyst-stage7-queue.md in /tmp/opencode/kint-b24-lego/src/SyncEngine.php: in syncDealProductRows() replace only the direct `$this->b24->call(...)` product rows GET inside the existing readWithTelemetry() callback with ProductRowReader usage, keeping telemetry reason deal_state, method crm.deal.productrows.get, kind deal, deal id and all existing error/manual-row/SET/written logic.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SyncEngine.php (read /tmp/opencode/kint-b24-lego/src/ProductRowReader.php; update only if its read() lacks required check — report if so).

## Contract
1) Read ProductRowReader.php constructor/read(int $dealId): array; reuse an existing instance if SyncEngine has one or construct with the same b24 dependency signature present in the class (verify from code, do not guess).
2) Keep readWithTelemetry wrapper exactly around the reader call.
3) Remove direct b24->call GET of crm.deal.productrows.get from syncDealProductRows; no duplicate format check left in SyncEngine (single check inside ProductRowReader).
4) No other behavior change.

## Checks
1. `php -l src/ProductRowReader.php` and `php -l src/SyncEngine.php` exit 0.
2. `grep -n "productrows.get" src/SyncEngine.php src/ProductRowReader.php` shows SyncEngine has no direct call left (if any match remains, report why allowed).
3. Diff vs pre-edit is <=25 changed lines and only SyncEngine.php (and ProductRowReader.php only if needed); report counts.

## Prohibitions
No test edits/creation/run, no other files, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Telemetry moved/removed, direct GET remains, >25 lines, or missing outputs.

## Roadmap
- [ ] Replace direct productrows GET with ProductRowReader under telemetry
- [ ] Verify php -l, grep and diff count
