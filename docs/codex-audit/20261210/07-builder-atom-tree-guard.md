warning: Untrusted project-local configuration is disabled. Run `codex exec --trust` to allow project configuration and MCP servers for this and future chats in the project, including MCP commands outside the sandbox. Explicitly untrusted projects must have their trust setting updated first.
Reading additional input from stdin...
OpenAI Codex v0.174.0
--------
workdir: /root/workspaces/projects/clients/sanatory-avto/kint-b24
model: gpt-6.1-sol
provider: openai
approval: never
sandbox: workspace-write [workdir, /tmp, $TMPDIR, /root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent-work, /root/workspaces/projects/.beads, /root/workspaces/tools/.beads, /root/workspaces/tools/bin, /root/workspaces/tools/config, /root/workspaces/tools/docs, /root/workspaces/tools/state, /root/.local/share/opencode/log, /root/.config/opencode, /root/.agents, /root/.local/state/opencode] (network access enabled)
reasoning effort: medium
reasoning summaries: none
session id: 01a2604f-9711-7cd1-abf5-e757eea07979
--------
user
# atom: tree-guard

## Roadmap
- [ ] Detect a foreign branch switch and a foreign commit
- [ ] Record and verify the branch owner
- [ ] Wire both into the gate with a self-test

## Goal
One branch has exactly one owning agent: a switch or a commit by anyone else is detected at the next gate run instead of corrupting the branch.

## Files
- bin/tree-guard
- bin/tree-guard-test
- bin/check.sh

## Contract
`bin/tree-guard claim [--owner NAME]` writes `docs/agent-runs/tree-state.json` with `{"branch":"<b>","head":"<sha>","owner":"<name>","at":"<utc iso>"}`; owner defaults to `$OPENCODE_SESSION_ID` when set, else `unknown`.
`bin/tree-guard check`:
- no state file -> `TREE: no state (skipped)`, exit 0;
- branch differs -> `TREE: switched <recorded> -> <current>`, exit 1;
- same branch, HEAD differs -> `TREE: moved <recorded8> -> <current8>`, exit 1;
- owner recorded and `$OPENCODE_SESSION_ID` set and different -> `TREE: foreign owner <recorded> != <current>`, exit 1;
- otherwise `TREE: ok branch=<b> head=<sha8> owner=<o>`, exit 0.
The tool never commits, never switches branches, never edits other files.
`bin/tree-guard-test`: temp git repo, runs `claim --owner a`, checks ok with `OPENCODE_SESSION_ID=a`; then a second commit -> `TREE: moved`, exit 1; then a new branch -> `TREE: switched`, exit 1; then back on the recorded branch with `OPENCODE_SESSION_ID=b` -> `TREE: foreign owner`, exit 1. Prints `tree-guard-test: 4 passed, 0 failed` (rc 0) or `N passed, M failed` (rc 1) and removes the temp repo.
`bin/check.sh`: one step right after the branch check that runs `bin/tree-guard check` and passes or fails on its exit code.

## Checks
1. `bash bin/tree-guard-test` -> `tree-guard-test: 4 passed, 0 failed`, rc 0.
2. `bin/tree-guard check` here without state -> `TREE: no state (skipped)`, rc 0.
3. `bash bin/check.sh 2>&1 | grep -cE '^  (OK|FAIL)   tree'` -> 1.

## Prohibitions
- Do not switch branches, do not commit in this repository, no git write commands outside the temp repo, do not touch other files.

## Fail condition
- A check fails, or the guard can change repository state.

Назначение: Реализуй согласованное изменение в разрешённых файлах.
Вход: Атом, план, проект решения и подтверждённые факты.
Выход: Патч и отчёт о затронутых файлах и выполненных проверках с вердиктом «реализовано» или «заблокировано».
Границы: Не расширяй объём работ, не выдавай независимый вердикт по своей работе, не пиши паспорт и не коммить.

Книговодство ведёт лид: не создавай Goal, не создавай, не закрывай и не меняй атомы bd (чтение `bd list`, `bd show` разрешено), не делай git commit/push/checkout/reset/stash/merge (чтение `git status`, `git log`, `git diff`, `git show`, `git branch` разрешено). Атом уже создан и закреплён за тобой, он указан в тексте задания. Пиши только перечисленные в задании файлы. Текстовый отказ без правок считается провалом атома.

Навыки и плагины не подключай: работай только по тексту этого задания. Если навык или правило ссылается на отсутствующий файл, это не повод останавливаться — выполни задание и упомяни отсутствие одной строкой в конце.
codex
Проверю 3 разрешённых файла, внесу патч и выполню проверки из атома. Ветки и коммиты в рабочем репозитории менять не буду.

exec
/bin/bash -lc "pwd; git status --short; ls -l bin/tree-guard bin/tree-guard-test bin/check.sh; sed -n '1,240p' bin/check.sh" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 183ms:
/root/workspaces/projects/clients/sanatory-avto/kint-b24
 M AGENTS.md
 M docs/agent-rules/kint/OPERATING-CONTRACT.md
