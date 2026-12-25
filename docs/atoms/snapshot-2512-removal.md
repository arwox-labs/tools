# snapshot-2512-removal

Goal: Preserve pending tools work on snapshot branch with approved large removal.

Allowed files:
- /root/workspaces/tools/bin/atom-preflight

Contract: Snapshot commit preserves prior state in Git history; bin/atom-preflight rewrite removes 86 lines intentionally from pending work. No data loss because HEAD keeps previous version.

Checks:
1. Card committed before snapshot commit.
2. Snapshot commit succeeds with ATOM_CARD.

Forbidden: bypass, force push, secrets.

Failure: commit blocked.

## Roadmap
- [ ] Commit removal approval card
- [ ] Commit snapshot with ATOM_CARD

REMOVES: bin/atom-preflight 86
