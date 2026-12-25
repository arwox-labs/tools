# Atom 79.4: run existing test_sync.php in clone with stub offline .env fixture
id: 79.4

## Goal
Run the existing tests/test_sync.php in the isolated clone using a temporary stub .env fixture (no real secrets), record the summary, then remove the stub.

## Allowed files
Temporary /tmp/opencode/kint-b24-lego/.env stub only (must be deleted before finishing). No other repo edits.

## Contract
Create /tmp/opencode/kint-b24-lego/.env with only stub values:
KINT_BASE_URL=https://kint.invalid
KINT_USER=test
KINT_PASS=test
DB_PATH=:memory:
B24_WEBHOOK_DEMO=https://demo.invalid
B24_WEBHOOK_PROD=https://prod.invalid
B24_WEBHOOK_ACTIVE=demo
SYNC_FROM_DATE=2024-01-01
Then run from /tmp/opencode/kint-b24-lego: `php tests/test_sync.php`; capture exit code, full pass/fail counts and every [FAIL] line. Delete the stub .env afterwards. Also run `php -l src/SearchText.php src/SyncEngine.php` and `git status --porcelain`. No network, DB, PM2 or Bitrix24.

## Checks
1. Exit code and final passed/failed counts of tests/test_sync.php recorded verbatim; every [FAIL] line listed.
2. Stub .env absent at end (`test ! -e .env`) and git status lists only src/SearchText.php and src/SyncEngine.php.
3. php -l clean on both files.

## Prohibitions
No real secrets in .env, no tracked .env, no test edits, no DB/PM2/Bitrix24, no manual sync.

## Fail condition
Any repo file besides stub .env altered, stub left behind, or missing verbatim counts/failures.

## Roadmap
- [ ] Write stub .env and run php tests/test_sync.php
- [ ] Record counts and failures, remove stub, confirm git status
