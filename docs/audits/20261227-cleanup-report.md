# atom-tools-fix-5: cleanup report

Date: 2026-12-27. Current atom: **atom-tools-fix-5d**. Implementation result: **implemented**. Latest pass: 1 successful single-path safe-delete call, 8 *.pyc removed, 0 remaining *.pyc under the assigned acceptance filter, 0 refusals, 0 missing tracked files. Earlier sections are historical; current evidence is in the final atom-tools-fix-5d section.

## Micro-brief

Goal: remove only verified reproducible Python caches and specifically named empty legacy directories, 1 path per safe-delete call. Preserve sources, tests, tracked files, excluded trees and session boundaries. No Git writes, Beads changes, Goal operations, delegation or passport. The assigned report is the explicit exception to the docs write exclusion. Legacy directories are the explicit exception to the .agent-work exclusion.

Chosen route: inspect installed safe-delete, inventory paths, check realpath/symlinks/tracking, compile local .py privately without execution, check legacy emptiness and references, call safe-delete sequentially and stop on its 1st refusal. Unresolved constraint: acceptance counts caches in forbidden venv trees; these remain protected.

## Baseline and evidence

- Branch: `codex/wip-snapshot-20261225`; HEAD: `4aafe614c9476f0007dcb50d241aa2be0b2cd608`. Checked unchanged before operations and final verification.
- Connected codebase-memory root `/root/workspaces/tools`: ready, indexed_at `2026-12-27T12:19:52Z`. Index returned no target branch/full HEAD/build proof; dirty worktree also prevents clean-target proof. Used Git source at the recorded HEAD and local filesystem instead.
- check_index_coverage: bin/safe-delete partial at lines 96 and 792; bin/tools-lock no recorded issue. parse_unusable lists bin/delegation-audit-test, bin/pm2-loop-guard, bin/project-init-apply-test, etc/disk-rotate-logrotate.conf, opt/security-baseline/testssl/testssl.sh; none is a target.
- Reused installed `bin/safe-delete` and `bin/tools-lock`; no replacement utility or index mutation. `bin/safe-delete` has no worktree diff.
- Source checks used Gitleaks stdin with redaction, then py_compile to a temporary output; source modules were not executed. All examined local .py scans/compiles succeeded.
- `bin/.git` exists as a mounted metadata directory, but `git -C bin rev-parse --show-toplevel` confirms the assigned tools root; bin cache was checked separately.
- `out-E/02-plan` was referenced but not provided; bounded lookup under .agent-work did not locate it. The explicit atom contract governed available work.
- Read-only helper diagnostic: tools-lock does not support --help (usage exit 2); inspected its source to obtain the supported acquire/release syntax. No blind retry.

## Counts before / after

| Measure | Before | After |
|---|---:|---:|
| `find . -name __pycache__ -not -path './.git/*' \| wc -l` | 207 | 207 |
| `find . -name '*.pyc' -not -path './.git/*' \| wc -l` | 1483 | 1483 |
| __pycache__ outside .git and state | 207 | 207 |
| *.pyc outside .git and state | 1483 | 1483 |

Counts before outside .git/state equal after because 0 paths were removed. Broad counts include explicitly excluded venv and other protected paths; they do not authorize their deletion.

## Exact checked candidates

Each entry records the pre-deletion eligibility evidence. Files inside eligible cache directories are listed for audit and were not separate deletion calls.

