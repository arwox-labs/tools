# Anti-slop checks

Local project verification against AI-generated text and code patterns. Grounded in project `kint-b24` pilot (2026-12-25).

## Ready sources (verified 2026-12-25, all MIT)

| Skill | Source | Revision | Role |
|---|---|---|---|
| `humanizer` | https://github.com/blader/humanizer | 772ddef | Edit prose; 35 patterns |
| `no-ai-slop` | https://github.com/petergyang/no-ai-slop | 000650b | Detect mode: name pattern, quote line, give fix |
| `antislop-ru` | https://github.com/makanaliev/antislop-ru | 3f6c952 | Russian wording, calques, bureaucratese |
| `antislop-copywriting` | https://github.com/miqdadbadjuber/anti-slop | 98bad56 | Copy and tone |
| `antislop-code` | https://github.com/miqdadbadjuber/anti-slop | 98bad56 | Code comments only |

Record each adopted skill's source URL, revision, license, and verification date in the passport `## Взято готовое` block and in the skill directory (`LICENSE`, `SOURCE.txt`).

## Documents and letters

1. Run detect before Word assembly and before sending external mail. Use `no-ai-slop` and `antislop-ru` for Russian text.
2. Check the final recipient version: the assembled Word file or the final letter draft, not an earlier Markdown.
3. Keep a receipt: file path, text SHA-256, language, skill and revision, count of findings, fixes, justified exceptions (quotes, field names, code).
4. Empty output, failed run, or edited text after detection leaves the release open.
5. Treat as findings: decorative em dashes (dashes required by Russian punctuation are allowed), empty openers and summaries, `важно отметить`, `это не X, это Y`, emoji markers, bureaucratese.

## Code

1. PHP detector candidate: `Heyosseus/sloppy` (MIT, PHP 8.3+, 244 stars, v1.8.4, deterministic, no LLM; Codex hooks supported; `sloppy diff <base>` limits findings to new lines). Verify on the project before adopting as a required gate.
2. Until then use existing gates (`bin/check.sh`, PHPStan, PHPMD, Rector, atom limits) plus the `ai-slop-cleaner` and `antislop-code` skills.
3. Review function count by behavior: each function must own behavior, an external contract, or reuse. Duplicate wrappers inside the atom limit are still slop.
