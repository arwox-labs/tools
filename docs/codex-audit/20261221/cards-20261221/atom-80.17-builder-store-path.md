# Atom 80.17: expose canonical Store database path
id: 80.17

## Goal
In /tmp/opencode/kint-b24-lego/src/Store.php add a readonly canonical path property set from the SQLite path in the constructor, without changing any existing database behavior.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/Store.php.

## Contract
Add `public readonly string $path;` property. After PDO creation set it before any early return: for exact `:memory:` store `':memory:'`; otherwise `realpath($dbPath) ?: $dbPath`. Do not change constructor validation, options, SQL schema, methods or return behavior. No other files.

## Checks
1. `php -l src/Store.php` exits 0 with no syntax errors.
2. `grep -n "readonly string \$path\|realpath(\$dbPath)\|:memory:" src/Store.php` shows property and assignment.
3. `git -C /tmp/opencode/kint-b24-lego diff --stat -- src/Store.php` shows only this file and <=80 changed lines.

## Prohibitions
No other files, no SQL/behavior change, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Property unset on readOnly path, non-file path changed, extra file, or missing verbatim output.

## Roadmap
- [ ] Add readonly canonical path property and assignment
- [ ] Run php -l, grep and diff --stat evidence
