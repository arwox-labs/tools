#!/usr/bin/env python3
"""Exercise the launch contract with isolated state and a fake model CLI."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import fcntl
import hashlib
import json
import os
from pathlib import Path
import shutil
import signal
import subprocess
import sys
import tempfile


BIN = Path(__file__).resolve().parents[1] / "bin"
EXPECTED_MODELS = {
    "plan": "gpt-6.2-astra",
    "critic": "gpt-6.2-astra",
    "designer": "gpt-6.2-astra",
    "explorer": "gpt-6-luna",
    "analyst": "gpt-6.2-astra",
    "builder": "gpt-6.2-sol",
    "tester": "gpt-6.2-sol",
    "verifier": "gpt-6.2-sol",
    "reviewer": "gpt-6.2-sol",
    "integrator": "gpt-6.2-sol",
    "reporter": "gpt-6-luna",
    "guard": "gpt-6.2-sol",
    "log-auditor": "gpt-6-luna",
}


class Fixture:
    def __init__(self, root):
        self.root = root
        self.commands = root / "bin"
        self.commands.mkdir()
        # Keep host CLIs and credential-related environment variables out of PATH/env.
        for name in ("awk", "bash", "cat", "date", "dirname", "python3", "sleep"):
            self.commands.joinpath(name).symlink_to(self.system_tool(name))
        self.model_marker = root / "model-started"
        self.env = {
            "PATH": str(self.commands),
            "HOME": str(root),
            "CODEX_HOME": str(root / "codex"),
            "TMPDIR": str(root),
            "LC_ALL": "C",
            "ATOM_ATTEMPTS_DIR": str(root / "attempts"),
            "ROADMAP_CHECK": str(BIN / "roadmap-check"),
            "MODEL_MARKER": str(self.model_marker),
        }
        self.stub("codex", 'printf "started\\n" >>"$MODEL_MARKER"\nexit 99\n')
        self.failures = 0

    @staticmethod
    def system_tool(name):
        path = shutil.which(name, path=os.defpath)
        if path is None:
            raise RuntimeError(f"missing system command {name}")
        return path

    def stub(self, name, body):
        path = self.commands / name
        path.write_text("#!/bin/bash\nset -eu\n" + body, encoding="utf-8")
        path.chmod(0o700)

    def run(self, tool, *args, timeout=3):
        command = [str(self.commands / "bash"), str(BIN / tool), *map(str, args)]
        with subprocess.Popen(
            command, cwd=self.root, env=self.env, stdout=subprocess.PIPE,
            stderr=subprocess.PIPE, text=True, encoding="utf-8",
            errors="replace", start_new_session=True,
        ) as process:
            try:
                stdout, stderr = process.communicate(timeout=timeout)
            except subprocess.TimeoutExpired as error:
                try:
                    os.killpg(process.pid, signal.SIGKILL)
                except ProcessLookupError:
                    pass
                raise RuntimeError(f"{tool} exceeded the {timeout}s test deadline") from error
        return subprocess.CompletedProcess(command, process.returncode, stdout, stderr)

    def expect(self, condition, message):
        if not condition:
            self.failures += 1
            print(f"FAIL: {message}", file=sys.stderr)

    def expect_exit(self, result, expected, probe):
        self.expect(
            result.returncode == expected,
            f"{probe}: expected exit {expected}, got {result.returncode} "
            f"(stdout={result.stdout.strip()!r}, stderr={result.stderr.strip()!r})",
        )


def budget(fixture):
    operation = "launch-contract-operation"

    def record(result, note, *args):
        return fixture.run("atom-attempts", "record", "--op", operation,
                           "--result", result, "--note", note, *args)

    def check():
        return fixture.run("atom-attempts", "check", "--op", operation)

    def reserve(**kwargs):
        return fixture.run("atom-attempts", "reserve", "--op", operation, **kwargs)

    fixture.expect_exit(record("fail", "first atom"), 0, "record failure 1")
    fixture.expect_exit(check(), 0, "check after failure 1")
    with ThreadPoolExecutor(max_workers=2) as pool:
        reservations = [pool.submit(reserve) for _ in range(2)]
        outcomes = sorted((reservation.result() for reservation in reservations),
                          key=lambda result: result.returncode)
    fixture.expect([result.returncode for result in outcomes] == [0, 3],
                   "concurrent reservations must admit exactly one attempt")
    reservation_id = outcomes[0].stdout.strip()
    fixture.expect(bool(reservation_id), "reservation must return an ID")
    fixture.expect_exit(check(), 3, "check with an outstanding reservation")
    fixture.expect_exit(record("fail", "wrong ID", "--id", "unknown"), 1,
                        "refuse completion with an unknown ID")
    fixture.expect_exit(record("ok", "successful recovery", "--id", reservation_id), 0,
                        "complete reservation successfully")
    fixture.expect_exit(record("fail", "duplicate", "--id", reservation_id), 1,
                        "refuse duplicate completion")
    fixture.expect(check().stdout.strip() == "ATTEMPTS: 1", "success must retain failure 1")

    second = reserve()
    fixture.expect_exit(second, 0, "reserve after successful completion")
    fixture.expect_exit(record("fail", "renamed atom", "--id", second.stdout.strip()), 0,
                        "record failure 2")
    fixture.expect_exit(check(), 3, "check after failure 2")
    fixture.expect_exit(record("ok", "legacy success"), 0, "record ok")
    fixture.expect_exit(check(), 3, "check after ok")
    fixture.expect_exit(reserve(), 3, "refuse reservation at limit")
    fixture.expect_exit(record("fail", "third atom"), 3, "refuse failure 3")

    key = hashlib.sha1(operation.encode("utf-8")).hexdigest()[:12]
    directory = Path(fixture.env["ATOM_ATTEMPTS_DIR"])
    with (directory / f"{key}.json").open(encoding="utf-8") as source:
        records = json.load(source)["records"]
    fixture.expect(records[-1].get("rc") == 3, "refused reservation must be recorded with rc=3")
    with (directory / f"{key}.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        timed_out = reserve(timeout=7)
    fixture.expect_exit(timed_out, 1, "lock timeout")
    fixture.expect("operation lock timed out after 5s" in timed_out.stderr,
                   "lock contention must report the timeout")

    listing = fixture.run("atom-attempts", "list")
    fixture.expect_exit(listing, 0, "list attempts")
    fixture.expect(listing.stdout.splitlines() == [f"2 ok {operation}"],
                   f"refused attempt changed the history: {listing.stdout.strip()!r}")


def role(fixture):
    listing = fixture.run("codex-role", "--list")
    fixture.expect_exit(listing, 0, "list roles")
    rows = [line.split() for line in listing.stdout.splitlines() if line.strip()]
    models = {row[0]: row[1] for row in rows if len(row) >= 2}
    fixture.expect(len(rows) == len(EXPECTED_MODELS) and models == EXPECTED_MODELS,
                   f"expected 13 roles with models {EXPECTED_MODELS!r}, got {rows!r}")

    empty = fixture.root / "empty-roadmap.md"
    empty.write_text("## Roadmap\n", encoding="utf-8")
    absent = fixture.root / "absent.md"
    options = ("--project", fixture.root, "--out", fixture.root / "reports")
    fixture.expect_exit(fixture.run("codex-role", "unknown-role", empty, *options),
                        2, "unknown role")
    fixture.expect_exit(fixture.run("codex-role", "tester", absent, *options),
                        2, "missing atom file")
    result = fixture.run("codex-role", "tester", empty, *options)
    fixture.expect_exit(result, 2, "empty roadmap")
    fixture.expect("reason=no-roadmap" in result.stderr.split(),
                   f"empty roadmap reason missing from stderr: {result.stderr.strip()!r}")
    fixture.expect(not fixture.model_marker.exists(), "invalid role input started the model stub")


def direct_timeout(fixture):
    atom = fixture.root / "timeout.md"
    atom.write_text("## Roadmap\n- [ ] Start fixture\n- [ ] Observe timeout\n", encoding="utf-8")
    fixture.env["SYSTEM_TIMEOUT"] = fixture.system_tool("timeout")
    fixture.stub("codex", 'printf "started\\n" >>"$MODEL_MARKER"\nexec sleep 2\n')
    # Shorten the profile's timeout while keeping GNU timeout's exit semantics.
    fixture.stub("timeout", 'shift\nexec "$SYSTEM_TIMEOUT" --foreground -k 0.1s 0.5s "$@"\n')
    result = fixture.run("codex-opencode", atom, "--project", fixture.root)
    fixture.expect_exit(result, 124, "direct wrapper timeout")
    starts = fixture.model_marker.read_text().splitlines() if fixture.model_marker.exists() else []
    fixture.expect(starts == ["started"], f"expected 1 model stub start, got {starts!r}")
    fixture.expect(
        any(line.startswith("RUNNER ") and {"profile=opencode", "rc=124"} <= set(line.split())
            for line in result.stdout.splitlines()),
        f"missing timeout outcome in wrapper output: {result.stdout.strip()!r}",
    )


def main():
    probes = {"budget": budget, "role": role, "direct-timeout": direct_timeout}
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("probe", choices=probes)
    selected = parser.parse_args().probe
    try:
        with tempfile.TemporaryDirectory(prefix="launch-contract-", dir="/tmp") as directory:
            fixture = Fixture(Path(directory))
            probes[selected](fixture)
            status = int(fixture.failures > 0)
    except (OSError, RuntimeError) as error:
        print(f"FAIL: {error}", file=sys.stderr)
        status = 1
    print(f"{selected}: exit {status}")
    return status


if __name__ == "__main__":
    sys.exit(main())
