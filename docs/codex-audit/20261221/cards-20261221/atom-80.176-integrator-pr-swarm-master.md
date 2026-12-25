# Atom 80.176: publish swarm-master to arwox-labs/tools PR

## Goal
Integrator (run with `--project /tmp/opencode/kint-b24-lego --writable /tmp/opencode` so /tmp/opencode/tools-swarm/.git is writable): commit new file bin/swarm-master (320 lines, executable, built by 80.166-80.169 PASS) in /tmp/opencode/tools-swarm on branch codex/swarm-master, push to GitHub arwox-labs/tools, open PR to main (base 80ec4ad5c3f8bc5a6992b37b578ebf59b4a28be0), report checks. No merge.

## Allowed files
Only /tmp/opencode/tools-swarm; GitHub arwox-labs/tools branch codex/swarm-master and PR to main. Read artifacts 07-builder-atom-80.166..169*.md. No other branches/files, no tests, no secrets, no DB/services.

## Contract
1) In /tmp/opencode/tools-swarm: verify `git status --porcelain` is exactly `?? bin/swarm-master`; `python3 -m py_compile bin/swarm-master` exit 0; `wc -l` and `ls -l` (mode).
2) `git add bin/swarm-master && git -c user.name=codex -c user.email=codex@arwox.local commit -m "feat(tools): add swarm-master long-lived orchestrator"`.
3) `git push -u origin codex/swarm-master`. If push refused, fallback: gh api git data (blob base64, tree with mode 100755, commit parent 80ec4ad, ref) and report which route was used.
4) `gh pr create --repo arwox-labs/tools --base main --head codex/swarm-master --title "feat(tools): add swarm-master long-lived orchestrator" --body <atoms 80.166-80.169, checks, python3 --help run/status/stop>`; no REVIEW line yet.
5) Print PR number, head SHA, compare main...head file list/numstat; run `gh pr checks <n> --repo arwox-labs/tools` (if no checks configured, say so verbatim); capture check-runs for exact head if present.
6) Quote `git rev-parse HEAD`, mode 100755 in `git ls-tree HEAD bin/swarm-master`.

## Checks
PR number/head/base, file mode/line count, compare 1 file, checks state verbatim; PASS/FAIL.

## Prohibitions
No merge, no force, no other files, no tests, no secrets.

## Fail condition
Push/PR failure without fallback, wrong base, extra files, missing outputs.

## Roadmap
- [ ] Commit and push bin/swarm-master on codex/swarm-master
- [ ] Open PR and print snapshot
