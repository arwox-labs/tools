# Skill embedding audit

Scope: read-only audit of installed skill roots and `/root/.config/opencode/AGENTS.md`. The only written artifact is this report. Skill installation, configuration changes, project edits, Git operations, and internet research were excluded.

## R1 — Roots and counts

`SKILL.md` counts below follow symlinked entries and count files, not unique names. “Other” means outside the 4 requested families. The project `.claude/skills` root is absent, not unreadable; it contributes 0. An extra project `.agents/skills` root was found and is shown separately.

| Root | Total | Spec Kit | `ce-*` | Superpowers | Contour-defined | Other |
|---|---:|---:|---:|---:|---:|---:|
| `/root/.agents/skills` | 92 | 10 | 36 | 0 | 20 | 26 |
| `/root/.config/opencode/skills` | 37 | 0 | 0 | 0 | 0 | 37 |
| `/root/.claude/skills` | 26 | 10 | 0 | 0 | 2 | 14 |
| `/root/.codex/skills` | 11 | 0 | 0 | 0 | 1 | 10 |
| `/root/workspaces/tools/.claude/skills` | 0 | 0 | 0 | 0 | 0 | 0 |
| `/root/workspaces/tools/.agents/skills` (extra) | 2 | 0 | 0 | 0 | 1 | 1 |
| CE plugin cache, `3.40.0/skills` | 39 | 0 | 36 | 0 | 0 | 3 |
| CE plugin cache, `3.40.0/.agents/skills` | 1 | 0 | 1 | 0 | 0 | 0 |
| Superpowers plugin cache, `7.1.0/skills` | 15 | 0 | 0 | 15 | 0 | 0 |
| Spec Kit Pro plugin cache, `2.46.0/skills` | 13 | 10 | 0 | 0 | 0 | 3 |
| Caveman plugin cache, `5.1.0/skills` | 22 | 0 | 0 | 0 | 13 | 9 |
| Ponytail plugin cache, `5.4.0/skills` | 7 | 0 | 0 | 0 | 5 | 2 |

Across these roots, the family totals are **10 unique Spec Kit skill names / 30 paths**, **15 / 15 Superpowers**, **37 / 73 `ce-*`**, and **21 / 42 contour-defined**. These families account for 83 unique names and 160 installed paths. CE cache’s 3 non-`ce-*` entries (`afg`, `lfg`, `wtf`) are counted as Other. Spec Kit Pro’s 3 non-`speckit*` entries are also Other.

Contour-defined is a reproducible local subset, not an ownership claim inferred from every skill’s author field: `caveman` plus its 12 `caveman-*` skills, `ponytail` plus its 4 `ponytail-*` skills, `csb`, `beads`, and `project-init`. This yields 21 names and 24 paths across the listed roots.

Count command used (run once per listed root):

```sh
find -L "$root" -type f -name SKILL.md -printf '%h\n' | awk -F/ '{ n=$NF; total++; if (n ~ /^speckit/) spec++; if (n ~ /^ce-/) ce++; if (n ~ /^(brainstorming|diagnosing-superpowers|dispatching-parallel-agents|executing-plans|finishing-a-development-branch|receiving-code-review|requesting-code-review|subagent-driven-development|systematic-debugging|test-driven-development|using-git-worktrees|using-superpowers|verification-before-completion|writing-plans|writing-skills)$/) superpowers++; if (n ~ /^(caveman|caveman-commit|caveman-compress|caveman-discover|caveman-evidence-review|caveman-explore|caveman-help|caveman-learn|caveman-manage|caveman-optimize|caveman-review|caveman-setup|caveman-stats|ponytail|ponytail-audit|ponytail-debt|ponytail-help|ponytail-review|csb|beads|project-init)$/) contour++ } END { printf "total=%d spec=%d ce=%d superpowers=%d contour=%d other=%d\n", total,spec,ce,superpowers,contour,total-spec-ce-superpowers-contour }'
```

The checked paths were the 5 roots in the request, the extra project `.agents` root, and the 6 relevant plugin-cache roots above. The Codex `.system` skills are nested, so the count was recursive.

## R2 — Representative skills and invocation cost

Cost is the full `SKILL.md` word count, a repeatable prompt-size proxy. Python `tiktoken` was unavailable in the shell; token counts and runtime billing are **unmeasured**. Referenced documents, selected subskills, tool output, and agent calls add variable context and execution cost.

