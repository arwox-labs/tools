Реализовано: добавлена 1 неблокирующая строка в hook, состояние Dolt зафиксировано. Синтаксис и устойчивость строки к ошибке `bd` проверены.

Doctor: **80 passed, 7 warnings, 0 errors**. Строка hook: `1`; `git status` count: `1`.

Молекулы не закрыты согласно финальному запрету менять атомы. SQLite оставлен; расхождение AGENTS/CLAUDE отражено в [отчёте](/root/workspaces/tools/docs/codex-audit/20261210-tokens/07-builder-beads-hygiene.md). Git-коммитов нет.

Дальнейшие шаги:
- Лиду проверить патч и пропуски; выбор владельца не требуется.
-only commands below fail with
"not supported in embedded mode (no Dolt server)" on an embedded database.

Server lifecycle (server mode only):
  bd dolt start        Start the Dolt server for this project
  bd dolt stop         Stop the Dolt server for this project

Diagnostics (both modes):
  bd dolt status       Show Dolt engine status (embedded: in-process, data dir)
  bd dolt show         Show current Dolt configuration with connection test

Configuration (server mode only):
  bd dolt set <k> <v>  Set a configuration value
  bd dolt test         Test server connection

Version control:
  bd dolt commit       Commit pending changes
  bd dolt push         Push commits to Dolt remote
  bd dolt pull         Pull commits from Dolt remote

Remote management:
  bd dolt remote add <name> <url>   Add a Dolt remote
  bd dolt remote list                List configured remotes
  bd dolt remote remove <name>       Remove a Dolt remote

Configuration keys for 'bd dolt set':
  database  Database name (default: issue prefix or "beads")
  host      Server host (default: 127.0.0.1)
  port      Server port (auto-detected; override with bd dolt set port <N>)
  user      MySQL user (default: root)
  data-dir  Custom dolt data directory (absolute path; default: .beads/dolt)

Remote server authentication (password + TLS) is NOT stored via 'bd dolt set'
(keeps secrets out of metadata.json). Configure them with:

  BEADS_DOLT_PASSWORD       Server password (highest priority)
  BEADS_DOLT_SERVER_TLS     Enable TLS (set to "1" or "true")
  BEADS_DOLT_SERVER_USER    MySQL user override (else use 'bd dolt set user')
  BEADS_CREDENTIALS_FILE    Optional path to credentials file

  Default credentials file: ~/.config/beads/credentials (Linux/macOS)
                            %APPDATA%\beads\credentials (Windows)
  Format (INI, section = host:port of the resolved connection):
    [127.0.0.1:3307]
    password = secret

  Password resolution: BEADS_DOLT_PASSWORD → credentials [host:port] → empty.
  Full reference: docs/architecture/dolt.md (Environment Variables / Credentials).

Flags for 'bd dolt set':
  --update-config  Also write to config.yaml for team-wide defaults

Examples:
  bd dolt set database myproject
  bd dolt set host 192.168.1.100 --update-config
  bd dolt set data-dir /home/user/.beads-dolt/myproject
  export BEADS_DOLT_PASSWORD=... BEADS_DOLT_SERVER_TLS=1
  bd dolt test

Usage:
  bd dolt [command]

Available Commands:
  clean-databases Drop stale test databases from the Dolt server
  commit          Create a Dolt commit from pending changes
  killall         Kill all orphan Dolt server processes
  pull            Pull commits from Dolt remote
  push            Push commits to Dolt remote
  remote          Manage Dolt remotes
  set             Set a Dolt configuration value
  show            Show current Dolt configuration with connection status
  start           Start the Dolt SQL server for this project
  status          Show Dolt engine status
  stop            Stop the Dolt SQL server for this project
  test            Test connection to Dolt server

Flags:
  -h, --help   help for dolt

