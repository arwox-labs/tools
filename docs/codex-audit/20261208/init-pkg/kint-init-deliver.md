# Atom kint-init-deliver: commit and PR the init pass

## Goal
Commit the project-init changes in /root/workspaces/projects/clients/sanatory-avto/kint-b24 on branch codex/init-apply-20261208, push, and open a PR to main.

## Roadmap
- [ ] stage AGENTS.md .agent docs/architecture.md docs/agent-rules docs/passport/init.md
- [ ] commit with the message given below
- [ ] push the branch
- [ ] open the PR and print its number
- [ ] print the head SHA and git status

## Contract
Commit message: chore(project-init): инициализация проекта — AGENTS-индекс, флаг, архитектура, паспорт (init-apply). PR title: chore(project-init): инициализация проекта (init-apply). PR body: project-init pass: AGENTS.md index (46 lines) + full contract in docs/agent-rules/kint/OPERATING-CONTRACT.md; .agent/init.json (contract 1, stack php); docs/architecture.md; docs/passport/init.md 11 sections. project-init-check -> READY. bash bin/check.sh -> GATE: PASS.

## Checks
1. `git status --porcelain` after commit -> empty
2. `git rev-parse HEAD` -> printed SHA
3. `gh pr list --head codex/init-apply-20261208 --json number,state` -> one PR

## Prohibitions
Do not merge, do not force push, do not edit file contents, do not touch other files.

## Fail condition
A hook blocks the commit, push fails, or the PR is not created.
