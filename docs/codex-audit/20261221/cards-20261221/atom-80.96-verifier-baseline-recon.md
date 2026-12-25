# Atom 80.96: verifier pre-acceptance baseline recon

## Goal
Read-only recon for final acceptance: record current verified baseline data in /tmp/opencode/kint-b24-lego: SyncEngine.php line count, Closure::bind occurrences in src/ and bin/, baseline file SyncEngine entries count, duplicate-detection tool availability. Do not claim final PASS.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/** and audit dir artifacts. Write only own artifact in audit dir. No edits, no tests run, no GitHub/service/DB/network, no secrets.

## Contract
1) Quote `wc -l src/SyncEngine.php`.
2) Quote `grep -rn Closure::bind src bin` counts/locations.
3) Quote `wc -l` of baseline entries for SyncEngine and name the gate command from bin/check.sh.
4) List the exact checks still required before final verifier passport (from plan lines 108-120).

## Checks
Verbatim outputs; list of remaining checks.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Missing outputs or final PASS claim.

## Roadmap
- [ ] Collect baseline measurements verbatim
- [ ] List remaining acceptance checks
