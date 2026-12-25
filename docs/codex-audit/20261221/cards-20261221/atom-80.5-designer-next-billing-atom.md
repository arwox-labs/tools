# Atom 80.5: next bounded billing atom after 80.2
id: 80.5

## Goal
Read-only design for the next Stage 4 billing atom after 80.2 (invoiceFields delegates totals to paymentFields, merged in main 315a6e23): name the single next <=80-line change that moves toward payments owning writes of the 3 shared totals, preserving behavior and existing checks.

## Allowed files
Read-only `/tmp/opencode/kint-b24-lego/src/SyncEngine.php`, `src/FieldMapper.php`, `src/Store.php`, `tests/test_sync.php`, `docs/plans/20261214-syncengine-split.md`. No edits, no DB/PM2/Bitrix24, no secrets.

## Contract
Recheck current billing paths by function names and line numbers after 80.2 (`invoiceFields` now delegates to `paymentFields`). Identify the smallest next implementation atom that reduces duplicate ownership or route collisions toward the plan's rule: payments module solely computes/writes INVOICED_TOTAL, PAID_TOTAL, BALANCE; invoices pass confirmed data. State exact file/function, allowed diff <=80 lines, before/after behavior on multiple invoices, zero/missing payment, partial batch failure and repeat, signature/mapping keys, and rollback. Do not propose new tests or custom checks; cite only existing check command and existing test expectations. If the next safe step needs a new module file, name the exact class/interface and call sites. State explicitly if no <=80-line code atom is safe before isolating worker/process or before another prerequisite.

## Checks
1. Artifact gives one concrete next atom with file/function and <=80-line diff estimate.
2. Behavior preservation and confirmation evidence are stated with `path:line` citations.
3. No code edits claimed or attempted; existing check command identified.

## Prohibitions
No code/config edits, no custom tests, no DB/PM2/Bitrix24, no network, no secrets.

## Fail condition
Vague plan without file/function, guessed line citations, or an atom exceeding limits.

## Roadmap
- [ ] Verify post-80.2 billing call paths and confirmation points
- [ ] Return one bounded next atom with rollback and existing check