- `.agent-work/legacy-bin-emptygit-20261210`: realpath within root; no symlink; untracked; find empty; git grep rel/name rc=1.
- `.agent-work/legacy-config-emptygit-20261210`: realpath within root; no symlink; untracked; find empty; git grep rel/name rc=1.
- `.agent-work/legacy-docs-emptygit-20261210`: realpath within root; no symlink; untracked; find empty; git grep rel/name rc=1.
- `acc1-scripts/__pycache__`: realpath within root; no symlink; untracked; contains only verified *.pyc.
- `acc1-scripts/__pycache__/assemblyai-transcribe.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: acc1-scripts/assemblyai-transcribe.py.
- `acc1-scripts/__pycache__/gdrive-download.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: acc1-scripts/gdrive-download.py.
- `bin/__pycache__/_project_init.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: bin/_project_init.py.
- `notify/__pycache__`: realpath within root; no symlink; untracked; contains only verified *.pyc.
- `notify/__pycache__/notify_transport.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: notify/notify_transport.py.
- `transcribe/__pycache__`: realpath within root; no symlink; untracked; contains only verified *.pyc.
- `transcribe/__pycache__/__init__.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/__init__.py.
- `transcribe/__pycache__/cli.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/cli.py.
- `transcribe/__pycache__/formats.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/formats.py.
- `transcribe/__pycache__/journal.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/journal.py.
- `transcribe/__pycache__/keys.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/keys.py.
- `transcribe/__pycache__/media.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/media.py.
- `transcribe/__pycache__/pipeline.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/pipeline.py.
- `transcribe/engines/__pycache__`: realpath within root; no symlink; untracked; contains only verified *.pyc.
- `transcribe/engines/__pycache__/__init__.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/engines/__init__.py.
- `transcribe/engines/__pycache__/assemblyai_engine.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/engines/assemblyai_engine.py.
- `transcribe/engines/__pycache__/groq_engine.cpython-312.pyc`: realpath within root; no symlink; untracked; local .py scanned and compiles: transcribe/engines/groq_engine.py.

## Rejected candidates

- `bin/__pycache__/answer-guardcpython-312.pyc`: local .py missing: bin/answer-guardcpython-312.pyc.py.
- `bin/__pycache__/delegation-auditcpython-312.pyc`: local .py missing: bin/delegation-auditcpython-312.pyc.py.
- `bin/__pycache__/init-flagcpython-312.pyc`: local .py missing: bin/init-flagcpython-312.pyc.py.
- `bin/__pycache__/npm-cert-restorecpython-312.pyc`: local .py missing: bin/npm-cert-restorecpython-312.pyc.py.
- `bin/__pycache__/report-guardcpython-312.pyc`: local .py missing: bin/report-guardcpython-312.pyc.py.
- `bin/__pycache__/secret-gatecpython-312.pyc`: local .py missing: bin/secret-gatecpython-312.pyc.py.
- `bin/__pycache__/session-archivecpython-312.pyc`: local .py missing: bin/session-archivecpython-312.pyc.py.
- `bin/__pycache__/todo-gatecpython-312.pyc`: local .py missing: bin/todo-gatecpython-312.pyc.py.
- `bin/__pycache__`: not every .pyc has a verified local .py; preserve directory.

## Scheduled paths

- `acc1-scripts/__pycache__`
- `notify/__pycache__`
- `transcribe/__pycache__`
- `transcribe/engines/__pycache__`
- `bin/__pycache__/_project_init.cpython-312.pyc`
- `.agent-work/legacy-bin-emptygit-20261210`
- `.agent-work/legacy-config-emptygit-20261210`
- `.agent-work/legacy-docs-emptygit-20261210`

## Deletion results

- Deleted paths: 0.
- Deleted legacy directories: none (0).
- No source or test was deleted. No direct rm/unlink, wildcard deletion or Git write was issued. All selected paths after the refused 1st operation were left untouched.

## Refusals

- `safe-delete cache` on `acc1-scripts/__pycache__`: exit 1.
```text
/root/workspaces/tools/bin/safe-delete: line 907: /root/workspaces/projects/.agent-work/backup/locks/bdd57b6bf5425b02.lock: Read-only file system
```

Cause classification: host filesystem restriction on the installed wrapper lock location, not a local candidate-validation defect. Per atom contract, stopped immediately; 0 retries or alternative deletion routes. The lead can resolve the wrapper lock-location access within authorized scope before assigning a new execution attempt.

## Git status verification

- Baseline tracked paths missing: 0; after: 0; newly missing: 0.
- No tracked path disappeared. Baseline modifications and untracked paths belong to existing work and were preserved.

Before:
```text
 M TOOLS-REGISTRY.md
 M bin/safe-delete-test
?? .tools-lock/
?? bin/security-baseline
?? bin/security-baseline-install
?? config/security-baseline-targets.txt
?? docs/audits/20261227-branches-worktrees.md
?? docs/codex-audit/20261227-ui-audit/
?? docs/decisions/00001-architect-approve-disk-clean-cache.md
?? docs/decisions/00002-architect-approve-disk-fast-cache.md
?? docs/sd-17b-atom.md
?? opt/
```

After (before report creation):
```text
 M TOOLS-REGISTRY.md
 M bin/safe-delete-test
