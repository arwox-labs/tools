# Atom 80.304: exact diffs for 4h, 4i, and 5a on main

## Goal
Designer (read-only on code): on /tmp/opencode/kint-fresh at clean main (9ed8298, verify HEAD), read /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.78-designer-master-decomposition.md lines 50-65, 04-designer-atom-80.206-designer-5ad-interface.md, 04-designer-atom-80.284-designer-5a-patch.md, 10-reviewer-atom-80.287-reviewer-5a.md and src/SyncEngine.php. Produce THREE sequential exact unified diffs for src/SyncEngine.php, each <=80 changed lines and applicable with git apply on current main in order:
- DIFF 4H: persist payment attempt identity/mapping/invoice version/alias/projection before send; numeric 0 preserved; unknown paid drops dependent paid/balance fields.
- DIFF 4I (applies on 4H): advance marker only from exact sent-version outcome; missing alias, partial response or Store failure leave operation open; on retry compare current CRM fields including A->B->A (reconciliation).
- DIFF 5A (applies on 4H+4I): payment enum delivery with retryable confirmation (rebuild of existing 5a PR #640) using base subscription, enum-only retry and confirmed state, now safe with 4h/4i.
Write each diff inside markers BEGIN DIFF 4H / END DIFF 4H, BEGIN DIFF 5A / END DIFF 5A etc. Quote anchors, line counts, applicability and any required Store or FieldMapper change (if >1 file or >80 lines say exactly what exceeds and FAIL).

## Allowed files
Read-only /tmp/opencode/kint-fresh/**, audit artifacts listed in /root/workspaces/tools/docs/codex-audit/20261221/. Write only your report artifact. No edits, tests, network, secrets.

## Contract
1) Quote anchors with real line numbers for each diff.
2) Complete applicable unified diff text per section; no pseudo-code.
3) Per-diff added/deleted counts <=80 and 1 file.
4) PASS only if all three diffs are complete, sequential and fit policy.

## Checks
Applicable diffs, anchors, arithmetic; PASS/FAIL.

## Prohibitions
No code edits, no tests, no network, no secrets.

## Fail condition
Missing/inapplicable diff, >80 lines, vague plan.

## Roadmap
- [ ] Quote anchors and design 4H, 4I, 5A diffs
- [ ] Output three applicable unified diffs with counts