| Family and 3 representatives | Task stage and required tools | Host assumptions and cost |
|---|---|---|
| **Spec Kit**: [`speckit-specify`](</root/.agents/skills/speckit-specify/SKILL.md:19>) 2,472 words; [`speckit-plan`](</root/.agents/skills/speckit-plan/SKILL.md:55>) 1,083; [`speckit-implement`](</root/.agents/skills/speckit-implement/SKILL.md:55>) 1,691. | Specify = intake/spec; plan = design, research, data model, contracts; implement = execution and test checkpoints. Requires project `.specify` scripts/templates and may invoke extension hooks, shell commands, skill commands, tests, and Git branch setup. Implementation can ask the owner about unchecked requirements. | Assumes the target project has the Spec Kit scaffold and a hook/skill command executor. Those are not guaranteed by the global harness. Any invocation loads 1 skill plus referenced files; representative range 1,083–2,472 words, all 3 = 5,246. |
| **Superpowers**: [`using-superpowers`](</root/.codex/plugins/cache/openai-curated-remote/superpowers/7.1.0/skills/using-superpowers/SKILL.md:18>) 492 words; [`test-driven-development`](</root/.codex/plugins/cache/openai-curated-remote/superpowers/7.1.0/skills/test-driven-development/SKILL.md:16>) 1,475; [`finishing-a-development-branch`](</root/.codex/plugins/cache/openai-curated-remote/superpowers/7.1.0/skills/finishing-a-development-branch/SKILL.md:14>) 1,854. | `using-superpowers` adds skill selection before every action; TDD adds red/green/refactor before implementation; finishing verifies tests, inspects branch state, asks for integration choice, then may push or clean a worktree. Requires skill invocation, tests, Git, and sometimes user interaction. Parallel-agent skills in the family require subagents. | A Codex-specific tool adapter exists. However, the family’s “ask your human partner” and its own branch/cleanup flow conflict with contour rules that put technical execution and Git delivery on the agent. Representative range 492–1,854 words, all 3 = 3,821. |
| **Compound Engineering (`ce-*`)**: [`ce-plan`](</root/.agents/skills/ce-plan/SKILL.md:7>) 1,172 words; [`ce-work`](</root/.agents/skills/ce-work/SKILL.md:7>) 1,147; [`ce-commit-push-pr`](</root/.agents/skills/ce-commit-push-pr/SKILL.md:7>) 1,201. | Plan/acceptance; implement and locally verify; commit, push, PR and CI handoff. The family also supplies distinct review (`ce-code-review`) and PR monitoring (`ce-babysit-pr`). Requires skill routing, shell/tests, Git/GitHub, and depending on review mode, subagents or cross-model review. | The CE plugin and its `lfg` orchestration are present. Its full GitHub routes assume a GitHub PR host and configured delivery tools; this audit did not probe `gh`, branch protection, or external review permissions. Representative range 1,147–1,201 words, all 3 = 3,520; `lfg` alone is 1,212 words before references and child skills. |
| **Contour-defined**: [`csb`](</root/.codex/skills/csb/SKILL.md:8>) 1,251 words; [`caveman`](</root/.agents/skills/caveman/SKILL.md:9>) 744; [`beads`](</root/.agents/skills/beads/SKILL.md:8>) 345. | CSB supplies scope/evidence gates; Caveman controls reply style; Beads supplies durable issue tracking. The family also includes `project-init` before project planning when initialization is missing, and Ponytail during implementation. Requires local shell, `bd`, and contour scripts/roles where invoked. | These skills target the current contour’s role names and paths. `bd prime` ran, but this audit did not behaviorally verify every referenced wrapper. Representative range 345–1,251 words, all 3 = 2,340. |

## R3 — Harness comparison

The active loop in [`/root/.config/opencode/AGENTS.md`](</root/.config/opencode/AGENTS.md:3>) is: `build` plan and acceptance → `analyst` spec/contracts/negative cases → `codex-atom` (OpenCode `worker` only after recorded failure) → `tester` → independent `verifier` → `prompt-engineer` for instruction work → GitHub delivery. Role isolation and reading/research constraints are at lines 4–5.

- **Duplicates:** Spec Kit specify/plan/tasks overlaps `build` and `analyst`; Spec Kit implement overlaps `codex-atom`; Superpowers TDD overlaps the implementation/test boundary; Superpowers branch finishing and CE commit/push/PR overlap GitHub delivery. CE `lfg` covers a full plan→work→review→ship loop, so nesting it inside the existing loop would duplicate control. Contour `csb` also carries a lifecycle contract; run it only as a subordinate method if CE owns orchestration.
- **No explicit role:** the written loop does not name a separate code-diff review between test execution and verifier rerun. `verifier` is specified as an independent re-run, not a review receipt. It also names GitHub delivery without a post-PR CI-decided checkpoint.
- **Conflicts:** Superpowers `using-superpowers` requires checking skills before every action, competing with CE routing. `finishing-a-development-branch` asks the owner to choose integration and runs its own Git/worktree cleanup. Spec Kit may execute project extension hooks and branch setup; its implementation asks the owner before continuing past unchecked checklists. CE review can dispatch reviewer agents and has a cross-model path; CE shipping uses its own PR lifecycle. Gate every such action through current role, scope, and external-transfer rules.
- **Network:** none of the 12 representative SKILL.md bodies was found to require internet for its core local workflow. CE GitHub/PR monitoring and Spec Kit research can require network-backed integrations in particular tasks. This is a document-scope finding, not a claim that every optional reference is offline.

