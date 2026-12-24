import hashlib
import json
import os
import re
import runpy
import stat
import subprocess
import sys
from pathlib import Path


root = Path(sys.argv[1])
runner_dir = Path(sys.argv[2])
tools = Path("/root/workspaces/tools/bin")
sys.path.insert(0, str(tools))
from _project_init import rc_for

result = {
    "schema_version": 1,
    "rules_version": "project-init-v2",
    "mode": "UPGRADE",
    "root_path": str(root),
    "root_id": hashlib.sha1(os.fsencode(root)).hexdigest(),
    "input_fingerprint": None,
    "verdict": "ERROR",
    "state": "unknown",
    "reasons": [],
    "coverage": {"complete": False, "unknown": [
        "Project tree and nested rules",
        "Passport and architecture contents",
        "Stack manifests and command behavior",
        "Semantic conflicts outside typed local rules",
    ]},
    "items": [],
}
inputs = {}


def report_digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()


def compact_json(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def digest(value):
    return hashlib.sha256(compact_json(value).encode("utf-8")).hexdigest()


def emit(code=0, error=None):
    if error is not None:
        result["error"] = error
    print(json.dumps(result, sort_keys=True))
    sys.exit(code)


def project_stat(name, regular=False):
    # Check each component because both helper commands follow symlinks.
    relative = Path(name)
    if relative.is_absolute() or ".." in relative.parts or not relative.parts:
        raise ValueError("unscoped path")
    current = root
    for part in relative.parts:
        current = current / part
        try:
            info = current.lstat()
        except (FileNotFoundError, NotADirectoryError):
            return None
        if stat.S_ISLNK(info.st_mode):
            raise ValueError("symlink input")
    if regular and (not stat.S_ISREG(info.st_mode) or info.st_nlink != 1):
        raise ValueError("unsafe file input")
    return info


def read_input(name):
    if project_stat(name, regular=True) is None:
        inputs[name] = None
        return ""
    with open(root / name, "rb") as stream:
        data = stream.read()
    inputs[name] = hashlib.sha256(data).hexdigest()
    return data.decode("utf-8")


def inspect_document(name):
    info = project_stat(name, regular=True)
    inputs[name] = None if info is None else [info.st_size, info.st_mtime_ns]
    return info is not None and info.st_size > 0


def call(tool, option):
    return subprocess.run(
        [str(tools / tool), option, str(root)], capture_output=True, text=True,
        cwd=tools, env={"PATH": os.defpath, "PYTHONDONTWRITEBYTECODE": "1",
                        "PYTHONNOUSERSITE": "1", "LC_ALL": "C.UTF-8"},
        timeout=30,
    )


def item(category, path, fact, source, change, acceptance, required=True):
    entry = {
        "id": report_digest([category, path, fact]),
        "category": category, "priority": "P0", "required": required,
        "path": path, "fact": fact, "source": source, "proposed_change": change,
        "risk": "An unverified edit can misstate the project's configuration.",
        "acceptance": acceptance,
    }
    result["items"].append(entry)
    return entry


def inspect_starters(stack, ready):
    composer = read_input("composer.json")
    pyproject = read_input("pyproject.toml")
    requirements = read_input("requirements.txt")
    package = read_input("package.json")
    index = project_stat("index.html")
    inputs["index.html"] = index is not None and stat.S_ISREG(index.st_mode)

    proposals = []
    for dependency, key, kind in (
        ("laravel/framework", "laravel", "Laravel"),
        ("symfony/framework-bundle", "existing-symfony", "Existing Symfony"),
        ("slim/slim", "slim", "Slim"),
    ):
        if dependency in composer:
            proposals.append(("composer.json", key, kind))
            break

    python_paths = ("pyproject.toml", "requirements.txt")
    if any(inputs[path] is not None for path in python_paths):
        dependencies = f"{pyproject}\n{requirements}".lower()
        key, kind = "python-package", "Python package"
        if "fastapi" in dependencies:
            key, kind = "fastapi", "FastAPI"
        elif "django" in dependencies:
            key, kind = "django", "Django"
        elif re.search(r"scikit-learn|torch|tensorflow|pandas", dependencies):
            key, kind = "ml-data", "ML or data"
        path = next(path for path in python_paths if inputs[path] is not None)
        proposals.append((path, key, kind))

    if inputs["package.json"] is not None:
        try:
            manifest = json.loads(package)
        except json.JSONDecodeError:
            dependencies = package.lower()
        else:
            dependencies = set()
            if isinstance(manifest, dict):
                for section in ("dependencies", "devDependencies", "peerDependencies", "optionalDependencies"):
                    declared = manifest.get(section)
                    if isinstance(declared, dict):
                        dependencies.update(declared)
        key, kind = "node", "Node.js"
        for dependency, framework_key, framework_kind in (
            ("next", "nextjs", "Next.js"),
            ("@nestjs/core", "nestjs", "NestJS"),
            ("vue", "vue", "Vue"),
            ("@angular/core", "angular", "Angular"),
            ("astro", "astro", "Astro"),
            ("@sveltejs/kit", "sveltekit", "SvelteKit"),
        ):
            if dependency in dependencies:
                key, kind = framework_key, framework_kind
                break
        proposals.append(("package.json", key, kind))

    if inputs["index.html"] and all(
        inputs[path] is None for path in ("composer.json", *python_paths, "package.json")
    ):
        proposals.append(("index.html", "html5-boilerplate", "HTML5 Boilerplate"))

    product_files = [path for path in ("composer.json", *python_paths, "package.json")
                     if inputs[path] is not None]
    if index is not None:
        product_files.append("index.html")
    if not product_files and ready:
        service_starters = {
            "fastapi": "FastAPI",
            "laravel": "Laravel",
            "html5-boilerplate": "HTML5 Boilerplate",
        }
        if (isinstance(stack, list) and len(stack) == 1
                and isinstance(stack[0], str) and stack[0] in service_starters):
            proposals.append((init_name, stack[0], service_starters[stack[0]]))
        else:
            status = "AMBIGUOUS" if isinstance(stack, list) and len(stack) > 1 else "UNVERIFIED"
            entry = item(
                "starter", init_name, "The stack does not identify a single pinned starter.",
                f"{init_name}#stack", "Confirm one exact starter key.",
                "The stack contains one supported key.", required=False,
            )
            entry.update(plan_id=None, starter={"key": None, "apply_status": f"{status}: preview only"})

    official_sources = {
        "laravel": "https://laravel.com/docs/installation",
        "existing-symfony": "https://symfony.com/doc/current/setup.html",
        "slim": "https://www.slimframework.com/docs/v4/",
        "django": "https://github.com/cookiecutter/cookiecutter-django",
        "fastapi": "https://fastapi.tiangolo.com/project-generation/",
        "nextjs": "https://nextjs.org/docs/app/api-reference/cli/create-next-app",
        "vite": "https://vite.dev/guide/",
        "vue": "https://vuejs.org/guide/quick-start.html",
        "angular": "https://angular.dev/cli/new",
        "nestjs": "https://docs.nestjs.com/cli/usages",
        "astro": "https://docs.astro.build/en/install-and-setup/",
        "sveltekit": "https://svelte.dev/docs/kit/creating-a-project",
        "node": "https://nodejs.org/",
        "go": "https://github.com/Melkeydev/go-blueprint",
        "html5-boilerplate": "https://github.com/h5bp/html5-boilerplate",
        "python-package": "https://github.com/audreyfeldroy/cookiecutter-pypackage",
        "ml-data": "https://github.com/drivendataorg/cookiecutter-data-science",
    }
    guidance = {
        "existing-symfony": " Preserve the existing Symfony project and do not re-scaffold it.",
        "ml-data": " Keep HTTP out of the proposal unless the product requires it.",
        "html5-boilerplate": " Preserve index.html. Consider this starter only for an empty project.",
    }
    if not proposals:
        return
    # Share allowlist validation and the snapshot path checks with apply.
    apply_helpers = runpy.run_path(str(runner_dir / "project-init-apply"))
    allowlist = runner_dir / "project-init-starters.json"
    snapshot_sha256 = None
    for path, key, kind in proposals:
        entry = item(
            category="starter", path=path, required=False,
            fact=(f"Declared {kind}." if path == init_name else f"Detected {kind}. Fits product: yes.")
                 + " Allowed in init: no "
                 "(init forbids app code, dependency install and scripts; preview only).",
            source=f"references/ready-solutions.md#{key}",
            change="Preview only. Do not download, write, install dependencies, or run commands."
                   + (guidance.get(key, "") if path != init_name else "")
                   + " Verify the source, version, date, and file list. Apply any changes separately "
                     "after explicit approval and consent.",
            acceptance="Zero downloads, writes, installs, and command executions in the preview. "
                       "Any separately applied changes match the approved source, version, date, and file list.",
        )
        entry["plan_id"] = None
        entry["starter"] = {
            "key": key,
            "candidate": kind,
            "purpose": "preview candidate for detected stack",
            "target": str(root),
            "official_source_url": official_sources[key],
            "version": "pin exact official release; Django 2026.9.8" if key == "django"
                       else "pin exact official release",
            "checked": "2026-12-23",
            "created_paths": "resolved from verified archive manifest before separate apply; "
                             "none created in preview",
            "network": "official archive download required for apply; preview performs no network",
            "rollback": "restore pre-apply snapshot on failure; preserve existing files; "
                        "retry only after complete rollback",
            "apply_status": "UNVERIFIED: no pinned archive checksum and manifest; preview only",
        }
        try:
            pinned = apply_helpers["load_entry"](allowlist, key)
        except apply_helpers["Refusal"]:
            continue
        entry["starter"]["apply_status"] = "UNVERIFIED: project content prevents a pinned plan; preview only"
        if snapshot_sha256 is None:
            fd = os.open(root, apply_helpers["DIR"])
            try:
                entries = apply_helpers["service_snapshot"](fd, product_files)
            except apply_helpers["Refusal"]:
                continue
            finally:
                os.close(fd)
            snapshot_sha256 = apply_helpers["snapshot_hash"](entries)
        manifest_sha256 = digest(pinned["manifest"])
        entry["plan_id"] = digest({
            "root": str(root),
            "root_id": hashlib.sha1(str(root).encode()).hexdigest(),
            "starter": key,
            "version": pinned["version"],
            "archive_sha256": pinned["archive_sha256"],
            "manifest_sha256": manifest_sha256,
            "checked": pinned["checked"],
            "snapshot_sha256": snapshot_sha256,
        })
        entry["starter"].update(
            version=pinned["version"],
            release_url=pinned["release_url"],
            archive_url=pinned["archive_url"],
            archive_sha256=pinned["archive_sha256"],
            manifest_sha256=manifest_sha256,
            checked=pinned["checked"],
            created_paths=[record["path"] for record in pinned["manifest"]],
            apply_status="PINNED: exact version, archive checksum and manifest verified",
        )


def inspect_rules(agents, contract_text, version):
    blocks = 0
    records = {}
    version_conflicts = []
    active = False
    fence = None
    in_comment = False
    for number, line in enumerate(agents.splitlines(), 1):
        if in_comment or line.lstrip().startswith("<!--"):
            in_comment = "-->" not in line
            continue
        marker = re.match(r"^ {0,3}(`{3,}|~{3,})(.*)$", line)
        if fence:
            if marker and marker[1].startswith(fence) and not marker[2].strip():
                fence = None
            continue
        if marker:
            fence = marker[1]
            continue
        if re.match(r"^ {0,3}#{1,2}(?:[ \t]|$)", line):
            active = bool(re.match(r"^ {0,3}##[ \t]+Local rules\b", line))
            if active:
                blocks += 1
                heading_version = re.search(r"\(contract v(\d+)\)\s*$", line)
                if version and heading_version and heading_version[1] != version:
                    version_conflicts.append(str(number))
        if active and (record := re.fullmatch(r"- (global|stack|patterns|check|never-copy):\s*(.*?)\s*", line)):
            field, value = record.groups()
            records.setdefault(field, []).append((number, value))
            if field == "global" and version and not value.endswith(f"@{version}"):
                version_conflicts.append(str(number))
    if blocks > 1:
        item("rule_duplicate", "AGENTS.md", f"Found {blocks} Local rules sections.", "AGENTS.md",
             "Consolidate the local records into one section.", "Exactly one Local rules section remains.")
    if version_conflicts:
        item("rule_conflict", "AGENTS.md", "Local rules reference a different or unspecified contract version.",
             "AGENTS.md lines " + ", ".join(version_conflicts), "Align the local rules with the current contract.",
             "The heading and global reference both name the current contract version.")
    for field, entries in sorted(records.items()):
        distinct = {value for _, value in entries}
        conflict = len(distinct) > 1 and field in {"global", "stack", "patterns"}
        if conflict or len(distinct) < len(entries):
            item("rule_conflict" if conflict else "rule_duplicate", "AGENTS.md",
                 f"{field} records {'disagree' if conflict else 'repeat'}.",
                 "AGENTS.md lines " + ", ".join(str(number) for number, _ in entries),
                 "Reconcile the records using confirmed project facts." if conflict else "Remove repeated records.",
                 f"The surviving {field} records are consistent and unique.")
    global_lines = {line for line in contract_text.splitlines() if len(line.split()) >= 12}
    copied = [str(n) for n, line in enumerate(agents.splitlines(), 1) if line in global_lines]
    if copied:
        item("rule_duplicate", "AGENTS.md", "Local rules repeat global contract text.",
             "AGENTS.md lines " + ", ".join(copied), "Reference the shared contract.",
             "The listed global rules are referenced once.")


init_name = ".agent/init.json"
passport = "docs/passport/init.md"
architecture = "docs/architecture.md"
agents_name = "AGENTS.md"
reason_details = {
    "init_off": (".agent/init.off", "The project has opted out."),
    "invalid_desired_state": (".agent/project-init.json", "Desired-state metadata is invalid."),
    "missing_init_json": (init_name, "The initialization flag is absent."),
    "missing:files": (init_name, "The files field must be an array of paths."),
    "corrupt_init_json": (init_name, "The flag is unreadable or lacks required fields."),
    "missing_listed_file": (init_name, "A path recorded in the flag is missing."),
    "missing_agents_md": (agents_name, "Project instructions are missing."),
    "agents_too_long": (agents_name, "Project instructions exceed their configured line limit."),
    "contract_unreadable": (agents_name, "The indexed contract could not be read."),
    "index_missing_rules": (agents_name, "The index omits required contract rules."),
    "missing_or_empty_passport": (passport, "The initialization passport is missing or empty."),
}

try:
    # Import the installed helper without running its CLI or enabling bytecode writes.
    flag = runpy.run_path(str(tools / "init-flag"))
    contract = flag["CONTRACT_FILE"]
    if contract.resolve() != contract:
        raise ValueError("redirected shared contract")
    current = flag["contract_version"]()
    contract_text = contract.read_text(encoding="utf-8") if current else ""
    inputs["shared_contract"] = report_digest(contract_text)

    off = project_stat(".agent/init.off") is not None
    try:
        init = json.loads(read_input(init_name))
    except (UnicodeError, json.JSONDecodeError):
        init = None
    init = init if isinstance(init, dict) else {}
    recorded = init.get("contract")
    stale = recorded is not None and current is not None and str(recorded) != current
    if not off:
        try:
            read_input(".agent/project-init.json")
        except UnicodeError:
            pass  # The checker reports invalid desired state.
        agents = read_input(agents_name)
        link = re.search(r"(?m)^Полный контракт:\s*(.*?)\s*$", agents)
        if link:
            target = link[1].split(maxsplit=1)
            if not target or Path(target[0].strip("`").rstrip(".,;")) != contract:
                raise ValueError("unapproved checker contract path")
        listed = init.get("files")
        if isinstance(listed, list) and all(isinstance(name, str) for name in listed):
            inputs["listed_files"] = [(name, project_stat(name) is not None) for name in listed]
        evidence = {
            agents_name: bool(agents.strip()),
            passport: inspect_document(passport),
            architecture: inspect_document(architecture),
        }

    checked = call("project-init-check", "--status-json")
    flag_check = call("init-flag", "check")
    status = json.loads(checked.stdout)
    verdict, reasons = status["verdict"], status["reasons"]
    if (checked.returncode != rc_for(verdict) or verdict == "ERROR"
            or not isinstance(reasons, list)
            or any(not isinstance(reason, str) or reason not in reason_details for reason in reasons)):
        raise ValueError("invalid checker response")
    missing = "missing_init_json" in reasons
    if off:
        expected = "OFF" if reasons == ["init_off"] else "ERROR"
    elif "init_off" in reasons:
        expected = "ERROR"
    elif "invalid_desired_state" in reasons:
        expected = "INVALID"
    elif "missing:files" in reasons:
        expected = "NEEDS"
    elif set(reasons) & {"corrupt_init_json", "agents_too_long", "index_missing_rules", "contract_unreadable"}:
        expected = "CONFLICT"
    else:
        expected = "NEEDS" if reasons else "READY"
    if stale:
        state, state_rc = "resync", 11
    elif missing:
        state, state_rc = "missing", 10
    else:
        state, state_rc = verdict.lower(), 0
    if (verdict != expected or missing != (not off and inputs[init_name] is None)
            or (flag_check.stdout, flag_check.returncode) != (f"STATE={state}\n", state_rc)):
        raise ValueError("checker and init-flag disagree")
except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError):
    emit(5, "error")

