# Extending project-init

General rule for each recipe: specify the declaration point, consumer, verdict handling, portfolio priority, and boundary test. Do not fix the number of files to be changed in advance. The shared declarative point is `/root/workspaces/tools/bin/_project_init.py`.

This guide applies to project-init skill `version: 5.0`.

## Check contract

`/root/workspaces/tools/bin/project-init-check --status-json DIR` prints JSON with `version`, `verdict`, `target`, and `reasons` on a successful check, and returns the verdict code. If a single check cannot process a directory or an exception occurs, it writes diagnostics to stderr, prints no JSON, and returns `5`. The text form `/root/workspaces/tools/bin/project-init-check DIR` returns `0` for success, `2` for `NEEDS`, `1` for `FAIL`, and `3` for `CONFLICT`.

Portfolio forms `/root/workspaces/tools/bin/project-init-check --all --status-json` and `/root/workspaces/tools/bin/project-init-check --roots FILE --status-json` return aggregate JSON for errors handled by the aggregator itself. For an empty traversal, this is `projects:[]`, `complete:true`, exit code `0`. For a handled traversal error, the aggregate contains `complete:false`, exit code `5`, errors in `errors`, and rows already collected in `projects`. A complete non-empty traversal selects the exit code by the first verdict in `PRIORITY`. The aggregate guarantee applies only to handled errors. Verified: a missing project directory listed in the roots file produces a project error row and `complete:false`. The case of an invalid path for the `--roots` file itself is **UNVERIFIED** here.

## New limit/verdict pair

`/root/workspaces/tools/bin/_project_init.py:19-29` defines the limits. Actual consumers: `agents_max_lines` is read by the single-project JSON checker in `/root/workspaces/tools/bin/project-init-check:92-94` and the text checker in `/root/workspaces/tools/bin/project-init-check:243-255`; the portfolio checker invokes the child checker in `/root/workspaces/tools/bin/project-init-check:349-355`. `tree_entries` and `content_budget_bytes` are applied by the runner in `/root/workspaces/tools/bin/project-init-run:140-146` and `/root/workspaces/tools/bin/project-init-run:170-201`. `portfolio_roots`, `portfolio_seconds`, and `portfolio_per_project_seconds` are applied by the aggregator in `/root/workspaces/tools/bin/project-init-check:337-351`. The limit of `128` unique roots applies only to `--roots` (`/root/workspaces/tools/bin/project-init-check:337-339`), not to `--all`.

Both portfolio JSON modes have a shared budget of `120` seconds and a budget of `5` seconds per project; the child invocation and timeout are shown in `/root/workspaces/tools/bin/project-init-check:344-351`.

Local duplicates: `agents_max_lines=120` in `/root/workspaces/tools/bin/project-init-check:250-255` and the expected value in `/root/workspaces/tools/bin/project-init-test:83`. `project-init-log` does not read `LIMITS` yet; its local caps are `log_sources=3` for the number of `evidence` items in `/root/workspaces/tools/bin/project-init-log:66-67`, `log_records_per_run=3` in `/root/workspaces/tools/bin/project-init-log:175-183`, and a record size of `8192`, repeated in `/root/workspaces/tools/bin/project-init-log:31` and `/root/workspaces/tools/bin/project-init-log:92-93`. Do not consider these connected to `LIMITS`.

- **Declaration:** `/root/workspaces/tools/bin/_project_init.py` contains `LIMITS`, `VERDICTS`, `PRIORITY`, `rc_for()`, and `ARTIFACT_KINDS`.
- **Consumer:** `/root/workspaces/tools/bin/project-init-check` reads `LIMITS`, `rc_for()`, and `PRIORITY`; `/root/workspaces/tools/bin/project-init-run` reads limits, maps checker codes to verdicts, and selects actions; `/root/workspaces/tools/bin/project-init-log` maintains its own limits.
- **Verdict handling:** the checker returns a verdict and corresponding code; `FULL` stops on `INVALID`/`CONFLICT`, and the aggregator selects the result by `PRIORITY`.
- **Portfolio priority:** defined in `PRIORITY` in `/root/workspaces/tools/bin/_project_init.py`.
- **Boundary test:** `/root/workspaces/tools/bin/project-init-test` for limits/verdicts; `/root/workspaces/tools/bin/project-init-run-test` if the runner's response changes.

## New verdict

Update `/root/workspaces/tools/bin/_project_init.py`, `/root/workspaces/tools/bin/project-init-check`, the code mapping in `/root/workspaces/tools/bin/project-init-run:41-45`, and `PRIORITY` consistently. Otherwise, a mismatched code/verdict becomes `ERROR` in `/root/workspaces/tools/bin/project-init-run:45`. In the recipe, also check the runner's action branch in `/root/workspaces/tools/bin/project-init-run:53-72`: determine whether the new verdict should stop, continue along the normal path, or allow diagnostics only. Tests: violation and normal-state fixtures in `/root/workspaces/tools/bin/project-init-test`, and `/root/workspaces/tools/bin/project-init-run-test` if behavior changes.