?? docs/agent-runs/2026-12-10/atoms/atom-architect-gaps.md
?? docs/agent-runs/2026-12-10/atoms/atom-branch-owner-rule.md
?? docs/agent-runs/2026-12-10/atoms/atom-tree-guard.md
?? docs/agent-runs/2026-12-10/atoms/batch3/
ls: cannot access 'bin/tree-guard': No such file or directory
ls: cannot access 'bin/tree-guard-test': No such file or directory
-rwxr-xr-x 1 root root 16060 Dec 10 16:42 bin/check.sh
#!/usr/bin/env bash
# Deterministic quality gate for kint-b24.
# Runs 16 numbered steps.
#
# Why this file exists: CI/CD on GitHub is NOT configured yet (owner decision
# 2026-11-24 — "настроим чуть позже"). Until it is, discipline must not live in
# an agent's memory, so every check runs here, locally, in one command, and any
# failure stops the line with a non-zero exit code.
#
# When GitHub Actions is enabled later, its workflow must simply call this file:
#     - run: bash bin/check.sh
# so there is exactly ONE source of truth for what "green" means.
#
# Usage:
#     bash bin/check.sh            # full gate
#     bash bin/check.sh --fast     # syntax + core suites only (no demo B24 mocks)
#
# Exit codes: 0 = all green, 1 = at least one check failed, 2 = bad usage.

set -uo pipefail

cd "$(dirname "$0")/.." || exit 2
ROOT="$(pwd)"
FAST=0
[ "${1:-}" = "--fast" ] && FAST=1

FAILED=0
declare -a RESULTS=()

pass() { RESULTS+=("  OK   $1"); }
fail() { RESULTS+=("  FAIL $1"); FAILED=$((FAILED + 1)); }

echo "== kint-b24 quality gate =="
echo "root: $ROOT"
echo "mode: $([ "$FAST" -eq 1 ] && echo fast || echo full)"
echo

# ── 1. Syntax: every PHP file must parse ────────────────────────────────────
echo "-- 1/16 PHP syntax --"
SYNTAX_BAD=0
while IFS= read -r f; do
    if ! php -l "$f" >/dev/null 2>&1; then
        echo "  syntax error: $f"
        SYNTAX_BAD=$((SYNTAX_BAD + 1))
    fi
done < <(find src bin demo tests -name '*.php' -type f 2>/dev/null; find . -maxdepth 1 -name '*.php' -type f 2>/dev/null)
if [ "$SYNTAX_BAD" -eq 0 ]; then pass "php -l on every file"; else fail "php -l failed on $SYNTAX_BAD file(s)"; fi

SHELL_BAD=0
for f in bin/*.sh; do
    if ! bash -n "$f" >/dev/null 2>&1; then
        echo "  shell syntax error: $f"
        SHELL_BAD=$((SHELL_BAD + 1))
    fi
done
if [ "$SHELL_BAD" -eq 0 ]; then pass "bash -n on every bin/*.sh"; else fail "bash -n failed on $SHELL_BAD script(s)"; fi

# File hygiene: shell scripts and extensionless commands must run directly.
BIN_NOT_EXECUTABLE=$(find bin -maxdepth 1 -type f ! -perm -u+x \( -name '*.sh' -o ! -name '*.*' \))
if [ -n "$BIN_NOT_EXECUTABLE" ]; then
    printf '%s\n' "$BIN_NOT_EXECUTABLE"
    fail "bin scripts executable"
else
    pass "bin scripts executable"
fi

# ── 2. Static analysis: PHPStan with a committed baseline ───────────────────
echo "-- 2/16 Static analysis --"
PHPSTAN_BIN="${PHPSTAN_BIN:-$HOME/.config/composer/vendor/bin/phpstan}"
if [ -x "$PHPSTAN_BIN" ] && [ -f phpstan.neon ]; then
    if "$PHPSTAN_BIN" analyse -c phpstan.neon --no-progress --memory-limit=1G >/tmp/kint-phpstan.out 2>&1; then
        pass "phpstan level 5 (baseline, no new errors)"
    else
        echo "  phpstan: $(tail -3 /tmp/kint-phpstan.out | tr '\n' ' ')"
        fail "phpstan level 5 found new errors"
    fi
else
    echo "  [WARN] phpstan not installed, static analysis skipped"
fi

PHPMD_BIN="${PHPMD_BIN:-$HOME/.config/composer/vendor/bin/phpmd}"
if [ -x "$PHPMD_BIN" ]; then
    if out=$("$PHPMD_BIN" src text unusedcode 2>/dev/null) && [ -z "$out" ]; then
        pass "phpmd unusedcode: no dead locals/params"
    else
        echo "  phpmd: $(echo "$out" | head -3 | tr '\n' ' ')"
        fail "phpmd unusedcode found dead code"
    fi
else
    echo "  [WARN] phpmd not installed, unused-code check skipped"
fi

CODESIZE_BASELINE="$ROOT/bin/codesize-baseline.tsv"
if [ -x "$PHPMD_BIN" ]; then
    if [ ! -f "$CODESIZE_BASELINE" ]; then
        fail "codesize baseline missing: bin/codesize-baseline.tsv"
    else
        tmp=$(mktemp)
        run_err=0
        for f in "$ROOT"/src/*.php; do
            if out=$("$PHPMD_BIN" analyze "$f" --format text --ruleset codesize 2>/dev/null); then
                :
            elif [ -z "$out" ]; then
                run_err=1
            fi
            printf '%s\n' "$out" | grep -v '[▓░%]' | sed -E 's|^.*/src/|src/|; s|:[0-9]+ +|  |' >> "$tmp"
        done
        sort -u "$tmp" -o "$tmp"
        new=$(comm -13 <(sort -u "$CODESIZE_BASELINE") "$tmp")
        if [ "$run_err" -ne 0 ]; then
            echo "  codesize: analyser returned a non-zero status"
            fail "codesize analyser failed"
        elif [ -z "$new" ]; then
            pass "codesize ratchet: no new violations ($(wc -l < "$CODESIZE_BASELINE") known)"
        else
            echo "  codesize: $(echo "$new" | head -3 | tr '\n' ' ')"
            fail "codesize found new violations beyond baseline"
        fi
        rm -f "$tmp"
    fi
