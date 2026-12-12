#!/usr/bin/env bash
set -euo pipefail

python3 - "${BASH_SOURCE[0]%/*}/../bin/session-janitor" <<'PY'
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import time

janitor = Path(sys.argv[1]).resolve()
scratch = janitor.parents[1] / ".agent-work"
passed = failed = 0


def check(label, actual, expected):
    global passed, failed
    if actual == expected:
        passed += 1
    else:
        failed += 1
        print(f"FAIL {label}: expected {expected!r}, got {actual!r}", file=sys.stderr)


with tempfile.TemporaryDirectory(prefix="janitor-receipt-", dir=scratch if scratch.is_dir() else None) as temp:
    fixture = Path(temp)
    commands = fixture / "bin"
    commands.mkdir()
    # No inherited PATH, user configuration, real OpenCode, Git, or process lookup.
    for name in ("bash", "date", "dirname", "jq", "mkdir", "python3", "tee", "timeout"):
        executable = shutil.which(name)
        if executable is None:
            print(f"FAIL missing test dependency: {name}", file=sys.stderr)
            print("janitor-receipt: 0 passed, 1 failed")
            sys.exit(1)
        (commands / name).symlink_to(Path(executable).resolve())
    mock = commands / "opencode"
    mock.write_text(r'''#!/bin/bash
set -eu
printf '%s\n' "$*" >> "$FIXTURE/calls"
case "$*" in
  'api GET /api/session')
    if [[ -e $FIXTURE/requested ]]; then
      printf '%s\n' '{"data":[]}'
    else
      IFS= read -r response < "$FIXTURE/sessions.json"
      printf '%s\n' "$response"
    fi ;;
  'api DELETE /api/session/ses_fresh')
    [[ $SCENARIO == ambiguous && ! -e $FIXTURE/requested ]] || exit 99
    : > "$FIXTURE/requested"
    printf '%s\n' undefined ;;
  *) exit 99 ;;
esac
''')
    (commands / "git").write_text(r'''#!/bin/bash
[[ $# == 4 && $1 == -C && $2 == "$FIXTURE" && $3 == rev-parse && $4 == --show-toplevel ]] || exit 99
printf '%s\n' "$FIXTURE"
''')
    (commands / "pgrep").write_text('''#!/bin/bash
printf '%s\n' 'unexpected process lookup' >> "$FIXTURE/calls"
exit 1
''')
    (commands / "sleep").write_text('''#!/bin/bash
printf 'sleep %s\n' "$*" >> "$FIXTURE/calls"
[[ $SCENARIO == audit && $# == 1 && $1 == infinity ]]
''')
    for name in ("opencode", "git", "pgrep", "sleep"):
        (commands / name).chmod(0o700)

    activity = int(time.time()) - 3600
    day = time.strftime("%Y-%m-%d", time.gmtime(activity))
    receipts = fixture / ".agent-work" / "agent-runs" / day
    receipts.mkdir(parents=True)
    entries = []
    for name in ("fresh", "expired", "corrupted"):
        part = receipts / f"{name}.jsonl"
        part.write_bytes(b"{}\n")
        digest = hashlib.sha256(part.read_bytes()).hexdigest()
        if name == "corrupted":
            part.write_bytes(b'{"changed":true}\n')
        modified = activity - 1 if name == "expired" else activity + 1
        os.utime(part, (modified, modified))
        entries.append({"session": f"ses_{name}", "file": f"{day}/{part.name}", "sha256": digest})
    manifest = receipts / "manifest.json"
    manifest.write_text(json.dumps(entries))
    os.utime(manifest, (activity + 1, activity + 1))

    rejected = ("expired", "corrupted", "absent")
    sessions = [
        {"id": f"ses_{name}", "parentID": "ses_fixture_parent", "directory": temp,
         "time": {"created": activity * 1000, "updated": activity * 1000}}
        for name in ("fresh", *rejected)
    ]
    (fixture / "sessions.json").write_text(json.dumps({"data": sessions}) + "\n")

    for scenario, args in (("dry-run", ["--dry-run"]), ("audit", []), ("ambiguous", [])):
        trace = fixture / "calls"
        trace.write_text("")
        result = subprocess.run(
            [commands / "bash", janitor, *args], cwd=fixture, text=True, capture_output=True,
            env={"PATH": str(commands), "HOME": temp, "LOG": str(fixture / "janitor.log"),
                 "FIXTURE": temp, "SCENARIO": scenario, "SESSION_JANITOR_AUDIT": str(int(scenario == "audit"))},
        )
        check(f"{scenario} exit", (result.returncode, result.stderr), (0, ""))
        messages = [line.partition("] ")[2] for line in result.stdout.splitlines()]
        check(f"{scenario} rejected receipts", [m for m in messages if m.startswith("skip no-receipt ")],
              [f"skip no-receipt ses_{name}" for name in rejected])

        expected_calls = ["api GET /api/session"]
        if scenario in ("dry-run", "audit"):
            check(f"{scenario} only fresh receipt is eligible",
                  [m.split()[1] for m in messages if m.startswith("would-remove ")], ["ses_fresh"])
            if scenario == "audit":
                expected_calls.append("sleep infinity")
        else:
            expected_calls.extend(("api DELETE /api/session/ses_fresh", "api GET /api/session"))
            check("undefined reply is resolved by reread",
                  "skip absent-or-ineligible ses_fresh after unknown DELETE result" in messages, True)
        check(f"{scenario} API trace", trace.read_text().splitlines(), expected_calls)

print(f"janitor-receipt: {passed} passed, {failed} failed")
sys.exit(int(failed != 0))
PY