Do not introduce new failure codes. For `--logs`, preserve the existing codes and failure reasons defined in `/root/workspaces/tools/bin/project-init-log`.

## New checker validation

- **Declaration:** a separate constant in `/root/workspaces/tools/bin/_project_init.py` is needed only for a shared limit or verdict; the validation condition itself belongs in `/root/workspaces/tools/bin/project-init-check`.
- **Consumer:** the checker returns a verdict/reason; the portfolio aggregator includes verdicts according to `PRIORITY`.
- **Verdict handling:** the runner checks the code against the verdict; `FULL` stops on `INVALID`/`CONFLICT`, while dry-run includes the diagnosis in the external result.
- **Portfolio priority:** add the new verdict to `PRIORITY` if it participates in selecting the overall result.
- **Boundary test:** `/root/workspaces/tools/bin/project-init-test` checks both a violation fixture and a normal fixture with the exact reason and expected code/verdict.

## New artifact kind

- **Declaration:** `ARTIFACT_KINDS` in `/root/workspaces/tools/bin/_project_init.py`.
- **Consumer:** `/root/workspaces/tools/bin/project-init-run` must recognize the kind and create its artifacts; the declaration alone does not enable the execution path.
- **Verdict handling:** the runner preserves the checker's overall verdict; an artifact creation error prints `PASSPORT: FAIL: ...` and exits with `5`, while successful creation prints `PASSPORT: PASS`.
- **Portfolio priority:** an artifact kind by itself does not change `PRIORITY`.
- **Boundary test:** `/root/workspaces/tools/bin/project-init-run-test` checks the kind, files and contents, and failure when an artifact is missing or creation fails.

Runner result contract: `NEEDS` can produce `verdict=NEEDS`, process exit code `0`, and `PASSPORT: PASS` (`/root/workspaces/tools/bin/project-init-run-test:66`). Diagnostic `--dry-run`, if the runner reaches external artifact creation, preserves the verdict and diagnostics, returns `rc_for(verdict)`, and prints `PASSPORT: FAIL: <diagnosis>` (`/root/workspaces/tools/bin/project-init-run:245-269`). If `mkdir -p "$id_dir"` or `mkdir "$candidate"` fails, the process returns `5`; the checker verdict has already been obtained, but the `PROJECT-INIT` line does not print it. The mkdir diagnostic is on stderr, and there is no `PASSPORT` line (`/root/workspaces/tools/bin/project-init-run:94,111`). These 3 observations are different result fields and are not interchangeable.

## New stack — deferred

- **Declaration/data:** the contract list of allowed stacks and input validation are separate concerns. There is no registry today; `/root/workspaces/tools/bin/init-flag:109,144` accepts a string and saves it without validation.
- **Consumer:** add values only together with a consumer that reads the registry and validates the stack.
- **Verdict handling:** the failure condition and verdict are not yet defined; when adding a consumer, the runner must handle the result explicitly.
- **Portfolio priority:** add a new verdict to `PRIORITY` if one is needed.
- **Boundary test:** `/root/workspaces/tools/bin/project-init-test` checks allowed and unknown values through the new consumer.

## Contract v2 migration — deferred

- **Version source:** `/root/workspaces/projects/docs/plans/2026-12-06-init-contract.md` declares `current: 1`; `/root/workspaces/tools/bin/init-flag:12-23` extracts the version from the heading.
- **Example precondition:** the target directory contains a non-empty `docs/passport/init.md`, a valid `.agent/init.json`, and no `.agent/init.off`.
- **Check/write:** after a separate decision to open the migration, run `/root/workspaces/tools/bin/init-flag write DIR --contract 2 --stack python` (expected exit code `0`), then `/root/workspaces/tools/bin/init-flag check DIR` (expected `STATE=resync`, exit code `11`). `check` has no `--contract`. The plan still declares `current: 1` today, so the example describes the expected gate; it is not authorization to apply the migration.
- **Verdict handling:** do not change migration behavior before the gate. After the gate, define compatible reading, explicit conversion, or rejection of an unsupported version.
- **Portfolio priority:** `resync`/code `11` is an init-flag state, not a portfolio verdict.
- **Boundary test:** v1/v2 fixtures and regression checks in `/root/workspaces/tools/bin/init-flag-test` and/or `/root/workspaces/tools/bin/project-init-test` must specify the result for both forms.