fi

echo "-- 3/16 Domain invariants --"
if php bin/invariant-check.php; then pass "domain invariants hold"; else fail "domain invariants violated"; fi

echo "-- 4/16 KINT response contracts --"
if php bin/contract-check.php; then pass "KINT contracts hold on live fixture"; else fail "KINT contract broken"; fi

echo "-- 5/16 Billing parity --"
if php bin/parity-check.php; then pass "billing parity holds"; else fail "billing parity broken"; fi

echo "-- 6/16 Dev stand matches main --"
DEV_WORKTREE="${KINT_DEV_WORKTREE:-${KINT_DEPLOY_ROOT:-/root/workspaces/projects/clients/sanatory-avto/.deploy/kint-b24}/dev}"
if [ ! -d "$DEV_WORKTREE" ]; then
    echo "  SKIP: dev stand not present (CI)"
else
    if bash bin/promote-dev.sh --check >/tmp/kint-dev-sync.out 2>&1; then pass "dev stand matches main"; else echo "  $(tail -2 /tmp/kint-dev-sync.out | tr '\n' ' ')"; fail "dev stand lags main"; fi
fi

echo "-- 7/16 Dev and prod sources are identical --"
if [ ! -d "$DEV_WORKTREE" ]; then
    echo "  SKIP: dev stand not present (CI)"
else
    if bash bin/promote-dev.sh --manifest >/tmp/kint-manifest.out 2>&1; then pass "dev and prod sources identical"; else echo "  $(tail -2 /tmp/kint-manifest.out | tr '\n' ' ')"; fail "dev and prod sources differ"; fi
fi

# ── 8. Strict types: no PHP file may omit the declaration ────────────────────
echo "-- 8/16 declare(strict_types=1) --"
NOSTRICT=0
while IFS= read -r f; do
    grep -q 'declare(strict_types=1)' "$f" || { echo "  missing strict_types: $f"; NOSTRICT=$((NOSTRICT + 1)); }
done < <(find src bin demo -name '*.php' -type f 2>/dev/null; echo autoload.php)
if [ "$NOSTRICT" -eq 0 ]; then pass "strict_types in every file"; else fail "strict_types missing in $NOSTRICT file(s)"; fi

# ── 9. Forbidden constructs in production code ──────────────────────────────
echo "-- 9/16 forbidden constructs --"
BAD=0
for pat in 'var_dump(' 'print_r(' 'error_reporting(0)' 'die('; do
    raw_hits=$(grep -rnF "$pat" src bin demo --include='*.php')
    grep_status=$?
    case "$grep_status" in
        0)
            hits=$(printf '%s\n' "$raw_hits" | grep -v '^\s*//' || true)
            if [ -n "$hits" ]; then
                echo "  forbidden '$pat':"
                echo "$hits" | sed 's/^/    /'
                BAD=$((BAD + 1))
            fi
            ;;
        1) ;;
        2)
            echo "  error: grep failed while checking '$pat' (exit 2)"
            BAD=$((BAD + 1))
            ;;
    esac
done
# Empty catch blocks swallow errors (fail-fast rule).
EMPTY_CATCH=$(grep -rnE 'catch \([^)]*\) \{\s*\}' src bin demo --include='*.php' 2>/dev/null || true)
if [ -n "$EMPTY_CATCH" ]; then
    echo "  empty catch:"; echo "$EMPTY_CATCH" | sed 's/^/    /'; BAD=$((BAD + 1))
fi
if [ "$BAD" -eq 0 ]; then pass "no var_dump/die/error_reporting(0)/empty catch"; else fail "$BAD forbidden pattern group(s)"; fi

