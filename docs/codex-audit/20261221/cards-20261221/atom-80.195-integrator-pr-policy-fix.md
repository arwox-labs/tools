# Atom 80.195: open policy PR for git-grep gate fix

## Goal
Integrator: publish /tmp/opencode/kint-policy/bin/check.sh (1-line fix, atom 80.194) on branch codex/80-policy-git-grep from main 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67 in arwoxbx24/kint-b24, open PR, wait CI, capture tied check-runs. No merge.

## Allowed files
GitHub arwoxbx24/kint-b24 branch codex/80-policy-git-grep and PR to main; read /tmp/opencode/kint-policy/bin/check.sh and artifact 07-builder-atom-80.194*.md. No other branch/PR/main edit, no secrets, no tests.

## Contract
1) Verify origin/main == 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67; local diff 1 file 1/1; sha256.
2) Commit and push branch `git -C /tmp/opencode/kint-policy -c user.name=codex -c user.email=codex@arwox.local commit -am "fix(ci): make transfer allowlist check compatible with git 2.43 (80.194)" && git -C /tmp/opencode/kint-policy push -u origin codex/80-policy-git-grep`; if push fails use gh api contents PUT fallback.
3) `gh pr create --repo arwoxbx24/kint-b24 --base main --head codex/80-policy-git-grep --title "fix(ci): make transfer allowlist check compatible with git 2.43" --body <atom 80.194, 1 file 1/1, checks>`; no REVIEW line yet.
4) `gh pr checks <n> --watch --interval 10` pass; capture tied check-runs jq projection.
5) Print PR number, head, base, checks, check-runs, `gh pr diff <n>`.

## Checks
CI pass + tied check-runs; 1 file 1/1; diff printed; PASS/FAIL.

## Prohibitions
No merge/force/delete, no other files/tests/secrets.

## Fail condition
CI fail, wrong file, push failure without fallback, missing outputs.

## Roadmap
- [ ] Commit, push branch and open PR
- [ ] Wait CI and print tied snapshot