result.update(verdict=verdict, state=state, reasons=reasons)
result["input_fingerprint"] = report_digest([str(root), inputs, verdict, state, reasons])
if verdict in {"OFF", "INVALID", "CONFLICT"}:
    emit(rc_for(verdict), verdict.lower())
if state == "missing":
    emit(10, "missing_init")

recorded_version = str(init.get("version") if recorded is None else recorded)
if stale or current is None or recorded is None:
    if not re.fullmatch(r"[0-9]+", recorded_version):
        recorded_version = "unknown"
    item("contract", init_name,
         f"Recorded contract version: {recorded_version}; current: {current or 'unknown'}.",
         ".agent/init.json#contract and shared init contract",
         "Confirm the current version and synchronize the flag in FULL.",
         "The flag records the verified current contract version.", required=stale)
for reason in dict.fromkeys(reasons):
    path, fact = reason_details[reason]
    item("checker_reason", path, fact, f"project-init-check:{reason}",
         "Review and resolve the reported gap.", f"The checker clears {reason}.")
for path, present in evidence.items():
    item("required_evidence", path,
         "Document evidence is present." if present else "Document evidence is absent or empty.",
         path, "Verify the document against project facts." if present else "Record the required project facts.",
         "A nonempty document records verified project facts.", required=not present)
stack = init.get("stack")
stack_present = (isinstance(stack, list) and bool(stack)
                 and all(isinstance(value, str) and value.strip()
                         and value.strip() != "pending-decision" for value in stack))
item("required_evidence", init_name,
     "A stack is recorded." if stack_present else "A usable stack declaration is missing.",
     ".agent/init.json#stack", "Confirm the declaration against project manifests.",
     "Recorded technologies agree with the manifests.", required=not stack_present)
inspect_rules(agents, contract_text, current)
try:
    inspect_starters(stack, verdict == "READY")
except (OSError, ValueError):
    result.update(verdict="ERROR", input_fingerprint=None)
    emit(5, "error")
result["coverage"]["unknown"][2] = "Stack compatibility and command behavior"
result["input_fingerprint"] = report_digest([str(root), inputs, verdict, state, reasons])
emit(0)