# ── 10. B24 method registry ──────────────────────────────────────────────
echo "-- 10/16 B24 method registry --"
if php bin/registry-check.php; then pass "B24 method registry matches code"; else fail "B24 method registry drift"; fi

# ── 11. Secrets: .env must never be tracked, and files must be scanned ─────────
echo "-- 11/16 secrets --"
if git ls-files --error-unmatch .env >/dev/null 2>&1; then
    fail ".env is tracked by git"
else
    pass ".env is not tracked"
fi
if grep -qE '^\.env$' .gitignore 2>/dev/null; then pass ".env in .gitignore"; else fail ".env not in .gitignore"; fi
if ! command -v gitleaks >/dev/null 2>&1; then
    pass "gitleaks not installed (skipped)"
elif ! GITLEAKS_VERSION=$(timeout 120 gitleaks version 2>&1) ||
    [[ ! "$GITLEAKS_VERSION" =~ ^v?([0-9]+)\.([0-9]+)\. ]]; then
    fail "gitleaks: could not determine version"
else
    GITLEAKS_MAJOR=${BASH_REMATCH[1]}
    GITLEAKS_MINOR=${BASH_REMATCH[2]}
    if (( GITLEAKS_MAJOR > 8 || (GITLEAKS_MAJOR == 8 && GITLEAKS_MINOR >= 19) )); then
        GITLEAKS_SCAN=(dir .)
    else
        GITLEAKS_SCAN=(detect --no-git --source .)
    fi

    GITLEAKS_OUTPUT=$(timeout 120 gitleaks "${GITLEAKS_SCAN[@]}" \
        --no-banner --redact --no-color --verbose --exit-code 42 2>&1)
    GITLEAKS_STATUS=$?
    case "$GITLEAKS_STATUS" in
        0) pass "gitleaks: no leaks in working tree" ;;
        42)
            GITLEAKS_COUNT=$(sed -nE 's/.*leaks found: ([0-9]+)[[:space:]]*$/\1/p' <<< "$GITLEAKS_OUTPUT")
            if [ -n "$GITLEAKS_COUNT" ]; then
                fail "gitleaks: $GITLEAKS_COUNT leak(s) in working tree"
            else
                fail "gitleaks: could not determine the number of leaks"
            fi
            awk '/^Finding:/ { report = 1 } report && ++lines <= 5' <<< "$GITLEAKS_OUTPUT"
            ;;
        124) fail "gitleaks: scan timed out after 120 seconds" ;;
        *) fail "gitleaks: scan failed (exit $GITLEAKS_STATUS)" ;;
    esac
fi

# ── 12. Test suites ──────────────────────────────────────────────────────────
echo "-- 12/16 test suites --"
run_suite() {
    local label="$1" file="$2" tail_re="$3"
    local out rc first_rc retried=""
    out=$(timeout 300 php -d memory_limit=1024M "$file" 2>&1)
    rc=$?
    if [ -z "$out" ]; then
        first_rc=$rc
        out=$(timeout 300 php -d memory_limit=1024M "$file" 2>&1)
        rc=$?
        if [ -z "$out" ]; then

exec
/bin/bash -lc "sed -n '240,460p' bin/check.sh; command -v python3; test "'! -e docs/agent-runs/tree-state.json && echo '"'state absent'" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 159ms:
        if [ -z "$out" ]; then
            echo "    attempt 1 rc=$first_rc; attempt 2 rc=$rc"
            fail "$label (no output twice)"
            return
        fi
        echo "    RETRIED $label: attempt 1 rc=$first_rc; attempt 2 rc=$rc"
        retried="RETRIED "
    fi
    if [ "$rc" -eq 0 ] && echo "$out" | grep -qE "$tail_re"; then
        pass "${retried}$label: $(echo "$out" | grep -oE '[0-9]+ checks?, [0-9]+ failures?|[0-9]+ passed, [0-9]+ failed[^=]*|ALL GREEN|passed' | tail -1)"
    else
        echo "$out" | tail -15 | sed 's/^/    /'
        fail "$label"
    fi
}
run_suite "sync"     tests/test_sync.php          'Results: [0-9]+ passed, 0 failed'
run_suite "smoke"    tests/test_smoke.php         'Results: [0-9]+ passed, 0 failed'
run_suite "policy"   tests/test_kint_readonly.php '0 failures'
run_suite "cli"      tests/test_cli.php           'passed'
run_suite "b24"      tests/test_b24.php           'All B24 transport tests passed\.'
run_suite "kint"     tests/test_kint.php          'failures=0'
run_suite "setup"    tests/test_setup.php         'All setup tests passed\.'
if [ "$FAST" -eq 0 ]; then
    run_suite "demo" tests/test_demo.php 'Results: [0-9]+ passed, 0 failed'
fi

