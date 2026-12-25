# Atom 80.111: analyst verify main policy parse and plan lines

## Goal
Read-only: run `bash -n /tmp/opencode/kint-b24-lego/bin/check.sh`; quote lines 80-120 of check.sh; report whether the 80.102 hardening is present (regular blob checks, allowlist mixing prohibition). State PASS/FAIL.

## Allowed files
Read-only bin/check.sh. Write only own artifact in audit dir. No edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
Quote bash -n output and lines; verdict.

## Checks
bash -n output, quoted lines, verdict.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Missing quotes.

## Roadmap
- [ ] Run bash -n and quote lines 80-120
- [ ] Report presence/absence verdict
