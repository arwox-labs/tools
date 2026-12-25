# Anti-slop checks

Project verification against AI-generated text and code patterns. Grounded in the kint-b24 pilot and the 5-project rollout (2026-12-25).

## Ready sources (verified 2026-12-25, all MIT)

| Skill | Source | Revision | Role |
|---|---|---|---|
| `humanizer` | https://github.com/blader/humanizer | 772ddef | Edit prose; 35 patterns |
| `no-ai-slop` | https://github.com/petergyang/no-ai-slop | 000650b | Detect mode: name pattern, quote line, give fix |
| `antislop-ru` | https://github.com/makanaliev/antislop-ru | 3f6c952 | Russian wording, calques, bureaucratese |
| `antislop-copywriting` | https://github.com/miqdadbadjuber/anti-slop | 98bad56 | Copy and tone |
| `antislop-code` | https://github.com/miqdadbadjuber/anti-slop | 98bad56 | Code comments only |
| `ai-slop-cleaner` | local OMX | local | Code cleanup: duplicates, dead code, redundant wrappers |

Record each adopted skill's source URL, revision, license, and verification date in the passport `## Взято готовое` block and in the skill directory (`LICENSE`, `SOURCE.txt`). Keep the upstream files unchanged and byte-identical to the source copy.

## Context checks (documents, letters, answers, plans)

1. Language mapping: Russian text uses `no-ai-slop` and `antislop-ru`; English text uses `no-ai-slop` and `humanizer`. Apply the detect step to the final recipient version, not a draft: an owner-facing document, `AGENTS.md` edit, plan, architecture note, letter, Word file, Telegram notification template, or final answer.
2. Keep a receipt: file path, text SHA-256, language, skill and revision, count of findings, fixes, justified exceptions (quotes, field names, code).
3. Empty output, failed run, or edited text after detection leaves the release open.
4. Treat as findings: decorative em dashes (dashes required by Russian punctuation are allowed), empty openers and summaries, `важно отметить`, `это не X, это Y`, emoji markers, bureaucratese, unsourced hedging, empty headings and sections for form.

## Code checks

1. Before delivering code changes, review the changed files with `antislop-code` (comments) and `ai-slop-cleaner` (duplicates, dead code, redundant wrappers).
2. Use the project's own gates and commands recorded in `AGENTS.md` / manifests (for example PHP: `bin/check.sh`, PHPStan, PHPMD, Rector; Python: `python3 -m unittest`, `pytest`, `ruff` as present; Node: `node --check`, lint and test scripts; Go: `go vet`, `go test`). Do not invent a command that the manifest does not confirm.
3. Project-type detector: `Heyosseus/sloppy` (MIT, PHP 8.3+, 244 stars, v1.8.4, deterministic, no LLM; Codex hooks supported; `sloppy diff <base>` limits findings to new lines) stays a candidate for PHP projects. Verify it on the project before adopting as a required gate. For Node/Python/Go, search for a ready detector first and record its source, revision, and license; until then rely on the gates plus `ai-slop-cleaner` and `antislop-code`.
4. Treat as findings: comments that restate the code; dead branches; guards and abstractions for a future outside the task; wrappers without a new responsibility; copied logic between modules; stubs instead of implementation; tests that exist only to satisfy the check.
5. Review function count by behavior: each function must own behavior, an external contract, or reuse. Duplicate wrappers inside the atom limit are still slop.

## Installation by project-init

1. `project-init` may only offer the anti-slop package during FULL or `--upgrade` and report the gap. It never installs skills without explicit agreement, never edits, rewrites, moves, or removes an already installed skill (including global `ce-*`, `superpowers-*`, `speckit-*`, `project-init`, and any skill already in the project), and never places executable hooks.
2. Before proposing, check name collisions in `<project>/.agents/skills` and `.codex/skills`. Copy only absent directories. Keep internal duplicate files (`LICENSE`, `antislop.md`) as relative symlinks so the dedup guard does not reject the commit.
3. Gate every skill with `skill-add gate <directory>` (`PASS`, no findings) and `skills-lint <SKILL.md>`; a failed gate means no install, record the reason in the report.
4. When the owner agrees, create or update the local rule `docs/agent-rules/ANTI-SLOP.md` from this reference adapted to the project stack, and add to the project instruction file only a short link to that rule (never copy this procedure). Record installed skills and revisions in the passport `## Взято готовое` block and in `docs/agent-rules/ANTI-SLOP.md`.
5. After installation verify with `git status --porcelain` that only the agreed paths changed, and with `skills-lint` that every installed skill passes with 0 issues.
