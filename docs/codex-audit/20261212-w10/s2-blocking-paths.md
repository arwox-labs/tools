# Roadmap source blocking paths

Scope: the 6 requested files under `/root/workspaces/tools`; source read on 2026-12-13. No code changes.
Counting unit: 1 distinct condition/site row; shared reader predicates and downstream propagation sites are both explicit, without expanding their cross-product.
`blocks-tools`: tool-hook rejection (including post-execution failure) or non-claim CLI nonzero; this does not assert an externally configured host caller.
`blocks-claim-only`: source rejection reachable only through explicit/detected/forced completion intent. `harmless`: local diagnostic return or exit 0.
Record schema/revision/readback mismatches are included; unrelated item/status, passport, process, formatting and executable-availability failures are excluded.
Coverage: full numbered reads of all 6 files; source Gitleaks checks returned 0 for each. Graph MCP unavailable; direct-source fallback used.
Verification: in-memory Node checks reproduced missing-source rejection for read/todowrite/edit and scope-mismatch rejection for read; openItems returned a diagnostic without throwing.
CLI checks: legacy missing record exited 1; --warn-only exited 0; --claim without fd 3 exited 2; --complete without provider/task exited 2; ordinary answer/report progress each exited 0.
Artifact checks: 55 inventory paths = 55 table rows = 55 classified/cited rows; all source line references exist; every explicit JS source_unavailable/scope_mismatch rejection is covered.
No external caller inventory or deployment verification is claimed. Fix column contains recommendations only.