?? .tools-lock/
?? bin/security-baseline
?? bin/security-baseline-install
?? config/security-baseline-targets.txt
?? docs/audits/20261227-branches-worktrees.md
?? docs/codex-audit/20261227-ui-audit/
?? docs/decisions/00001-architect-approve-disk-clean-cache.md
?? docs/decisions/00002-architect-approve-disk-fast-cache.md
?? docs/sd-17b-atom.md
?? opt/
```

## Acceptance checks

- FAIL: caches outside .git and state remain: 207 directories and 1483 files.
- PASS: assigned report contains before/after counts and a refusal section.
- PASS: tracked file preservation; newly missing tracked paths = 0.
- FAIL: deletion goal blocked by safe-delete refusal. No independent verifier acceptance or passport asserted.

## Assigned resume: 2026-12-27

Micro-brief: reuse the existing refusal and candidate evidence while checking current counts and tracked-file preservation. Do not retry the refused deletion, bypass its lock location, or change safe-delete. Append fresh evidence only to this assigned report. The initial operation failed due to a host filesystem restriction; no corrected candidate check can resolve that cause within this atom.

Current branch: `codex/wip-snapshot-20261225`; current HEAD: `be30f4c835718d000a051e6f8a654ef91ed41465`. This differs from the original report HEAD. Branch and HEAD remained unchanged throughout this resume; original source-validation evidence is historical and was not used to authorize any new deletion.

Connected index: project `root-workspaces-tools`, root `/root/workspaces/tools`, ready, indexed_at `2026-12-27T12:22:44Z`. No target branch, full SHA or clean-target build proof was returned. Used `git show` at current HEAD and filesystem metadata instead. Coverage remains partial for bin/safe-delete at lines 96 and 792; bin/tools-lock has no recorded issue. parse_unusable includes bin/delegation-audit-test, bin/pm2-loop-guard, bin/project-init-apply-test, etc/disk-rotate-logrotate.conf and opt/security-baseline/testssl/testssl.sh; none is a target. No index was created, refreshed or deleted. Current `git diff -- bin/safe-delete` is empty.

| Required broad measure | Resume before | Resume after |
|---|---:|---:|
| `find . -name __pycache__ -not -path './.git/*' \| wc -l` | 207 | 207 |
| `find . -name '*.pyc' -not -path './.git/*' \| wc -l` | 1483 | 1483 |

Protected directories were pruned during the scoped walk: .git, state, .agent-work, .worktrees, archive, opt and docs; symlink directories were not followed. Virtual environment trees skipped: `.venv`, `b24-venv`, `claude-agent-sdk-venv`, `copier-venv`, `skills-venv`. Any nested environments inside excluded trees remain excluded with their parent.

Current allowed-scope cache inventory: 5 directories, 22 *.pyc files. Directories: `acc1-scripts/__pycache__`, `bin/__pycache__`, `notify/__pycache__`, `transcribe/__pycache__`, `transcribe/engines/__pycache__`. This inventory is not renewed deletion approval; the prior refusal keeps execution stopped. Acceptance requiring 0 remaining caches fails.

Deleted paths during resume: 0. Deleted legacy directories: 0. Refusals during resume: 0 new; the original read-only-filesystem refusal above remains unresolved and was not retried. No rm/unlink, source deletion, test deletion, mass deletion, Git write, Beads mutation, Goal operation, delegation or passport was performed.

Tracked-file check: `git ls-files --deleted -z` returned 0 paths at intake verification and final verification. Existing tracked modification `bin/safe-delete-test` and unrelated untracked work were preserved. Report presence, before/after counts, environment exclusions and refusal section are verified; cleanup remains **blocked**, acceptance **FAIL**.

The referenced `out-E/02-plan` remains unavailable in the bounded lookup; the explicit atom contract governed available work.

## atom-tools-fix-5c: authorized cleanup pass

Micro-brief: revalidate the prepared exact candidates at current HEAD, remove eligible caches sequentially through installed safe-delete, stop at its 1st refusal, and append fresh results here. Preserve excluded trees, tracked files and non-reproducible caches. The assigned report is the only docs write exception; the current contract provides no .agent-work exception for legacy directories. No Git writes, Goals, Beads, delegation or passport.

Branch: `codex/wip-snapshot-20261225`; HEAD: `be30f4c835718d000a051e6f8a654ef91ed41465`. Index ready at 2026-12-27T12:22:44Z, but target branch/full SHA and clean-target build proof unavailable; worktree dirty. Used Git source at this HEAD and filesystem checks. Coverage: safe-delete partial at 96/792, inspected; tools-lock no recorded issue. Reported parse_unusable files are outside targets. No index mutation.

| Allowed-scope measure | Before | After |
|---|---:|---:|
| __pycache__ directories | 5 | 1 |
| *.pyc files | 22 | 8 |

Excluded components: .git, state, .agent-work, docs, .worktrees, archive, opt, venv, kimi-cli, *-venv, .venv*. Symlink directories not followed. Skipped venv trees: `.venv`, `b24-venv`, `claude-agent-sdk-venv`, `copier-venv`, `skills-venv`.

### Revalidated eligible candidates

- `acc1-scripts/__pycache__`: realpath -e equals absolute path within tools, no symlink, literal ls-files empty; directory members only regular *.pyc where applicable. Local sources scanned clean and compile without execution: `acc1-scripts/assemblyai-transcribe.py`, `acc1-scripts/gdrive-download.py`.
- `notify/__pycache__`: realpath -e equals absolute path within tools, no symlink, literal ls-files empty; directory members only regular *.pyc where applicable. Local sources scanned clean and compile without execution: `notify/notify_transport.py`.
- `transcribe/__pycache__`: realpath -e equals absolute path within tools, no symlink, literal ls-files empty; directory members only regular *.pyc where applicable. Local sources scanned clean and compile without execution: `transcribe/__init__.py`, `transcribe/cli.py`, `transcribe/formats.py`, `transcribe/journal.py`, `transcribe/keys.py`, `transcribe/media.py`, `transcribe/pipeline.py`.
- `transcribe/engines/__pycache__`: realpath -e equals absolute path within tools, no symlink, literal ls-files empty; directory members only regular *.pyc where applicable. Local sources scanned clean and compile without execution: `transcribe/engines/__init__.py`, `transcribe/engines/assemblyai_engine.py`, `transcribe/engines/groq_engine.py`.
- `bin/__pycache__/_project_init.cpython-312.pyc`: realpath -e equals absolute path within tools, no symlink, literal ls-files empty; directory members only regular *.pyc where applicable. Local sources scanned clean and compile without execution: `bin/_project_init.py`.

### Preserved candidates

- `bin/__pycache__/answer-guardcpython-312.pyc`: invalid cache filename; no conventional local .py mapping.
- `bin/__pycache__/delegation-auditcpython-312.pyc`: invalid cache filename; no conventional local .py mapping.
- `bin/__pycache__/init-flagcpython-312.pyc`: invalid cache filename; no conventional local .py mapping.
- `bin/__pycache__/npm-cert-restorecpython-312.pyc`: invalid cache filename; no conventional local .py mapping.
- `bin/__pycache__/report-guardcpython-312.pyc`: invalid cache filename; no conventional local .py mapping.
- `bin/__pycache__/secret-gatecpython-312.pyc`: invalid cache filename; no conventional local .py mapping.
- `bin/__pycache__/session-archivecpython-312.pyc`: invalid cache filename; no conventional local .py mapping.
- `bin/__pycache__/todo-gatecpython-312.pyc`: invalid cache filename; no conventional local .py mapping.
- `bin/__pycache__`: preserved because not all members have a verified local .py.
- `.agent-work/legacy-bin-emptygit-20261210`: excluded by current scope; not accessed or removed.
- `.agent-work/legacy-config-emptygit-20261210`: excluded by current scope; not accessed or removed.
- `.agent-work/legacy-docs-emptygit-20261210`: excluded by current scope; not accessed or removed.

### Exact safe-delete outcomes

`safe-delete cache /root/workspaces/tools/acc1-scripts/__pycache__`: exit 0.
```text
удалено: /root/workspaces/tools/acc1-scripts/__pycache__/gdrive-download.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/acc1-scripts/__pycache__/gdrive-download.cpython-312.pyc | восстановить: safe-delete restore 269384
удалено: /root/workspaces/tools/acc1-scripts/__pycache__/assemblyai-transcribe.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/acc1-scripts/__pycache__/assemblyai-transcribe.cpython-312.pyc | восстановить: safe-delete restore 269385
```

`safe-delete cache /root/workspaces/tools/notify/__pycache__`: exit 0.
```text
удалено: /root/workspaces/tools/notify/__pycache__/notify_transport.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/notify/__pycache__/notify_transport.cpython-312.pyc | восстановить: safe-delete restore 269387
```

`safe-delete cache /root/workspaces/tools/transcribe/__pycache__`: exit 0.
```text
удалено: /root/workspaces/tools/transcribe/__pycache__/cli.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/__pycache__/cli.cpython-312.pyc | восстановить: safe-delete restore 269395
удалено: /root/workspaces/tools/transcribe/__pycache__/formats.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/__pycache__/formats.cpython-312.pyc | восстановить: safe-delete restore 269396
удалено: /root/workspaces/tools/transcribe/__pycache__/keys.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/__pycache__/keys.cpython-312.pyc | восстановить: safe-delete restore 269397
удалено: /root/workspaces/tools/transcribe/__pycache__/__init__.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/__pycache__/__init__.cpython-312.pyc | восстановить: safe-delete restore 269398
удалено: /root/workspaces/tools/transcribe/__pycache__/journal.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/__pycache__/journal.cpython-312.pyc | восстановить: safe-delete restore 269399
удалено: /root/workspaces/tools/transcribe/__pycache__/media.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/__pycache__/media.cpython-312.pyc | восстановить: safe-delete restore 269400
удалено: /root/workspaces/tools/transcribe/__pycache__/pipeline.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/__pycache__/pipeline.cpython-312.pyc | восстановить: safe-delete restore 269401
```

`safe-delete cache /root/workspaces/tools/transcribe/engines/__pycache__`: exit 0.
```text
удалено: /root/workspaces/tools/transcribe/engines/__pycache__/__init__.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/engines/__pycache__/__init__.cpython-312.pyc | восстановить: safe-delete restore 269405
удалено: /root/workspaces/tools/transcribe/engines/__pycache__/groq_engine.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/engines/__pycache__/groq_engine.cpython-312.pyc | восстановить: safe-delete restore 269406
удалено: /root/workspaces/tools/transcribe/engines/__pycache__/assemblyai_engine.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/transcribe/engines/__pycache__/assemblyai_engine.cpython-312.pyc | восстановить: safe-delete restore 269407
```

`safe-delete cache /root/workspaces/tools/bin/__pycache__/_project_init.cpython-312.pyc`: exit 0.
```text
удалено: /root/workspaces/tools/bin/__pycache__/_project_init.cpython-312.pyc | основание: копия /root/workspaces/projects/.agent-work/backup/files/20261227/root/workspaces/tools/bin/__pycache__/_project_init.cpython-312.pyc | восстановить: safe-delete restore 269409
```

Deleted paths: 5. `acc1-scripts/__pycache__`, `notify/__pycache__`, `transcribe/__pycache__`, `transcribe/engines/__pycache__`, `bin/__pycache__/_project_init.cpython-312.pyc`.

Refusals this pass: 0. No refusal.

Tracked missing paths before: 0; after: 0; newly missing: 0.

Git status before:
```text
 M bin/safe-delete-test
