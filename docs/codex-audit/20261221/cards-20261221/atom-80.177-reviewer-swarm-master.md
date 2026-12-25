# Atom 80.177: offline reviewer for swarm-master PR

## Goal
Offline reviewer: review swarm-master PR snapshot from artifacts 09-integrator-atom-80.176 and 07-builder-atom-80.166..169. Check design conformance with 80.159 chosen variant B+C (single process, manifest, window 5..10, states, rc=29 quota stop, STOP file, deps, one writer per project, RUNNER receipt, one summary line + cycle JSON). File may be read at /tmp/opencode/tools-swarm/bin/swarm-master read-only.

## Allowed files
Read-only: audit artifacts 09-integrator-atom-80.176*.md, 07-builder-atom-80.166..169*.md, /tmp/opencode/tools-swarm/bin/swarm-master. Print report; do NOT edit files, no network/GitHub, no tests, no secrets.

## Contract
1) Quote PR number/head/base/mode, checks state, line count.
2) Verify key behaviors by reading code: CLI run/status/stop; window default 5 cap 10; dependency skip; writer exclusion per project; rc=3 lock retry; rc=29 quota stops launches and exit 29; timeout kill pg; RUNNER out= artifact expect regex; summary line and cycle JSON; exit codes; atomic state save.
3) Flag blocking defects (syntax, wrong exit codes, missing quota/stop). Residual risks allowed.
4) Final line exactly: REVIEW: sha=<head> verdict=PASS rc=0 OR ...verdict=FAIL rc=1 with decisive reason.

## Checks
Quoted evidence; exact REVIEW line.

## Prohibitions
No edits, no network, no tests, no secrets.

## Fail condition
Malformed REVIEW, wrong sha, or PASS with blocking defect.

## Roadmap
- [ ] Verify code against contract and quote anchors
- [ ] Emit REVIEW line
