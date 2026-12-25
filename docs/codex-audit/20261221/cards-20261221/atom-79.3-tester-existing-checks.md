# Atom 79.3: run existing checks on isolated clone after atoms 79.1-79.2
id: 79.3

## Goal
Run only existing project checks on /tmp/opencode/kint-b24-lego after atoms 79.1-79.2 and report verbatim results; no test files created or changed.

## Allowed files
Read-only repository; temporary files under /tmp/opencode only. No repo edits.

## Contract
From /tmp/opencode/kint-b24-lego run: `php -l src/SearchText.php src/SyncEngine.php`; `git diff --check`; `php tests/test_sync.php` (expected exit 0, record passed and failed counts); `git status --porcelain`; if phpstan config and binary exist (`phpstan.neon` or `phpstan.neon.dist`, `vendor/bin/phpstan`) run `php vendor/bin/phpstan analyse --no-progress` and report exit code. Do not run bin/check.sh --policy yet (needs committed branch). No DB, PM2, Bitrix24 or network.

## Checks
1. `php tests/test_sync.php` exits 0 with failed count 0 (record passed count verbatim).
2. `php -l` on both files reports no syntax errors; `git diff --check` exits 0.
3. `git status --porcelain` lists only src/SearchText.php and src/SyncEngine.php.

## Prohibitions
No repository edits, no custom tests, no DB/PM2/Bitrix24, no manual sync, no secrets, no unsupported tools.

## Fail condition
Any existing check fails, any extra changed file, or missing verbatim output.

## Roadmap
- [ ] Run php tests/test_sync.php and record pass/fail counts
- [ ] Run php -l, git diff --check, git status and PHPStan if present