| file:line | condition | class | fix |
| --- | --- | --- | --- |
| opencode-plugins/todo-gate/index.js:34 | Caller scope missing/blank, or reader unavailable; readRecord precedes all allowlists at :64, :114, :122. | blocks-tools | Make source failures diagnostic for tool hooks; retain claim enforcement. |
| opencode-plugins/todo-gate/index.js:39 | Reader throws (missing/unreadable journal); same pre-tool call chain. | blocks-tools | Catch as a diagnostic in tool hooks. |
| opencode-plugins/todo-gate/index.js:41 | Reader returns no record or a record without complete scope. | blocks-tools | Permit tools and roadmap creation while reporting missing source. |
| opencode-plugins/todo-gate/index.js:42 | Record provider/session/task differs from caller scope. | blocks-tools | Reject completion claim; report mismatch without denying tools. |
| opencode-plugins/todo-gate/index.js:48 | Invalid revision/items/retained_ids/targets/checks record shape (:43–47). | blocks-tools | Keep record validation in claim checks; diagnose in tool hooks. |
| opencode-plugins/todo-gate/index.js:50 | Record claim_revision differs from revision. | blocks-tools | Enforce freshness on claims only. |
| opencode-plugins/todo-gate/index.js:53 | Revision/empty-items inconsistency or retained ID missing from record.items. | blocks-tools | Diagnose source inconsistency; permit repair tools. |
| opencode-plugins/todo-gate/index.js:73 | Valid empty source record causes NEED_LIST before read/shell exemptions. | blocks-tools | Allow source creation and repair operations. |
| opencode-plugins/todo-gate/index.js:121 | todowrite callID missing; catch rethrows at :125. | blocks-tools | Report absent host binding without denying roadmap repair. |
| opencode-plugins/todo-gate/index.js:141 | Post-todowrite readRecord repeats source/scope failures; rethrow at :149. | blocks-tools | Record an unverified write diagnostically; do not throw from tool hook. |
| opencode-plugins/todo-gate/index.js:144 | Readback revision/items/output differs from expected write (:142–143). | blocks-tools | Withhold claim until confirmed; permit further tools. |
| opencode-plugins/todo-gate/index.js:99 | blockers catches source/scope errors; context hook appends diagnostics at :104–106. | harmless | Preserve diagnostic-only behavior. |
| opencode-plugins/todo-gate/index.js:185 | Completion text plus source blocker yields correction prompt (:172–184); :181 explicitly diagnostic. | harmless | Preserve diagnostics; host alone can withhold an answer. |
| opencode-plugins/todo-gate/detect.js:42 | Missing/non-array/empty items returns empty_list; gateTool consumes at index.js:66–70. | blocks-tools | Separate diagnostic validation from tool-denying enforcement. |
| opencode-plugins/todo-gate/detect.js:69 | Absent/mismatched record target/check gives invalid_evidence (:17–22); index.js:70 throws on todowrite. | blocks-tools | Keep source evidence checks for claims; allow roadmap repair. |
| opencode-plugins/todo-gate/detect.js:33 | Replacement record target absent/different; propagated at :77 and index.js:70. | blocks-tools | Diagnose source target mismatch without denying tools. |
| opencode-plugins/todo-gate/detect.js:38 | claim=true replacement evidence absent/mismatched returns replacement_open; current index.js:95–99 only formats it. | harmless | Preserve diagnostic return; no denial exists at this call site. |
| opencode-plugins/todo-gate/detect.js:54 | Previous/retained source ID absent from submitted items; dropped_item reaches index.js:70 on todowrite. | blocks-tools | Diagnose source/list inconsistency without denying repair tools. |
| opencode-plugins/todo-gate/detect.js:100 | No completed todowrite snapshot returns source_unavailable; no throw/exit; openItems not imported by index.js:2. | harmless | Preserve diagnostic return; avoid promoting it to a tool veto. |
| bin/todo-gate:16 | --claim argument parsing fails (including missing provider/session/task); caught at :179–181. | blocks-claim-only | Retain strict claim input validation. |
| bin/todo-gate:27 | --claim source JSON contains duplicate fields; caught at :179–181. | blocks-claim-only | Retain strict source parsing. |
| bin/todo-gate:33 | --claim source JSON contains an invalid constant; caught at :179–181. | blocks-claim-only | Retain strict source parsing. |
| bin/todo-gate:44 | --claim caller scope contains blank values; caught at :179–181. | blocks-claim-only | Retain scope validation. |
| bin/todo-gate:49 | --claim source record is not an object; caught at :179–181. | blocks-claim-only | Retain record validation. |
| bin/todo-gate:51 | --claim record scope missing/blank; caught at :179–181. | blocks-claim-only | Retain scope validation. |
| bin/todo-gate:55 | --claim revision/claim_revision missing, negative, or wrong type; caught at :179–181. | blocks-claim-only | Retain revision validation. |
| bin/todo-gate:58 | --claim items/retained_ids/targets/checks missing or wrong type; caught at :179–181. | blocks-claim-only | Retain record validation. |
| bin/todo-gate:61 | --claim retained IDs malformed/duplicated; caught at :179–181. | blocks-claim-only | Retain record validation. |
| bin/todo-gate:89 | --claim evidence check/target absent or mismatched (:83–88); invalid_evidence is denied at :167. | blocks-claim-only | Retain claim evidence validation. |
| bin/todo-gate:106 | --claim replacement ID missing from items, or record target absent/different (:104–105); denied at :167. | blocks-claim-only | Retain claim replacement validation. |
| bin/todo-gate:124 | --claim record scope mismatch; deny returns 1 at :75, process exits at :186. | blocks-claim-only | Retain claim scope rejection. |
| bin/todo-gate:127 | --claim stale claim_revision; deny returns 1, exit at :186. | blocks-claim-only | Retain claim freshness rejection. |
| bin/todo-gate:130 | --claim record has empty items; deny returns 1, exit at :186. | blocks-claim-only | Retain claim rejection. |
| bin/todo-gate:171 | --claim retained source ID absent from current items; dropped_item returns 1 and exits at :186. | blocks-claim-only | Retain claim source/list consistency check. |
| bin/todo-gate:181 | --claim fd 3 missing/unreadable, malformed JSON, or loader validation error (:46–61, :179); source_unavailable exits 2 via :186. | blocks-claim-only | Retain failure for claims; supply authenticated fd 3. |
| bin/todo-gate:197 | Legacy mode has no OPENCODE_SESSION_ID; skip exits 0. | harmless | Preserve fail-open behavior for tools. |
| bin/todo-gate:204 | Legacy override JSON invalid; ValueError is caught and skip exits 0. | harmless | Preserve fail-open behavior for tools. |
| bin/todo-gate:223 | Legacy SQLite/source read fails with OSError/sqlite3.Error/ValueError/TypeError; skip exits 0. | harmless | Preserve fail-open behavior for tools. |
| bin/todo-gate:226 | Legacy lookup yields no roadmap record and --warn-only absent; exits 1. | blocks-tools | Return a source diagnostic with exit 0 outside --claim. |
| bin/todo-gate:226 | Same missing record with --warn-only; exits 0. | harmless | Preserve warning-only behavior. |
| bin/todo-gate:228 | Legacy source yields empty/non-list roadmap and --warn-only absent; exits 1. | blocks-tools | Return a source diagnostic with exit 0 outside --claim. |
| bin/todo-gate:228 | Same empty/non-list roadmap with --warn-only; exits 0. | harmless | Preserve warning-only behavior. |
| bin/todo-gate:202 | Legacy stdin override read raises OSError; :203 catches only ValueError; unhandled exception exits nonzero. | blocks-tools | Catch source-read failures and return diagnostic exit 0. |
| bin/todo-gate:215 | Legacy DB JSON is not an object, or name is not a string; AttributeError escapes :222. | blocks-tools | Validate source shape and fail open on invalid records. |
| bin/todo-gate:217 | Legacy DB state/input is not an object; AttributeError escapes :222. | blocks-tools | Validate nested source shape and fail open on invalid records. |
| bin/tail-guard:14 | --complete receives empty session; source_unavailable exits 2. | blocks-claim-only | Retain completion-only rejection. |
| bin/tail-guard:19 | --complete todo-gate succeeds without exact PASS verdict; source_unavailable exits 2. | blocks-claim-only | Retain strict completion verdict checking. |
| bin/tail-guard:25 | --complete todo-gate fails with nonempty stdout; source_unavailable exits 2. | blocks-claim-only | Retain strict completion verdict checking. |
| bin/tail-guard:27 | --complete todo-gate source/scope rejection with empty stdout propagates status; fd 3 inherited at :16. | blocks-claim-only | Retain completion-only propagation; ensure caller passes fd 3. |
| bin/tail-guard:133 | Text mode propagates answer-guard source rejection, only when answer-guard:212 detects/forces completion intent. | blocks-claim-only | Keep source checks limited to completion intent. |
| bin/answer-guard:188 | Completion check propagates tail-guard source/scope failure; invoked only at :212–213; fd 3 forwarded at :174–181. | blocks-claim-only | Retain completion-only propagation. |
| bin/answer-guard:191 | Completion subprocess returns 0 without exact WORK: COMPLETE verdict; exits 2 via :213, :218. | blocks-claim-only | Retain strict completion verdict checking. |
| bin/answer-guard:214 | Ordinary progress with no completion intent returns 0 without reading roadmap source. | harmless | Preserve progress path. |
| bin/report-guard:47 | Unconditional answer-guard invocation (:40–42) propagates source failure only on detected/forced completion intent; fd 3 forwarded. | blocks-claim-only | Keep source checks limited to completion intent. |
| bin/report-guard:53 | Text with no report markers exits 0 after answer-guard passes; no independent source reader. | harmless | Preserve progress path; formatting failures are outside this source audit. |

`PATHS blocks_tools=20 blocks_claim_only=24 harmless=11`

