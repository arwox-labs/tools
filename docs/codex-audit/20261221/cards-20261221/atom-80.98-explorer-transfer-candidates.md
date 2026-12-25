# Atom 80.98: explorer stage 8 transfer candidates under 800-line policy

## Goal
Read-only: for /tmp/opencode/kint-b24-lego/src/SyncEngine.php (current lines) identify the largest self-contained method groups with their state dependencies suitable for the approved transfer exception (SyncEngine.php + 1 destination, <=800 changed lines per file). Output candidate groups with method names, line ranges, shared fields used, existing destination class if any, and estimated net line removal.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/src/**. Write only own artifact in audit dir. No edits, no tests run, no GitHub/service/DB/network, no secrets.

## Contract
1) Quote `wc -l src/SyncEngine.php` and grep function index.
2) List at least 7 candidate groups summing >=4813 net removed lines if possible; otherwise show measured sum and gap.
3) For each: destination file (existing/new), methods/ranges, shared state fields, callers, risk, verification checks.
4) Mark unverified separation assumptions.

## Checks
Arithmetic sum; anchored ranges; destination classes exist or are new with name.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Missing anchors, arithmetic mismatch, or unverified claims as facts.

## Roadmap
- [ ] Index methods and measure file
- [ ] Produce candidate transfer groups with line sums
