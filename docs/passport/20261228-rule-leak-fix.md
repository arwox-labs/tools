# Passport: rule-leak closure + writer Files boundary (28.12.2026)

## Delegated team chain (100% via Codex roles, architect-gated)
- Analyst 139.2a (read-only): confirmed memory default 704 MiB (codex-role:844), junior timeout 240 (:241), prompt cap 6000 (:495-496); direct architect-gate check (codex-role:278-288) blocks unapproved writers independently of config/mandatory-gates; codex-swarm:323 defers mem_low vs :339-341 daily_budget_exceeded stop; Rule 36 at research.md:60 and global AGENTS.md grep count 1.
- Designer 139.0v3: CARD 139.1 APPROVED -> Builder 139.1 removed project_doc_max_bytes=4096, narrowed writer sandbox_roots to card w-target parent dirs + $out (effective_workdir=$out), added detection-only files_guard (never restores/overwrites/deletes files).
- Designer 139.0t2: CARD 139.3 APPROVED -> Tester 139.3 harness blocked at fixture commit by global utf8-guard (missing BOM), cases not run; scratch cleaned.
- Designer 139.0f: CARD 139.4 APPROVED -> Builder 139.4 independently re-ran full codex-role stub harness: Case A rc=0; Case B rc=1 with files_outside_card and BOTH markers preserved on disk; bash -n rc=0; project_doc_max_bytes=0. Defect did NOT reproduce -> no patch needed, temporary diagnostics removed. (Lead's earlier local harness had given a false rc=0; the product guard is correct.)

## Lead read-only acceptance (0 model tokens)
- bash -n codex-role = 0; grep project_doc_max_bytes = 0; grep files_outside_card = 2; grep tool_output_token_limit=2000 = 1; grep files_boundary_unavailable = 2; no debug leftovers.
- Zero-model-token context probe (fake model rejected locally): full global AGENTS tail AND project AGENTS heading present (probe_ok=1); live new launches no longer carry the 4096 flag.
- Foreign change left untouched: config/mandatory-gates lost architect-gate line at 22:48 from a parallel session; direct architect-gate at codex-role:282 still blocks unapproved writers.

## Builder 139.4 evidence (independent)
Заблокировано: заявленный дефект не воспроизведён; исправляющий патч не внесён. Временная диагностика удалена.

Проверено на SHA256 `e5d9d859a83c8cf2408975b0bb87013971bdc82688583f203bd78b04effe5377`:

- Case A: rc=0.
- Case B: rc=1, `files_outside_card`; оба маркера сохранены.
- `bash -n`: rc=0; `project_doc_max_bytes`: 0.
- Scratch очищен, ветка не изменилась.

Для установления причины нужен исходный падающий harness ведущего.

VERDICT: FAIL


## Delivery evidence (delegated integrator 139.5; re-verification 139.10)

- Fix commit 930c52f5db7b073818d4f03b66a0aa80b022d0c0 was pushed to origin topic branch codex/wip-snapshot-20261225 by delegated integrator 139.5; `git ls-remote origin codex/wip-snapshot-20261225` returned the same SHA as local `git rev-parse HEAD`; receipt `/root/workspaces/tools/.agent-work/delivery-139.5.md`.
- Integrator 139.5 returned VERDICT: FAIL only because its sandbox mounted tools/.git read-only, so the local tracking-ref could not update; the remote update itself succeeded.
- Owner delegation-mode decision recorded at `/root/workspaces/tools/docs/decisions/00145-owner-delegation-mode.md`.
- Delegated integrator 139.10 will verify and push the documentation commit after the session manager's canonical git commit and will quote the actual final SHA and ls-remote/HEAD equality in its report.

PASSPORT: PASS: 4096 rule-truncation removed and full rules delivery verified; writer sandbox narrowed to card Files; detection-only Files guard independently verified (Case A rc=0, Case B rc=1 files_outside_card, no file overwrite)