Global Flags:
      --actor string              Actor name for audit trail (default: $BEADS_ACTOR, git user.name, $USER)
      --cpu-profile               Generate CPU profile for performance analysis
      --database string           Run against a different server database for this invocation, without changing the project's configured database (proxied-server mode only)
      --db string                 Database path (default: auto-discover .beads/*.db). In proxied-server mode, a value that isn't an existing path is treated as a database name override (see --database)
  -C, --directory string          Change to this directory before running the command (like git -C)
      --dolt-auto-commit string   Dolt auto-commit policy (off|on|batch). 'on': commit after each write. 'batch': defer commits to bd dolt commit; uncommitted changes persist in the working set until then (a live batch-mode bd process also flushes on SIGTERM/SIGHUP, except in proxied-server mode, where bd dolt commit is the only flush point). In proxied-server mode the deferral covers the writes the CLI makes on that route, including config and version metadata; explicit commit points (bd batch, bd mol bond/pour/squash, bd mol wisp create, and the wisp half of bd mol burn) still commit, and a bd serve process on the same database is unaffected. Default: on. Override via config key dolt.auto-commit
      --global                    Use the global shared-server database (beads_global)
      --ignore-schema-skew        Proceed despite forward schema drift (some queries may fail)
      --json                      Output in JSON format
      --mem-profile string        Write heap profile to FILE on exit (also respects BEADS_MEM_PROFILE)
      --no-color                  Disable color output (also: NO_COLOR=1 or CLICOLOR=0)
  -q, --quiet                     Suppress non-essential output (errors only)
      --readonly                  Read-only mode: block write operations (for worker sandboxes)
      --sandbox                   Sandbox mode: disables Dolt auto-push
  -v, --verbose                   Enable verbose/debug output

Use "bd dolt [command] --help" for more information about a command.
```

Exit: 0. DONE: commit subcommand documented.

## 1. Dolt message flag

Command: `bd dolt commit --help`

```text
Create a Dolt commit from any uncommitted changes in the working set.

This is the primary commit point for batch mode. When auto-commit is set to
"batch", changes accumulate in the working set across multiple bd commands and
are committed together here with a descriptive summary message.

Also useful before push operations that require a clean working set, or when
auto-commit was off or changes were made externally.

For more options (--stdin, custom messages), see: bd vc commit

Usage:
  bd dolt commit [flags]

Flags:
  -h, --help             help for commit
  -m, --message string   Commit message (default: auto-generated)

Global Flags:
      --actor string              Actor name for audit trail (default: $BEADS_ACTOR, git user.name, $USER)
      --cpu-profile               Generate CPU profile for performance analysis
      --database string           Run against a different server database for this invocation, without changing the project's configured database (proxied-server mode only)
      --db string                 Database path (default: auto-discover .beads/*.db). In proxied-server mode, a value that isn't an existing path is treated as a database name override (see --database)
  -C, --directory string          Change to this directory before running the command (like git -C)
      --dolt-auto-commit string   Dolt auto-commit policy (off|on|batch). 'on': commit after each write. 'batch': defer commits to bd dolt commit; uncommitted changes persist in the working set until then (a live batch-mode bd process also flushes on SIGTERM/SIGHUP, except in proxied-server mode, where bd dolt commit is the only flush point). In proxied-server mode the deferral covers the writes the CLI makes on that route, including config and version metadata; explicit commit points (bd batch, bd mol bond/pour/squash, bd mol wisp create, and the wisp half of bd mol burn) still commit, and a bd serve process on the same database is unaffected. Default: on. Override via config key dolt.auto-commit
      --global                    Use the global shared-server database (beads_global)
      --ignore-schema-skew        Proceed despite forward schema drift (some queries may fail)
      --json                      Output in JSON format
      --mem-profile string        Write heap profile to FILE on exit (also respects BEADS_MEM_PROFILE)
      --no-color                  Disable color output (also: NO_COLOR=1 or CLICOLOR=0)
  -q, --quiet                     Suppress non-essential output (errors only)
      --readonly                  Read-only mode: block write operations (for worker sandboxes)
      --sandbox                   Sandbox mode: disables Dolt auto-push
  -v, --verbose                   Enable verbose/debug output
```

Exit: 0. DONE: -m/--message documented.

## 1. Dolt pending changes

Command: `bd dolt commit -m "contour: settle pending changes"`

```text
Committed.
```

Exit: 0. DONE. This is the explicitly authorized Dolt operation, not a Git commit.

## 2. Open molecules

Command: `bd list --type molecule --status open`

```text
No issues found.
```

Exit: 0. DONE: listing executed. SKIPPED: closing molecules is prohibited by the final builder instruction forbidding bd atom changes. Empty open listing does not disprove doctor stale-molecule warning.

## 3. Hook patch

Command: `git diff -- .githooks/pre-commit`

```text
diff --git a/.githooks/pre-commit b/.githooks/pre-commit
index 919c51b71..d9c57195a 100755
--- a/.githooks/pre-commit
+++ b/.githooks/pre-commit
@@ -55,4 +55,5 @@ if [ -x /root/workspaces/tools/bin/todo-gate ]; then
   /root/workspaces/tools/bin/todo-gate || exit 1
 fi
 
+bd list --status open --limit 1 >/dev/null 2>&1 || true
 exit 0
```

Exit: 0. DONE: 1 requested line inserted immediately before final exit 0.

## 3. Shell syntax

Command: `sh -n .githooks/pre-commit`

```text
```

Exit: 0. DONE if exit 0; existing guards preserved.

## 3. Non-blocking failure check

Command: `sh -c 'bd() { return 73; }; bd list --status open --limit 1 >/dev/null 2>&1 || true'`

```text
```

Exit: 0. DONE if exit 0: a failing bd command cannot fail this line. Entire hook not executed because existing unrelated blocking guards are outside scope.

## 4. SQLite warning search

Command: `bd doctor 2>&1 | grep -i sqlite`

```text
  ⚠  Classic Artifacts: 1 SQLite artifact(s)
        /root/workspaces/projects/.beads/beads.db: SQLite database file (Dolt is active backend)
```

Exit: 0. DONE: requested search; full artifact path captured below.

## 4. Safe-delete capabilities

Command: `/root/workspaces/tools/bin/safe-delete --help`

```text
usage: safe-delete [--bk <каталог>] init [--fast] <root> | <file|dir|worktree|tmp|cache|link|restore|purge|dup|check|repo-autodelete> <path>… | file|dir [--ignore-deps] <path>… | branch <repo> <branch> [--abandon]  (safely deletes and restores approved files or branches)
```

Exit: 0. DONE: no move operation documented. SKIPPED: relocation; artifact left untouched at /root/workspaces/projects/.beads/beads.db. No deletion attempted.

## 5. AGENTS/CLAUDE diff scope

Command: `diff <(head -50 AGENTS.md) <(head -50 CLAUDE.md) | head -5`

```text
1c1,2
< # Workspace administration rules
---
> # Project facts — /root/workspaces/projects (agent-contour)
> Process rules: one core, `/root/.claude/CLAUDE.md` (Codex: `/root/.codex/AGENTS.md`). Server facts and bans: `/root/CLAUDE.md`. This file adds only project facts. Old long texts: `docs/archive/2026-10-25-pre-simplify/` (history, not rules).
```

Exit: 0. DONE: report only; neither file edited.

## 6. Compaction

Command: none.

```text
(not executed)
```

SKIPPED: explicitly prohibited; compaction not enabled.

## Final full doctor

Command: `bd doctor 2>&1`

```text

bd doctor v1.3.4  ──────────────────────────────────────────  ✓ 80 passed  ⚠ 7 warnings  ✖ 0 errors

GIT INTEGRATION (12/15 passed)
  ⚠  Git Hooks: pre-commit not calling bd
      Configure hooks to call bd commands
      └─ Add or upgrade to 'bd hooks run <hook>'. See https://github.com/steveyegge/beads/issues/615
  ⚠  Gitignore: Outdated .beads/.gitignore (missing required patterns)
      Missing: dolt-server-config.yaml
      └─ Run: bd doctor --fix or bd init (safe to re-run)
  ⚠  Git Working Tree: Uncommitted changes present
       M .githooks/pre-commit
      └─ Commit or stash changes, then follow AGENTS.md: git pull --rebase && git push

INTEGRATIONS (12/13 passed)
  ⚠  Agent Doc Divergence: AGENTS.md and CLAUDE.md user-authored content has diverged
      Both files exist as independent regular files (not symlinked, different inodes),
  but their content outside the <!-- BEGIN/END BEADS INTEGRATION --> markers differs.
  Hand-edits to only one of the pair are a common cause.
      └─ Reconcile the two files using one of:
        
          (a) Symlink one to the other so future edits stay in sync:
              ln -sf AGENTS.md CLAUDE.md
        
          (b) Regenerate the managed sections (preserves user-authored content
              from AGENTS.md as the source of truth):
              bd setup claude && bd setup codex
        
          (c) Reconcile manually — diff the files and copy the intended
              user-authored content into both:
              diff AGENTS.md CLAUDE.md
        
          (d) If the divergence is intentional (e.g. distinct audiences for
              each file), opt out by adding this HTML comment anywhere in
              either file:
              <!-- bd-doctor-divergence: ok -->

MAINTENANCE (6/8 passed)
  ⚠  Stale Molecules: 4 complete-but-unclosed molecule(s)
      Example: [dcfg-demsy.23 dcfg-fl9er dcfg-tf331] (+1 more)
      └─ Run 'bd mol stale' to review, then 'bd close <id>' for each
  ⚠  Classic Artifacts: 1 SQLite artifact(s)
        /root/workspaces/projects/.beads/beads.db: SQLite database file (Dolt is active backend)
  Nothing here is safe to delete automatically; review these by hand ('bd doctor --check=artifacts' for details)

OTHER
  ⚠  Test Pollution: 2 potential test issue(s) detected
      Test issues may have leaked into production database
      └─ Run 'bd doctor --check=pollution' to review and clean test issues

Run with --verbose to see all checks
```

Exit: 0. DONE: diagnostics captured without --fix. See counts below; remaining warnings retained, no unrelated repairs.

Final doctor counts (verbatim): `bd doctor v1.3.4  ──────────────────────────────────────────  ✓ 80 passed  ⚠ 7 warnings  ✖ 0 errors`

## Check 1: exact requested pipeline

Command: `cd /root/workspaces/projects && bd doctor 2>&1 | head -1`

```text

```

Exit: 0. DONE: pipeline output preserved exactly; doctor emits a leading blank line, so counts are quoted from the full diagnostic above.

## Check 2: line count

Command: `grep -c 'bd list --status open --limit 1' /root/workspaces/projects/.githooks/pre-commit`

```text
1
```

Exit: 0. DONE if output is 1.

## Check 3: worktree status count

Command: `git -C /root/workspaces/projects status --porcelain | wc -l`

```text
1
```

Exit: 0. DONE: value quoted as emitted, includes all current worktree changes.
