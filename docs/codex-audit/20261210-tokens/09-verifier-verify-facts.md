## 1. `--logs` without a card returns an actionable refusal — TRUE

```sh
cd /root/workspaces/projects && /root/workspaces/tools/bin/project-init-run --logs; echo rc=$?
```

```text
{"code":"E_LOG_CARD_REQUIRED","source":"Build CARD from the current project run's observed command, exit status and relevant output or verified file:line evidence. Build the card using schema and save CARD outside the project in writable scratch space.","schema":"/root/.agents/skills/project-init/references/log-card.md","next":"/root/workspaces/tools/bin/project-init-log \"$CARD\""}
rc=2
```

## 2. The skill passes both Beads text checks — TRUE

```sh
grep -c 'create Beads tasks yourself' /root/.agents/skills/project-init/SKILL.md
grep -c 'bd create' /root/.agents/skills/project-init/SKILL.md
```

```text
0
1
```

## 3. Beads reports health counts and 1 doctor error — FALSE

```sh
bd version
bd doctor
bd upgrade status
```

```text
bd version 1.3.0 (f45b249ce: HEAD@f45b249ce6b4)
Note: 'bd doctor' is not yet supported in embedded mode.

For embedded mode troubleshooting:
  • Verify database exists:  ls -la .beads/embeddeddolt/
  • Check bd version:        bd version
  • Reinitialize if needed:  bd init --reinit-local
  • Switch to server mode:   bd init --server

Checks available in embedded mode:
  • bd doctor --check=artifacts
  • bd doctor --check=conventions
  • bd doctor --check=pollution
warning: workspace gate acquisition failed, continuing ungated: workspacegate: open gate /root/workspaces/tools/.beads.gate.lock: open /root/workspaces/tools/.beads.gate.lock: read-only file system
Error: failed to open database: embeddeddolt: init schema: embeddeddolt: open db: failed to load database "tools": openat LOCK: read-only file system
```

`bd doctor` produced no `✖` or `⚠` lines. Passed, warning, and error counts are unavailable. The final warning and error came from `bd upgrade status`, which exited with code `1`.

## 4. The rule-34 checker runs and reports coverage — TRUE

```sh
cd /root/workspaces && tools/bin/requirement-check --request /tmp/opencode/owner-requirements-3.md --session "$OPENCODE_SESSION_ID"
```

```text
REQUIREMENT-CHECK: markers=15 covered=5 missing=R1,R2,R3,R5,R6,R7,R9,R10,R14,R15
```

The checker exited with code `1` and identified 10 missing requirements. Coverage was 5 of 15.

## 5. The map has 15 entries, the requests match, and the audit names `gpt-6.2-astra` — FALSE

```sh
grep -c '^## \[R' /root/workspaces/projects/docs/plans/2026-12-10-roadmap3-map.md
cmp /tmp/opencode/owner-request-3.md /root/workspaces/projects/docs/plans/2026-12-10-owner-roadmap3-request.md; echo rc=$?
grep -hc 'gpt-6.2-astra' /root/workspaces/tools/docs/codex-audit/20261210-tokens/0*.md | awk '{n++; sum+=$1} END {print "files=" n, "matching_lines=" sum}'
```

```text
15
rc=0
files=21 matching_lines=0
```

PASSPORT: FAIL: claim 3 produced no health counts and claim 5 had 0 model matches.  
SUMMARY: true=3 false=2  
VERDICT: FAIL: 2