# ── 13. Test discipline: no duplicate test files, no duplicate assertions ────
echo "-- 13/16 test discipline --"
# A fixed test suite. Adding a NINTH file is a decision, not a reflex: agents tend
# to clone a test file instead of extending it, which multiplies maintenance.
ALLOWED_TESTS="test_b24.php test_cli.php test_demo.php test_kint.php test_kint_readonly.php test_setup.php test_smoke.php test_sync.php"
DUP_FILES=0
while IFS= read -r f; do
    base=$(basename "$f")
    case " $ALLOWED_TESTS " in
        *" $base "*) ;;
        *) echo "  unexpected test file (extend an existing suite instead): $f"; DUP_FILES=$((DUP_FILES + 1));;
    esac
done < <(find tests -maxdepth 1 -name 'test_*.php' -type f | sort)
while IFS= read -r f; do
    echo "  suspicious duplicate-looking test file: $f"; DUP_FILES=$((DUP_FILES + 1))
done < <(find tests -maxdepth 1 -name 'test_*.php' -type f | grep -E '(_v[0-9]+\.php|_new\.php|_copy\.php|_old\.php|_2\.php|_[0-9]+\.php)$' || true)
if [ "$DUP_FILES" -eq 0 ]; then pass "test suite fixed, no clone markers"; else fail "$DUP_FILES duplicate/unauthorised test file(s)"; fi

