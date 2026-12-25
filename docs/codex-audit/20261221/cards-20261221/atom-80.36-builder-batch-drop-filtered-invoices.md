# Atom 80.36: exclude filtered invoice commands from batch
id: 80.36

## Goal
In /tmp/opencode/kint-b24-lego/bin/sync.php make SyncTickClient::batch() drop any `invoices-*` alias whose params were changed by filterPortalFields, so a true on a trimmed field set never confirms original invoice amounts.

## Allowed files
Only /tmp/opencode/kint-b24-lego/bin/sync.php.

## Contract
In `batch(array $commands)` inside the `foreach ($commands as $alias => $command)` block (lines ~175-182), after `$params = $this->filterPortalFields(...)`:
- keep existing `if ($params === null) { unset($commands[$alias]); }`.
- in the `elseif (isset($command['params']))` branch, before assigning `$commands[$alias]['params'] = $params;`, add: if `$params !== $command['params'] && str_starts_with((string)$alias, 'invoices-')`, then `unset($commands[$alias]); continue;` — filtered/changed invoice command excluded entirely.
- leave unchanged commands and non-invoice commands exactly as before; keep `$commands === []` guard and OverflowException handling unchanged.
Reuse existing filterPortalFields; no new helpers.

## Checks
1. `php -l bin/sync.php` exits 0.
2. `grep -n "invoices-\|filterPortalFields" bin/sync.php` shows the exclusion before assignment.
3. Diff evidence: `git -C /tmp/opencode/kint-b24-lego diff --stat -- bin/sync.php` plus method-local change count; atom changes <=20 lines.

## Prohibitions
No other files, no new helpers, no behavior change for non-invoice or unchanged commands, no tests created/modified/run, no commits/pushes, no DB/PM2/Bitrix24, no secrets.

## Fail condition
Filtered invoice command still sent, unchanged invoices dropped, other alias behavior altered, diff >20 lines, or missing verbatim output.

## Roadmap
- [ ] Exclude changed invoices-* commands inside batch filtering
- [ ] Run php -l, grep and diff evidence