?? .tools-lock/
?? bin/security-baseline
?? bin/security-baseline-install
?? config/security-baseline-targets.txt
?? docs/audits/20261227-cleanup-report.md
?? docs/codex-audit/20261227-ui-audit/
?? docs/decisions/00001-architect-approve-disk-clean-cache.md
?? docs/decisions/00002-architect-approve-disk-fast-cache.md
?? docs/sd-17b-atom.md
?? opt/
```

Git status after:
```text
 M bin/safe-delete-test
?? .tools-lock/
?? bin/security-baseline
?? bin/security-baseline-install
?? config/security-baseline-targets.txt
?? docs/audits/20261227-cleanup-report.md
?? docs/codex-audit/20261227-ui-audit/
?? docs/decisions/00001-architect-approve-disk-clean-cache.md
?? docs/decisions/00002-architect-approve-disk-fast-cache.md
?? docs/sd-17b-atom.md
?? opt/
```

Remaining allowed-scope cache paths:

- `bin/__pycache__`
- `bin/__pycache__/answer-guardcpython-312.pyc`
- `bin/__pycache__/delegation-auditcpython-312.pyc`
- `bin/__pycache__/init-flagcpython-312.pyc`
- `bin/__pycache__/npm-cert-restorecpython-312.pyc`
- `bin/__pycache__/report-guardcpython-312.pyc`
- `bin/__pycache__/secret-gatecpython-312.pyc`
- `bin/__pycache__/session-archivecpython-312.pyc`
- `bin/__pycache__/todo-gatecpython-312.pyc`

Acceptance evidence: 0-cache criterion FAIL; report counts/refusals recorded; tracked-file preservation PASS; every removed path is in the prepared list with successful wrapper output. No direct deletion command, Git write, excluded-tree deletion or source/test deletion issued. Implementation result: **blocked** because acceptance remains unmet. This is executor evidence, not independent verifier acceptance.

## atom-tools-fix-5d — remaining bin cache

Micro-brief: remove only `bin/__pycache__` through the assigned installed wrapper, after checking the 8 cache names and their extensionless sources with `ls`; update this report and run the exact acceptance checks. Preserve sources, tracked files and excluded legacy directories. Reused the atom-tools-fix-5c evidence above; freshly checked the remaining cache and current Git state.

Baseline and final branch: `codex/wip-snapshot-20261225`; HEAD: `be30f4c835718d000a051e6f8a654ef91ed41465`. Connected codebase-memory root `/root/workspaces/tools` was ready, indexed_at `2026-12-27T12:30:09Z`, but provided no branch/full-SHA clean-build proof. Coverage: `bin/__pycache__` excluded, report unavailable, `bin/safe-delete` partial at lines 96 and 792; parse_unusable contained no target. Used wrapper source at the recorded Git SHA plus direct filesystem checks; no index mutation.

`ls` confirmed exactly 8 `.pyc` files in `bin/__pycache__`, with existing extensionless sources: `bin/answer-guard`, `bin/delegation-audit`, `bin/init-flag`, `bin/npm-cert-restore`, `bin/report-guard`, `bin/secret-gate`, `bin/session-archive`, `bin/todo-gate`. No tracked cache files were listed by `git ls-files -- bin/__pycache__`.

Executed exactly 1 deletion command: `/root/workspaces/tools/bin/safe-delete cache /root/workspaces/tools/bin/__pycache__`; exit 0. Wrapper confirmed removal of all 8 `.pyc` files; restore IDs: 269418–269425. No refusal or retry. No other deletion command, source deletion, Git write, Goal/Beads operation or legacy-directory access was performed in this atom.

| Measure | Before | After |
|---|---:|---:|
| Assigned `bin/__pycache__` directories | 1 | 0 |
| *.pyc under exact assigned acceptance filter | 8 | 0 |
| Missing tracked files | 0 | 0 |

Acceptance checks: `ls /root/workspaces/tools/bin/__pycache__` returned `No such file or directory` (expected absence). The exact assigned `find` excluding `.git`, `state`, `.agent-work`, `.worktrees`, `*-venv`, `.venv*` and `kimi-cli`, piped to `wc -l`, returned `0`. `git status --porcelain` matched the pre-operation baseline shown in the atom-tools-fix-5c section; `git ls-files --deleted` returned no paths. Existing unrelated changes were preserved. Implementation result: **implemented**; this records executor checks for caller review, not independent verifier acceptance.


## Legacy empty directories (owner approved)

Date: 2026-12-27T18:26:49.703825+00:00; atom: atom-close-tools-M.

Micro-brief: delete only the 3 approved empty directories sequentially through safe-delete dir, rechecking canonical path and emptiness immediately before each call; stop on refusal; append outcomes to this report.

- `/root/workspaces/tools/.agent-work/legacy-bin-emptygit-20261210`: realpath exact, within tools, non-symlink directory; find exit 0, empty output. safe-delete exit 0.

```text
удалено: /root/workspaces/tools/.agent-work/legacy-bin-emptygit-20261210 | основание: пустой каталог | восстановить: safe-delete restore 269439
```

- `/root/workspaces/tools/.agent-work/legacy-config-emptygit-20261210`: realpath exact, within tools, non-symlink directory; find exit 0, empty output. safe-delete exit 0.

```text
удалено: /root/workspaces/tools/.agent-work/legacy-config-emptygit-20261210 | основание: пустой каталог | восстановить: safe-delete restore 269440
```

- `/root/workspaces/tools/.agent-work/legacy-docs-emptygit-20261210`: realpath exact, within tools, non-symlink directory; find exit 0, empty output. safe-delete exit 0.

```text
удалено: /root/workspaces/tools/.agent-work/legacy-docs-emptygit-20261210 | основание: пустой каталог | восстановить: safe-delete restore 269441
```

### Verification

- `/root/workspaces/tools/.agent-work/legacy-bin-emptygit-20261210`: absent=true, ls -d exit 2.
- `/root/workspaces/tools/.agent-work/legacy-config-emptygit-20261210`: absent=true, ls -d exit 2.
- `/root/workspaces/tools/.agent-work/legacy-docs-emptygit-20261210`: absent=true, ls -d exit 2.

Git commands were not run, following the explicit atom prohibition. The requested git status tracked-file comparison is unverified and must be performed by the caller. No source structural exploration, index mutation, Git write, Beads mutation, Goal operation, delegation or passport.
