# Atom 80.346: emergency snapshot push before server shutdown

## Goal
Integrator: in /root/workspaces/projects/clients/sanatory-avto/kint-b24 save all local-only work to GitHub NOW: commit modified docs/plans/20261214-syncengine-split.md, force-add the untracked .agent-work/20261221-owner-safety cards, and ALSO copy the audit artifacts /root/workspaces/tools/docs/codex-audit/20261221/atom-*.md and 04/07/09/10-* files for atoms 80.284..80.345 into .agent-work/20261221-owner-safety/audit-20261221/ (cp only, no secrets). Then push the current branch HEAD to origin as branch snapshot/20261221-shutdown-backup with `git push -u origin HEAD:snapshot/20261221-shutdown-backup`. Use normal hooks (no --no-verify). Quote `git log --oneline -2` and push output.

## Allowed files
Local repo working tree docs/plans/20261214-syncengine-split.md and .agent-work/20261221-owner-safety/** only; remote branch snapshot/20261221-shutdown-backup. No main writes, no other branches, no secrets, no tests.

## Contract
1) Commit docs plan change with normal hooks.
2) Copy specified audit artifacts into .agent-work/20261221-owner-safety/audit-20261221/, force-add, commit.
3) Push HEAD to origin snapshot/20261221-shutdown-backup; quote remote ref SHA.
4) PASS/FAIL.

## Checks
Remote branch SHA equals local HEAD; PASS/FAIL.

## Prohibitions
No --no-verify, no force, no main, no secrets, no tests/services.

## Fail condition
Push failed or commits missing.

## Roadmap
- [ ] Commit plan and audit artifacts
- [ ] Push snapshot branch and quote SHA
