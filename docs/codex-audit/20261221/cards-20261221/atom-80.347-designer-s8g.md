# Atom 80.347: stage 8 grouped transfer diffs (minimum PR count)

## Goal
Designer (read-only): minimum number of PRs to move ~5337 lines out of src/SyncEngine.php into allowlisted destination files, each destination file <=800 lines total, using plan /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md and any earlier artifacts 04-designer-atom-80.347..346*.md in the same folder. If a grouped mapping does not exist yet in an earlier artifact, CREATE it now: assign all 13 transfers to destination files (each <=800 lines total file) and record group index -> methods. Then emit the exact complete unified diffs for group number 1 of that mapping (only one group per atom): BEGIN DIFF <path> / END DIFF <path> blocks for src/SyncEngine.php and the destination file. Read code via `git -C /tmp/opencode/kint-fresh show HEAD:src/SyncEngine.php` and HEAD destination files. Quote anchors with line numbers, per-file counts <=800, and state applicability. If all groups already emitted by earlier artifacts, reply SKIP_ALREADY_DONE with evidence and exit PASS.

## Allowed files
Read-only everything. Write only your report artifact. No edits, no tests, no network, no secrets.

## Contract
1) Quote mapping (group -> methods -> destination) or cite earlier artifact.
2) Full unified diffs for this group only.
3) Counts per file <=800; PASS only if complete and applicable.
4) PASS/FAIL.

## Checks
Mapping cited, diffs complete, counts; PASS/FAIL.

## Prohibitions
No code edits, no tests, no network, no secrets.

## Fail condition
Missing diff, >800 lines, vague plan.

## Roadmap
- [ ] Resolve or create grouped mapping
- [ ] Emit full diffs for this group with counts