## R4 — Exact trigger map

| Gap in written loop | Skill and trigger | Fit |
|---|---|---|
| Ambiguous product behavior has no named question-panel gate. | `ce-brainstorm` before `build` writes plan/acceptance, only when multiple materially different product readings remain. | Fills conditional intake; skip when request and evidence settle behavior. |
| No separate diff review receipt. | `ce-code-review` in report-only/agent mode after `tester` passes and before `verifier` reruns acceptance. | Fills review; bound reviewer dispatch to allowed agents and suppress cross-model transfer unless separately authorized. Preserve verifier as independent acceptance evidence. |
| No explicit post-PR CI-decided checkpoint. | `ce-babysit-pr` after PR creation and before merge/completion, when an open PR exists. | Fills delivery verification; requires GitHub reachability and a PR URL. Do not treat PR creation alone as CI acceptance. |
| Design artifact beyond build plan and analyst contracts. | Nothing clearly missing in the written loop. Use `ce-plan` as the build plan stage; use Spec Kit’s `speckit-plan` only when the project requires its data-model/contracts/quickstart artifact set. | Conditional project artifact, not a new global stage. |

Relevant source: [`ce-code-review`](</root/.agents/skills/ce-code-review/SKILL.md:7>) defines report-only review and reviewer dispatch; [`ce-babysit-pr`](</root/.agents/skills/ce-babysit-pr/SKILL.md:7>) follows PR review, CI, and branch-currency signals. [`ce-brainstorm`](</root/.agents/skills/ce-brainstorm/SKILL.md:2>) supplies the ambiguity gate.

## R5 — Verdicts and invocation cost

- **Spec Kit — ADAPT (2 edits).** At `build`/`analyst`, use specify/clarify/plan artifacts as inputs; do not invoke its implementer over `codex-atom`. Disable extension hooks and branch-changing hooks unless the project explicitly registers an approved executor. The native flow duplicates the harness otherwise. Cost proxy: 1,083–2,472 words per selected representative, plus project files/hooks.
- **Superpowers — SKIP as a family.** Its global “skill before every action” rule competes with the sole orchestrator, and branch finishing asks the owner to choose technical Git actions. Individual techniques may inform a role only if CE routes them and no second lifecycle is started. Cost proxy: 492–1,854 words per representative; 3 together = 3,821.
- **Compound Engineering — ADAPT (1 integration map).** Use CE as the single orchestrator; map its plan, work, review, and PR-monitor steps onto the named harness roles exactly once. Keep current Codex-first fallback, acceptance evidence, and Git authority as host gates. Do not nest a second full loop. Cost proxy: 1,147–1,201 words per selected representative; 3 together = 3,520, with references and child skills extra.
- **Contour-defined — ADAPT (1 boundary).** Keep the local Beads, project-init, communication, and implementation methods at their named role triggers; keep CSB subordinate to CE so its stage receipts do not start a parallel lifecycle. Cost proxy: 345–1,251 words per selected representative; 3 together = 2,340.

## R6 — Critic pass

1. **Token/context cost:** mandatory skill-first or full-lifecycle skills can load large files plus reference trees. Mitigation: invoke by exact task trigger; load only the active skill and required sections; measure actual runtime tokens before making token-cost claims.
2. **Context bloat and duplicate copies:** Spec Kit and CE occur in multiple roots; family counts by path overstate distinct skills. Mitigation: choose 1 canonical path/version per skill and keep manifest counts separate from unique-name counts.
3. **Instruction and authority conflict:** parallel subagents, owner question prompts, extension hooks, branch mutation, PR shipping, and cross-model transfer can violate role isolation or scope. Mitigation: retain CE as sole controller, put each skill behind its role trigger, run review in report-only mode, and gate network/Git/hook actions against current host rules.

## Evidence limits

The installed Context Guard capability did not appear in the accessible skill roots or tool catalog searched for this audit. Actual token billing, `gh` readiness, project-specific `.specify` setups, extension-hook behavior, and every contour wrapper remain unverified. No skills, configuration, or project files were changed.
