# Atom 79.1: pure search-text normalization module SearchText::normalize
id: 79.1

## Goal
Create src/SearchText.php with one pure static function normalize reproducing the current search-doc text transformation exactly; no call-site changes in this atom.

## Allowed files
Only /tmp/opencode/kint-b24-lego/src/SearchText.php (isolated clone). No other files.

## Contract
Class KintB24\SearchText (autoload maps KintB24\SearchText to src/SearchText.php), declare(strict_types=1). Public static function normalize(string $number, string $docDate, string $status, string $guest, string $phone, string $contract, string $invoice): string. Behavior equal to current src/SyncEngine.php:976-980: parts joined by one space in that order; mb_strtolower(...,'UTF-8'); replace 'ё' with 'е' and 'й' with 'и'; preg_replace('/[^\p{L}\p{N}]+/u', ' ', ...) with null to ''; trim(preg_replace('/\s+/u', ' ', ...) with null to ''). Empty input, separators only and regex failure return ''. English PHPDoc states contract and invariant. No call-site edits.

## Checks
1. `php -l /tmp/opencode/kint-b24-lego/src/SearchText.php` passes.
2. File has one function in one file, strict_types, namespace KintB24.
3. `git -C /tmp/opencode/kint-b24-lego status --porcelain` lists only src/SearchText.php (untracked).

## Prohibitions
No edits to SyncEngine or tests, no commits, no pushes, no DB/PM2/Bitrix24, no custom tests, no secrets.

## Fail condition
Syntax error, extra changed file, different transformation semantics, or missing verbatim check output.

## Roadmap
- [ ] Read lines 976-980 and write SearchText::normalize
- [ ] Run php -l and git status evidence