DUPLABELS=$(grep -ohE "assert_[a-z]+\(\s*'[^']+'" tests/*.php 2>/dev/null \
    | sed -E "s/.*'([^']+)'/\1/" | sort | uniq -d || true)
if [ -z "$DUPLABELS" ]; then
    pass "no duplicated assertion labels"
else
    echo "  duplicated assertion labels:"; echo "$DUPLABELS" | sed 's/^/    /'
    fail "duplicated assertion labels"
fi

LINES=$(cat tests/*.php 2>/dev/null | wc -l)
if [ "$LINES" -le 9000 ]; then pass "test suite size $LINES lines (budget 9000)"; else fail "test suite $LINES lines over the 9000 budget — dedupe before adding"; fi

# ── 14. Git hygiene ──────────────────────────────────────────────────────────
echo "-- 14/16 git hygiene --"
if [ "${GITHUB_ACTIONS+x}" = "x" ]; then
    if [ -z "$GITHUB_HEAD_REF" ] || [ "$GITHUB_HEAD_REF" = "main" ] || [ "$GITHUB_HEAD_REF" = "master" ]; then
        fail "invalid PR head branch '$GITHUB_HEAD_REF' (branch + PR required)"
    else
        pass "PR from $GITHUB_HEAD_REF"
    fi
else
    BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo '?')
    if [ "$BRANCH" = "main" ] || [ "$BRANCH" = "master" ]; then
        if ! git diff --cached --quiet; then
            fail "committing directly on main (branch + PR required)"
        elif [ -z "$(git status --porcelain)" ]; then
            pass "on main, clean tree (read-only check)"
        else
            fail "committing directly on main (branch + PR required)"
        fi
    else
        pass "on branch $BRANCH (not main/master)"
    fi
fi
RELEASES_ROOT="${KINT_DEPLOY_ROOT:-/root/workspaces/projects/clients/sanatory-avto/.deploy/kint-b24}/releases"
MAIN_SHA=$(git rev-parse origin/main 2>/dev/null) || MAIN_SHA=''
if [ ! -f "$RELEASES_ROOT/current/RELEASE_SHA" ]; then
    fail "prod release behind origin/main"
    printf '  prod: missing RELEASE_SHA; origin/main: %s\n' "$MAIN_SHA"
else
    if PROD_SHA=$(sed 's/^[[:space:]]*//;s/[[:space:]]*$//' "$RELEASES_ROOT/current/RELEASE_SHA") &&
        [ -n "$PROD_SHA" ] && [ "$PROD_SHA" = "$MAIN_SHA" ]; then
        pass "prod release matches origin/main ($PROD_SHA)"
    else
        fail "prod release behind origin/main"
        printf '  prod: %s; origin/main: %s\n' "$PROD_SHA" "$MAIN_SHA"
    fi
fi
if git diff --cached --name-only 2>/dev/null | grep -qE '^\.env$'; then
    fail ".env staged for commit"
else
    pass "no .env in the index"
fi

# ── 15. Citation checker self-test ──────────────────────────────────────────
echo "-- 15/16 truth-gate self-test --"
if bash bin/truth-gate-test; then pass "truth-gate self-test"; else fail "truth-gate self-test"; fi

# ── 16. Acceptance passport citations ──────────────────────────────────────
echo "-- 16/16 passport truth-gate --"
if TRUTH_OUTPUT=$(bin/truth-gate docs/passport/*.md 2>&1); then
    pass "$TRUTH_OUTPUT"
else
    echo "$TRUTH_OUTPUT"
    fail "passport truth-gate"
fi

# ── Summary ─────────────────────────────────────────────────────────────────
echo
echo "== results =="
printf '%s\n' "${RESULTS[@]}"
echo
if [ "$FAILED" -gt 0 ]; then
    echo "GATE: FAILED ($FAILED check group(s) red)"
    exit 1
fi
echo "GATE: PASS"
exit 0
/usr/bin/python3
state absent

apply patch
patch: completed
/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/check.sh
/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/tree-guard
/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/tree-guard-test
diff --git a/bin/check.sh b/bin/check.sh
index b997032dc199c90725dc628948cdb8b492841821..7379553f562c4ebc4b9f8c2ff29c3d7995dba780
--- a/bin/check.sh
+++ b/bin/check.sh
@@ -315,6 +315,11 @@
         pass "on branch $BRANCH (not main/master)"
     fi
 fi
+if bin/tree-guard check && bash bin/tree-guard-test; then
+    pass "tree guard and self-test"
+else
+    fail "tree guard and self-test"
+fi
 RELEASES_ROOT="${KINT_DEPLOY_ROOT:-/root/workspaces/projects/clients/sanatory-avto/.deploy/kint-b24}/releases"
 MAIN_SHA=$(git rev-parse origin/main 2>/dev/null) || MAIN_SHA=''
 if [ ! -f "$RELEASES_ROOT/current/RELEASE_SHA" ]; then
diff --git a/bin/tree-guard b/bin/tree-guard
new file mode 100644
index 0000000000000000000000000000000000000000..08ea8c58cf0a9ef80290afa21bdae010f3fdf9c2
--- /dev/null
+++ b/bin/tree-guard
@@ -0,0 +1,54 @@
+#!/usr/bin/env bash
+set -euo pipefail
+exec python3 - "$@" <<'PY'
+import datetime
+import json
+import os
+from pathlib import Path
+import subprocess
+import sys
+
+
+def git(*args):
+    return subprocess.check_output(["git", *args], text=True).strip()
+
+
+args = sys.argv[1:]
+if args != ["check"] and args != ["claim"] and not (
+    len(args) == 3 and args[:2] == ["claim", "--owner"]
+):
+    sys.exit("Usage: tree-guard claim [--owner NAME] | check")
+
+try:
+    root = Path(git("rev-parse", "--show-toplevel"))
+    state_file = root / "docs/agent-runs/tree-state.json"
+    if args == ["check"] and not state_file.exists():
+        print("TREE: no state (skipped)")
+        sys.exit(0)
+
+    branch = git("rev-parse", "--abbrev-ref", "HEAD")
+    head = git("rev-parse", "HEAD")
+    session = os.environ.get("OPENCODE_SESSION_ID", "")
+    if args[0] == "claim":
+        owner = args[2] if len(args) == 3 else session or "unknown"
+        state = {
+            "branch": branch,
+            "head": head,
+            "owner": owner,
+            "at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
+        }
+        state_file.parent.mkdir(parents=True, exist_ok=True)
+        state_file.write_text(json.dumps(state) + "\n", encoding="utf-8")
+    else:
+        state = json.loads(state_file.read_text(encoding="utf-8"))
+        owner = state["owner"]
+        if state["branch"] != branch:
+            sys.exit(f"TREE: switched {state['branch']} -> {branch}")
+        if state["head"] != head:
+            sys.exit(f"TREE: moved {state['head'][:8]} -> {head[:8]}")
+        if owner and session and owner != session:
+            sys.exit(f"TREE: foreign owner {owner} != {session}")
+    print(f"TREE: ok branch={branch} head={head[:8]} owner={owner}")
+except (OSError, ValueError, KeyError, TypeError, subprocess.CalledProcessError) as error:
+    sys.exit(f"TREE: error: {error}")
+PY
diff --git a/bin/tree-guard-test b/bin/tree-guard-test
new file mode 100644
index 0000000000000000000000000000000000000000..82b9d3ce9719265f3c187d0f0c693ba0d961ac35
--- /dev/null
+++ b/bin/tree-guard-test
@@ -0,0 +1,35 @@
+#!/usr/bin/env bash
+set -euo pipefail
+GUARD="$(cd "$(dirname "$0")" && pwd)/tree-guard"
+TEMP_REPO=$(mktemp -d)
+trap 'rm -rf -- "$TEMP_REPO"' EXIT
+PASSED=0
+FAILED=0
+
+verify() {
+    local expected_rc="$1" expected="$2" output rc=0
+    output=$(OPENCODE_SESSION_ID="$3" "$GUARD" check 2>&1) || rc=$?
+    if [ "$rc" -eq "$expected_rc" ] && [[ "$output" == "$expected"* ]]; then
+        PASSED=$((PASSED + 1))
+    else
+        FAILED=$((FAILED + 1))
+        printf 'expected rc=%s %s; got rc=%s %s\n' "$expected_rc" "$expected" "$rc" "$output"
+    fi
+}
+
+cd "$TEMP_REPO"+git init -q --initial-branch=recorded
+git config user.name tree-guard-test
+git config user.email tree-guard-test@example.invalid
+git -c core.hooksPath=/dev/null commit -q --allow-empty -m initial
+"$GUARD" claim --owner a >/dev/null
+verify 0 'TREE: ok branch=recorded head=' a
+git -c core.hooksPath=/dev/null commit -q --allow-empty -m second
+verify 1 'TREE: moved ' a
+git switch -q -c foreign
+verify 1 'TREE: switched recorded -> foreign' a
+git switch -q recorded
+# Reclaim the current HEAD so ownership is checked after the movement case.
+"$GUARD" claim --owner a >/dev/null
+verify 1 'TREE: foreign owner a != b' b
+printf 'tree-guard-test: %s passed, %s failed\n' "$PASSED" "$FAILED"
+[ "$FAILED" -eq 0 ]

exec
/bin/bash -lc "sed -n '18,40p' bin/tree-guard-test; chmod +x bin/tree-guard bin/tree-guard-test; bash -n bin/tree-guard bin/tree-guard-test bin/check.sh" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 198ms:
}

cd "$TEMP_REPO"+git init -q --initial-branch=recorded
git config user.name tree-guard-test
git config user.email tree-guard-test@example.invalid
git -c core.hooksPath=/dev/null commit -q --allow-empty -m initial
"$GUARD" claim --owner a >/dev/null
verify 0 'TREE: ok branch=recorded head=' a
git -c core.hooksPath=/dev/null commit -q --allow-empty -m second
verify 1 'TREE: moved ' a
git switch -q -c foreign
verify 1 'TREE: switched recorded -> foreign' a
git switch -q recorded
# Reclaim the current HEAD so ownership is checked after the movement case.
"$GUARD" claim --owner a >/dev/null
verify 1 'TREE: foreign owner a != b' b
printf 'tree-guard-test: %s passed, %s failed\n' "$PASSED" "$FAILED"
[ "$FAILED" -eq 0 ]

apply patch
patch: completed
/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/tree-guard-test
diff --git a/bin/check.sh b/bin/check.sh
index b997032dc199c90725dc628948cdb8b492841821..7379553f562c4ebc4b9f8c2ff29c3d7995dba780
--- a/bin/check.sh
+++ b/bin/check.sh
@@ -315,6 +315,11 @@
         pass "on branch $BRANCH (not main/master)"
     fi
 fi
+if bin/tree-guard check && bash bin/tree-guard-test; then
+    pass "tree guard and self-test"
+else
+    fail "tree guard and self-test"
+fi
 RELEASES_ROOT="${KINT_DEPLOY_ROOT:-/root/workspaces/projects/clients/sanatory-avto/.deploy/kint-b24}/releases"
 MAIN_SHA=$(git rev-parse origin/main 2>/dev/null) || MAIN_SHA=''
 if [ ! -f "$RELEASES_ROOT/current/RELEASE_SHA" ]; then
diff --git a/bin/tree-guard b/bin/tree-guard
new file mode 100644
index 0000000000000000000000000000000000000000..08ea8c58cf0a9ef80290afa21bdae010f3fdf9c2
--- /dev/null
+++ b/bin/tree-guard
@@ -0,0 +1,54 @@
+#!/usr/bin/env bash
+set -euo pipefail
+exec python3 - "$@" <<'PY'
+import datetime
+import json
+import os
+from pathlib import Path
+import subprocess
+import sys
+
+
+def git(*args):
+    return subprocess.check_output(["git", *args], text=True).strip()
+
+
+args = sys.argv[1:]
+if args != ["check"] and args != ["claim"] and not (
+    len(args) == 3 and args[:2] == ["claim", "--owner"]
+):
+    sys.exit("Usage: tree-guard claim [--owner NAME] | check")
+
+try:
+    root = Path(git("rev-parse", "--show-toplevel"))
+    state_file = root / "docs/agent-runs/tree-state.json"
+    if args == ["check"] and not state_file.exists():
+        print("TREE: no state (skipped)")
+        sys.exit(0)
+
+    branch = git("rev-parse", "--abbrev-ref", "HEAD")
+    head = git("rev-parse", "HEAD")
+    session = os.environ.get("OPENCODE_SESSION_ID", "")
+    if args[0] == "claim":
+        owner = args[2] if len(args) == 3 else session or "unknown"
+        state = {
+            "branch": branch,
+            "head": head,
+            "owner": owner,
+            "at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
+        }
+        state_file.parent.mkdir(parents=True, exist_ok=True)
+        state_file.write_text(json.dumps(state) + "\n", encoding="utf-8")
+    else:
+        state = json.loads(state_file.read_text(encoding="utf-8"))
+        owner = state["owner"]
+        if state["branch"] != branch:
+            sys.exit(f"TREE: switched {state['branch']} -> {branch}")
+        if state["head"] != head:
+            sys.exit(f"TREE: moved {state['head'][:8]} -> {head[:8]}")
+        if owner and session and owner != session:
+            sys.exit(f"TREE: foreign owner {owner} != {session}")
+    print(f"TREE: ok branch={branch} head={head[:8]} owner={owner}")
+except (OSError, ValueError, KeyError, TypeError, subprocess.CalledProcessError) as error:
+    sys.exit(f"TREE: error: {error}")
+PY
diff --git a/bin/tree-guard-test b/bin/tree-guard-test
new file mode 100644
index 0000000000000000000000000000000000000000..5b0cf8bce36c33415a70b1be9fa310f26a6c6328
--- /dev/null
+++ b/bin/tree-guard-test
@@ -0,0 +1,36 @@
+#!/usr/bin/env bash
+set -euo pipefail
+GUARD="$(cd "$(dirname "$0")" && pwd)/tree-guard"
+TEMP_REPO=$(mktemp -d)
+trap 'rm -rf -- "$TEMP_REPO"' EXIT
+PASSED=0
+FAILED=0
+
+verify() {
+    local expected_rc="$1" expected="$2" output rc=0
+    output=$(OPENCODE_SESSION_ID="$3" "$GUARD" check 2>&1) || rc=$?
+    if [ "$rc" -eq "$expected_rc" ] && [[ "$output" == "$expected"* ]]; then
+        PASSED=$((PASSED + 1))
+    else
+        FAILED=$((FAILED + 1))
+        printf 'expected rc=%s %s; got rc=%s %s\n' "$expected_rc" "$expected" "$rc" "$output"
+    fi
+}
+
+cd "$TEMP_REPO"
+git init -q --initial-branch=recorded
+git config user.name tree-guard-test
+git config user.email tree-guard-test@example.invalid
+git -c core.hooksPath=/dev/null commit -q --allow-empty -m initial
+"$GUARD" claim --owner a >/dev/null
+verify 0 'TREE: ok branch=recorded head=' a
+git -c core.hooksPath=/dev/null commit -q --allow-empty -m second
+verify 1 'TREE: moved ' a
+git switch -q -c foreign
+verify 1 'TREE: switched recorded -> foreign' a
+git switch -q recorded
+# Reclaim the current HEAD so ownership is checked after the movement case.
+"$GUARD" claim --owner a >/dev/null
+verify 1 'TREE: foreign owner a != b' b
+printf 'tree-guard-test: %s passed, %s failed\n' "$PASSED" "$FAILED"
+[ "$FAILED" -eq 0 ]

exec
/bin/bash -lc "bash bin/tree-guard-test; bin/tree-guard check; bash -n bin/tree-guard bin/tree-guard-test bin/check.sh; git diff --check; bash bin/check.sh 2>&1 | grep -cE '"'^  (OK|FAIL)   tree'"'" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
exec
/bin/bash -lc 'git diff --stat; git status --short; test ! -e docs/agent-runs/tree-state.json && echo '"'state remains absent'" in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 181ms:
 AGENTS.md                                   | 1 +
 bin/check.sh                                | 5 +++++
 docs/agent-rules/kint/OPERATING-CONTRACT.md | 8 ++++++++
 3 files changed, 14 insertions(+)
 M AGENTS.md
 M bin/check.sh
 M docs/agent-rules/kint/OPERATING-CONTRACT.md
?? bin/tree-guard
?? bin/tree-guard-test
?? docs/agent-runs/2026-12-10/atoms/atom-architect-gaps.md
?? docs/agent-runs/2026-12-10/atoms/atom-branch-owner-rule.md
?? docs/agent-runs/2026-12-10/atoms/atom-tree-guard.md
?? docs/agent-runs/2026-12-10/atoms/batch3/
state remains absent

codex
Патч внесён в 3 разрешённых файла. Самотест: `4 passed, 0 failed`; проверка без состояния: `TREE: no state (skipped)`. Ожидаю завершения проверки строки `tree` в общем gate.

 succeeded in 25145ms:
tree-guard-test: 4 passed, 0 failed
TREE: no state (skipped)
1

exec
/bin/bash -lc "bash bin/tree-guard-test
printf 'self-test rc=%s\\n' \""'$?"
bin/tree-guard check
printf '"'guard rc=%s\\n' \""'$?"
bash -n bin/tree-guard bin/tree-guard-test bin/check.sh
printf '"'syntax rc=%s\\n' \""'$?"
git diff --check
printf '"'diff rc=%s\\n' \""'$?"' in /root/workspaces/projects/clients/sanatory-avto/kint-b24
 succeeded in 570ms:
tree-guard-test: 4 passed, 0 failed
self-test rc=0
TREE: no state (skipped)
guard rc=0
syntax rc=0
diff rc=0

codex
Реализовано. Изменены только `bin/tree-guard`, `bin/tree-guard-test`, `bin/check.sh`.

Проверки:

- Самотест: `tree-guard-test: 4 passed, 0 failed`, rc 0.
- Без состояния: `TREE: no state (skipped)`, rc 0.
- Подсчёт строки `tree` в gate: `1`, rc 0.
- Синтаксис Bash и `git diff --check`: rc 0.

Коммитов и переключений ветки рабочего репозитория не выполнял. Полный PASS общего gate этим подсчётом не подтверждается.

Дальнейшие шаги:
- Передать патч лиду для независимой проверки; выбор владельца не требуется.
tokens used
27,798
