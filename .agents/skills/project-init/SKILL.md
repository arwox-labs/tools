---
name: project-init
description: Use when a project lacks `.agent/init.json` on entry or its contract version has changed. Use `project-init-run --upgrade` for read-only proposals for an initialized project.
metadata:
  version: "5.0"
---

# Project Initialization v2

## Interface

The `project-init` command has exactly 3 forms:

- No arguments: `FULL`.
- The sole argument `--dry-run`: read-only project analysis.
- `--logs [card.json]`: submit 1 proposal card.

The `project-init-run` runner has 3 modes: `FULL` (no arguments), `--dry-run`, and `--upgrade`. Use the separate `--logs [card.json]` command form to submit a card.

Any other argument, repeated `--dry-run`, combination of `--logs` and `--dry-run`, or second path is an error. Validate the entire argument list before questions, analysis with side effects, or writes; on error, immediately state the allowed interface.

Do not change project contents except for permitted metadata writes. The 1 exception: in `FULL`, after the interview, an agreed scaffold is permitted for a classified empty project under “FULL: empty project.” Create `.agent/init.json` only in `FULL`: for `STATE=missing` and code `10`, create the flag during initial initialization; for `STATE=needs`, create/update the flag; for `STATE=resync` and code `11`, synchronize the flag. Do not write the flag in `--dry-run`. For `/root/workspaces/tools/bin/init-flag write`, specify the contract and stack; `files` is automatically populated with existing `AGENTS.md`, `docs/architecture.md`, and `docs/passport/init.md`, preserving files already listed. Create/update `docs/passport/init.md` only if `/root/workspaces/tools/bin/project-init-check --status-json .` returns `NEEDS` or `init-flag check .` returns `needs`. Event-recording mode additionally records initialization in `docs/TIMELINE.md`; this is a separate metadata update command, not an extra `project-init-run` argument.

## Artifact boundary and identifier

The authoritative list of checks is `references/checks.tsv`; `/root/workspaces/tools/bin/project-init-checks` prints the count.
The project is only the current directory (`.`). Run `/root/workspaces/tools/bin/project-init-run` from that directory. The `--root` and `--state-root` overrides are available only with `PROJECT_INIT_ALLOW_OVERRIDE=1`. Never set this variable for a user run. For FULL and dry-run, read `PROJECT-INIT mode=.. verdict=.. class=.. artifacts=..`, `REUSED from=..` (if present), and the final `PASSPORT:` line. Use the printed `artifacts` path when available. Never manually write `report.md` or `proposal.json`.

## Read-only upgrade proposals

Run `/root/workspaces/tools/bin/project-init-run --upgrade` from the directory to review. Upgrade uses the canonical root and requires no `LOCAL_RULES_ALLOW` entry. FULL still requires authorization. Repeating `--upgrade` or combining it with `--dry-run` or `--logs` prints usage to stderr and exits `2`.

Upgrade checks the installed checker’s `--status-json` verdict, reasons, and exit code against the state and exit code from `init-flag check`. It returns 1 JSON object on stdout.

| Result | Exit | JSON outcome |
|---|---:|---|
| Checker `OFF` | `4` | `error: off` |
| Checker `INVALID` | `2` | `error: invalid` |
| Checker `CONFLICT` | `3` | `error: conflict` |
| Checker error, unknown state, inconsistent output, or unsafe input | `5` | `error: error` |
| `STATE=missing`, flag exit `10` | `10` | `error: missing_init`. Initial initialization requires FULL. |
| `STATE=ready` or `STATE=needs`, flag exit `0` | `0` | Proposal, including checker reasons for needs. |
| `STATE=resync`, flag exit `11` | `0` | Proposal with the contract version difference first. |

Checker refusal verdicts take precedence over a valid flag state such as `resync`.
The envelope contains `schema_version` (`1`), `rules_version` (`project-init-v2`), `mode` (`UPGRADE`), `root_id` (SHA-1 of the root path), `root_path`, `input_fingerprint` (SHA-256 of the scoped evidence or null when validation failed), `verdict`, `state`, `reasons`, `coverage`, and `items`. Diagnostic responses add `error` and have no items.
Each item has a deterministic `id`, `category`, `priority`, `required`, relative `path`, observed `fact`, `source`, `proposed_change`, `risk`, and `acceptance`.

The review covers checker reasons, contract version, document and stack evidence, and structural duplicates or conflicts in typed rules. `coverage.complete` is `false`. `coverage.unknown` lists unverified areas, including the project tree, nested rules, stack manifests, and semantics outside typed rules. Passport and architecture evidence records file presence and metadata. Confirm an item and recheck its evidence and write permissions before a separate change. Use `--logs` for an explicitly selected card.

Upgrade builds the proposal in memory. It creates no project or external files, scratch space, artifacts, or cache. It executes only the installed read-only status commands and runs no project commands or `git status`. Reads are limited to initialization metadata, root project instructions, document metadata, and the installed shared contract. Symlinked project inputs and out-of-scope checker references cause an error.

## Global versus local

- Global, never changed by this skill: `~/.config/opencode/**` rules, `~/.config/opencode/AGENTS.md`, `REPORT-FORMAT.md`, delegation and commit law, the answer gate.
- Local, set here: `.agent/init.json` limits, the project `AGENTS.md` contract edition, declared skills and plugins, stack profile, listed files.
  Role templates go to the project's `docs/agents/`; `.agents/skills/` stays read-only for builders.
- A global norm that collides with a local one is reported as a finding, never edited in place.
- The split is recorded in `docs/decisions/context-spend.md` and in the constitution section `Контекст и локальные правила проекта` (version 1.7.0).
- Re-running on a project that already satisfies a rule changes nothing for that rule and records it as satisfied.

## Typed local rules

Only `project-init` writes this section in the project's `AGENTS.md`. After the status checks, inspect the live section in that file. If it is absent during FULL initialization, use the runner's `--dry-run` preview to insert it exactly once before calling the runner in FULL. During FULL and contract re-sync (`--upgrade`), read the current global contract version from the file used by `init-flag` and update the version and `global:` reference in the existing `Local rules` block in place, preserving project sections and never duplicating the block. The execution funnel lives only in the canonical contract `/root/workspaces/projects/docs/plans/2026-12-06-init-contract.md`, section 8, and is linked through `global:`; never copy its text into `AGENTS.md` (`GLOBAL_COPY_DETECTED`). The funnel is mandatory for project local rules: atom limits, 1 passport per task, 1 review + 1 CI per SHA, and architecture decisions only by the `architect` role. Preserve unrelated sections and carry the typed section forward if a scaffold template supplies additional content for `AGENTS.md`. Use the generated check and protected path when no project-specific entries apply.

```markdown
## Local rules (contract v<N>)
- global: <path>@<version>
- stack: <free text, one line, no shell metacharacters>
- patterns: <comma-separated identifiers, e.g. psr-12, solid, repository>
- check: <command> [slow=<seconds>]
- never-copy: <path>
```

Supply exactly 1 `global` record. Its absolute path must identify a readable file under `/root/workspaces/projects/docs/`, `/root/.config/opencode/`, or `/root/.agents/` and resolve within those roots. Its version must match the current contract version used by `init-flag`. Supply at least 1 `check` and 1 `never-copy` record. Each `never-copy` takes 1 literal path without spaces. Prefix a single-component name without an extension with `./`. A path to an executable command in `never-copy` is refused.

Supply `stack` and `patterns` only when there is project data to record. The optional field hints appear separately from the copyable preview. Pattern identifiers start with a letter or digit and may contain ASCII letters, digits, hyphens, and underscores. Both fields are data only. Shell operators, substitutions, and recognized commands are refused with `RULES_FIELD_INVALID`.

Commands belong in `check` records. Quote arguments as needed. The runner executes the command and its arguments directly from the project root. For shell syntax, explicitly invoke the shell. The optional final `slow=<seconds>` sets a positive whole-second time limit. The default is 60 seconds. Each command must exit 0 within its limit.

`--dry-run` previews the block and validates it when present. It creates no project files or analysis artifacts and does not execute project commands. FULL validates the block and the global link, then runs the declared checks in record order before producing artifacts. Any verbatim line of 12 or more words shared by `AGENTS.md` and the referenced contract triggers `GLOBAL_COPY_DETECTED`. Refusals exit 2 in this precedence order: `RULES_BLOCK_MISSING`, `RULES_BLOCK_DUPLICATED`, `RULES_FIELD_UNKNOWN`, `RULES_FIELD_INVALID`, `GLOBAL_LINK_MISSING`, `GLOBAL_LINK_DUPLICATED`, `GLOBAL_LINK_OUTSIDE_ROOT`, `GLOBAL_LINK_VERSION_MISMATCH`, `GLOBAL_COPY_DETECTED`, `RULES_COMMAND_MISSING`, `RULES_COMMAND_FAILED`, `RULES_COMMAND_TIMEOUT`.

## Result and output channels

Evaluate 4 facts independently: checker verdict (`READY`, `NEEDS`, `INVALID`, `CONFLICT`, `OFF`), runner exit code, stdout, and stderr. Read the verdict from `PROJECT-INIT ... verdict=...`; the process code is the command exit status; `PASSPORT` is only the stdout line when the runner reaches that print. stderr does not replace the verdict, stdout, or exit code.

If directory creation fails (`mkdir -p "$id_dir"` or `mkdir "$candidate"`), the runner exits with code `5`; `mkdir` diagnostics go to stderr and no `PASSPORT` line is printed to stdout.

## Ready solutions first

- Follow this ladder in order: (1) adopt a ready solution as is; (2) combine several ready solutions; (3) write a custom solution only after 1 and 2 are shown insufficient, recording the reason.
- This applies to skills, plugins, settings, integrations, generators, and templates. A ready skill beats a custom skill; a ready plugin beats a custom plugin.
- Before adopting, record evidence: download or star count, last update date, open-issue activity, and number of maintainers. Prefer a solution with 5 or more active maintainers; anything below that needs a written reason.
- Look first in the project `AGENTS.md`, `/root/workspaces/REGISTRY.md`, installed skills under `/root/.agents/skills`, the official marketplace of the stack, and the vendor documentation.
- The passport must record a `## Взято готовое` block with name, source URL, version, and popularity metric, or a written refusal naming what was searched.
- See contour rule 22.

## Anti-slop checks

Before finalizing client-facing documents, Word files, letters, plans, or code review, apply [anti-slop checks](references/anti-slop.md). Detect the final recipient version, record the receipt (file, text SHA-256, language, skill and revision, findings, fixes, justified exceptions), and report any unresolved finding. A failed or empty run leaves the release open. Never copy the procedure into stack templates; link this reference.

In FULL and `--upgrade`, report anti-slop readiness and offer the package when it is missing: the local rule `docs/agent-rules/ANTI-SLOP.md`, the detect skills from the reference, and a short link in the project instruction file. Offer only: install a skill only after explicit agreement, only into an absent directory, after `skill-add gate` returns `PASS` and `skills-lint` reports 0 issues. Never edit, overwrite, move, or remove an already installed skill (official `ce-*`, `superpowers-*`, `speckit-*`, `project-init`, or any existing project skill); a name collision or a modified copy stops the install and is recorded in the report. Keep duplicate files inside the package as relative symlinks. Record adopted skills, revisions, and licenses in the passport `## Взято готовое` block.

## Selection cascade and ready starters

Use the [ready starter catalog](references/ready-solutions.md) before proposing a stack starter.

1. Define the product result the starter must support.
2. Read existing manifests and lockfiles to establish current stacks and versions. In a mixed project, evaluate each manifest and check compatibility across them.
3. Identify the constraints that affect the choice, including the target runtime, delivery environment, license, security, and offline availability.
4. Verify the concrete starter's official source, exact release, release date, and security evidence. Offline, require a verified local release artifact and its source and integrity evidence.
5. Apply the ready-solutions ladder in order. Prefer 1 confirmed starter as supplied, then a confirmed compatible combination. Consider custom work only after both options are shown insufficient and the reason is recorded. With 0 confirmed starters, state `No confirmed starter` and give the reason. The architect or implementation team resolves technical tradeoffs. Ask the owner only for product requirements or priorities.
6. Report `Fits the product` and `Allowed in init` separately. A verified starter can fit the product while its use remains preview only in init. Show the source URL, pinned version, release and verification dates, proposed commands, destinations, file effects, downloads, and installs. If evidence is missing or the proposed action exceeds the preview boundary, state the refusal and reason before taking any starter action.

Starter selection is read-only in every init mode, including FULL. Show commands as text only. Do not write starter files or application code, download starter artifacts, install dependencies, or run starter commands or scripts. The permitted FULL scaffold and metadata rules apply separately.

## Result contents and reuse

`PASSPORT: ...` is printed to stdout. The external `report.md` contains the heading `Project initialization report` and fields `Generated`, `Root`, `Verdict`, `Class`, and, when there is a diagnosis, `Diagnosis`. `proposal.json` contains `schema_version`, `rules_version`, `root`, `inputs`, `class`, `findings`, `open_questions`, and `reused_from`; `open_questions` starts as an empty list. The runner creates and validates these artifacts and finds/reuses prior analyses. Reuse requires a valid proposal with matching root, class, and inputs, a nonempty `report.md`, and `content_budget_exceeded=false`; `inputs` includes `tree_truncated`, so a truncated fingerprint is reused only when that value is identical (`bin/project-init-run:144,158-201,225-240` and `bin/_project_init.py`). For an existing project in `FULL`, create `architecture.md`, `gaps.md`, and an empty `files/`; the runner does not write materials into `files/` or produce a destination map.

Code `2` can mean a command-interface error, an `INVALID` checker verdict, or a rules refusal. Use the runner's reported verdict or refusal code to distinguish them. FULL places analysis outside the project. The only permitted `.gitignore` change is inserting the managed block from `/root/workspaces/tools/templates/gitignore.baseline` as described in “FULL: existing project,” and all other `.gitignore` changes are forbidden.

## Proposals: --logs is the only channel

Any improvement, defect, error, or suggestion an agent wants to raise must be filed as a `--logs` card with evidence and a falsifiable check. Do not print it as advice in the terminal or chat. Report only the resulting `code`, `id`, and `outcome`.

Hard limits enforced by the tool: at most 3 records per run, at most 3 evidence items per card, and at most 8192 bytes per card. When there are more findings, order them by impact and file the top findings across runs.

Run `/root/workspaces/tools/bin/project-init-log "card JSON path"` according to [card schema and refusal codes](references/log-card.md); do not edit the card; creating a Beads task for your own work item is required by the global rule and is done separately with bd create, not through this card. Report the JSON fields `code`, `key`, `outcome`, and `id` (if present), following the refusal handling in [card schema and refusal codes](references/log-card.md).

`--logs` without a card path is a request for proposal intake; it continues in the same turn by building one card from observed evidence and saving it outside the project. `--logs` with a path uses that card unchanged.

When building a card:
Collect the finding from the current project's run: the observed command,
exit status and relevant output, or a verified file and line range. Use the
run's report.md and findings in proposal.json as evidence when available.
The failed invocation itself can supply evidence if no artifacts were produced.

Build 1 new card from that evidence using
/root/.agents/skills/project-init/references/log-card.md. Save it outside
the project in the run's writable scratch space and set CARD to its absolute
path.

Set CARD to the supplied path when using an existing card. From the affected project root, run:
  /root/workspaces/tools/bin/project-init-log "$CARD"

Read the intake receipt or follow the refusal handling in references/log-card.md.
A runner usage error does not submit a proposal. Never invent an extra
mode, including `--logs auto`, or infer a card from the latest run.

## Communication language

Agent-facing text in this artifact set is English. Communicate with the owner in Russian; documents for the owner remain in Russian unless requested otherwise.

## State checks

- Check the shared `.gitignore` baseline with `/root/workspaces/tools/bin/gitignore\-baseline-check` (`PASS`, `MISSING`, `MALFORMED`, `DRIFT`; exit codes `0`, `3`, `3`, `4`, and `5` when the file is absent).
- Check for nested repositories with `/root/workspaces/tools/bin/nested-repo-check` (`RESULT: nested=<N> unignored=<K> allowlisted=<M>`).

Before choosing a branch, call:

`/root/workspaces/tools/bin/project-init-check --status-json .`

Parse the JSON and exit code. Apply these rules:

- `OFF`: stop immediately without questions or writes.
- `INVALID` or `CONFLICT`: in `FULL`, stop with the diagnosis from JSON; do not fix or write anything in the project. In dry-run, read the diagnosis from the runner output.
- `READY` and `NEEDS`: continue classifying contents. `NEEDS` alone does not mean the project is empty.
- Unknown checker status, invalid JSON, or checker failure: report the diagnostic and stop without writes.

For `AGENTS.md`, the checker uses `.agent/init.json` key `agents_max_lines`; if missing or invalid, the default limit is 120 lines. If required contract rules are missing from the indexed `AGENTS.md`, the checker reports readiness reason `index_missing_rules`; treat it as a conflict requiring diagnosis and do not fix it automatically.

Also check `.agent/init.off` and preserve existing `init-flag` semantics without correcting the flag on your own. If `init.off` exists, end the run without questions or changes. Run `/root/workspaces/tools/bin/init-flag check .` and consider both its code and `STATE`/`REASON`: `ready` means the contract is current; `needs` requires checking the passport and needs; `missing` (code `10`) in `FULL` leads to creating the first flag after stack confirmation; `resync` (code `11`) permits synchronization only in `FULL`; `invalid` preserves the flag and reason. A reported `STATE=conflict` returns code `0` and requires diagnosis. The conflict exit code `3` belongs to the checker and upgrade mode. Use the exit code together with the reported state.

When the verdict is `READY` and the recorded stack contains `pending-decision`, in FULL only, run `/root/workspaces/tools/bin/init-flag write . --contract <n> --stack <confirmed>` once, then repeat `/root/workspaces/tools/bin/init-flag check .`. In `--dry-run`, do not write the flag; only report `pending-decision` and the proposed confirmed stack. Never change the state to `needs` by hand.

## Classification

The cascade runs only over the gaps recorded in the previous run's `gaps.md`.
Scan only the project root and contents; do not follow external directories or links. Exclude `.git/` and your confirmed artifacts (which are outside the project in any case). For FULL classification, also exclude an `AGENTS.md` that consists only of the validated local rules block. The root is empty if no objects remain after these exclusions. A `README`, any user file, unknown object, user content in `.agent-work/`, or any other content means this is an existing project. Preserve the list of checked inputs and their fingerprints.

Before recording a stack, read `references/stacks-and-practices.md` for stack guidance and how to obtain a ready solution with a citation. The stack templates are `agents-php.md`, `agents-python.md`, `agents-go.md`, and `agents-js.md`. When writing the project `AGENTS.md`, add only project facts and never restate a global rule.
Record verified project-specific check commands, writable fixture paths, report locations, retention terms and exceptions where applicable.
Keep typed records within the existing schema. Put other project facts, including the PR route, CI requirements and live-access limits, in the relevant project section.
Change a stack template only when its preview demonstrably loses a required project fact. Preserve user sections during contract re-sync.
Методология контура — `projects/docs/methodology/20261211-method-catalog.md`; перед планированием проекта выбери метод из неё и назови его в паспорте.

If the project root contains `wp-config.php` or `wp-content/themes/`, read `references/stack-wordpress.md` before recording the stack and run its checks.

For a WordPress project read `references/scaffold-wordpress.md` before proposing a skeleton.

`--dry-run` asks 0 questions and does not write a flag. In `FULL`, when `STATE=missing` and code `10`, create the flag on the first run only after confirming the stack with `/root/workspaces/tools/bin/init-flag write . --contract 1 --stack <confirmed>`, then repeat `/root/workspaces/tools/bin/init-flag check .`. For `STATE=resync` and code `11`, synchronize the flag only in `FULL`, also after stack confirmation, and repeat the check. A contract-version mismatch means the flag needs synchronization, not that the project is in error.

## Shared FULL intake
- **PoC mode (conditional)** — When a decision depends on an untested technical hypothesis, follow [PoC mode](references/poc.md); a project with a confirmed decision proceeds without PoC and creates no `docs/PoC.md`.

After status and scope checks, apply this section to the first task in both FULL branches.

- **Materials intake** — Use the task message for video, photo, and link submissions. Reference each original by its attachment name, URL, or path to an owner-supplied file already in scope. Add a timestamp or other locator where relevant.
- **Source review** — Review each accessible source in place before asking questions. Record a task-relevant observation and its locator for each source. If a source is unreadable or inaccessible, record why and which decision depends on it.
- **Owner questions** — Use the built-in `question` panel for unresolved owner decisions affecting scope, business behavior, or acceptance. Ask about 1 decision per question.
- **AS-IS / TO-BE** — Before design, describe how the process works today, the required change, and the observable criterion that will confirm the result.
- **Implementation handoff** — Record all mandatory answers before handing off to implementation. Until then, name the open decisions and the design or implementation work each blocks in the task-channel summary. Preserve the existing init write and scaffold limits.

Use the following priority 6.3 checks on normalized JSON intake evidence. Require `true` and exit 0 for each applicable claim. Treat missing records, incomplete schema, and errors as failed evidence. A failed or missing check blocks only the corresponding readiness or intake completion claim, never a tool call.

- **Project readiness and scoped paths (I1)** — Use the observed verdict and init flag. Claim readiness only with READY and ready, a passport path and scoped paths for materials and results, with no outside paths or global rule copies. Apply the existing OFF, conflict, and NEEDS handling. On re-entry, reuse the existing analysis and local facts. Machine check: `jq -e '.verdict == "READY" and .flag == "ready" and .outside == [] and .globalCopies == 0 and (.passport | length) > 0 and (.paths | length) > 0'`.
- **Requirement evidence map (I2)** — For each ID in the initial task, record the local source, runnable verification command, expected result, and destination within the authorized write scope. Keep the map in the external analysis for an existing project, or in the agreed passport sections for an empty project. Machine check: `jq -e '(.ids | length) > 0 and (.ids | sort) == ([.map[] | select(all((.source,.cmd,.expected,.path); type == "string" and length > 0)) | .id] | sort)'`.
- **Document recipients, languages, and versions (I3)** — Record each agreed document and version with its type, recipient, and language from the local contract and owner order. Mark sent versions using observed receipts. Supply `docs` and `agreed` as arrays of comparable document-version records, with the agreed records based on the order and independently verified receipts. Machine check: `jq -e '(.docs | length) > 0 and (.docs | sort) == (.agreed | sort) and all(.docs[]; .recipient != null and .lang != null and .type != null and .sent == (.receipt != null))'`.

## FULL: existing project

Apply [Shared FULL intake](#shared-full-intake) before choosing a design for the existing project.

For an existing project, changes to contents are limited to the following baseline step and the metadata writes permitted above when their conditions are met.

- Insert the managed block from `/root/workspaces/tools/templates/gitignore.baseline` into the project `.gitignore` when it is absent.

When the project has a dev/prod pair, include `promote-dev` and the `RELEASE_SHA` update in the checklist, and record the pair in the passport.

The runner creates an external `draft-<ts>/` containing `architecture.md`, `gaps.md`, `report.md`, `proposal.json`, and an empty `files/`. The runner currently produces no additional finished materials or destination map. Do not apply or copy proposals into the project. If the state is `READY`, still prepare the analysis; that status does not authorize additional writes.

On `READY`, refresh passport stack lines only where the facts are measurable, and record the reason for the refresh in the run report.

## FULL: empty project

Apply [Shared FULL intake](#shared-full-intake) before proposing a scaffold. Apply the interview limits below to all owner questions in this branch.

After classification and status checks, conduct the interview using the built-in `question` tool. Ask only about decisions that change the contents or substance of the permitted scaffold. Count every separately displayed question, including questions in a batch call and follow-ups; maximum 15 per run. If the tool is unavailable, the user cancels the interview, the limit is reached with a required choice unresolved, or the project changes during the interview, stop before creating the scaffold and provide a diagnosis. Recheck state and contents immediately before each write; do not replace existing files.

Only structural directories, documentation, project configuration, and declarative skill/plugin declarations included in the agreed plan are allowed. Application/executable code, dependencies, application lock files, scripts, executable hooks, and automatic action launch are forbidden. Create nothing beyond the agreed categories.

**Stage 2 FULL starter amendment.** `project-init-run` never downloads or applies a starter. Preview uses the verified local catalog and is read-only. A separate explicit apply step requires the director's exact consent specified below.

> 1. `project-init-run` не скачивает и не применяет стартер. Предпросмотр использует локальный проверенный каталог, не пишет файлы и не исполняет команды стартера. Для 1 рекомендованного варианта он показывает директору назначение, целевой проект, официальный источник, фиксированную версию, дату проверки, идентификатор плана, список создаваемых путей, сетевое обращение и границы отката.
> 2. Отдельный явный шаг применения выполняет агент только после ответа директора «Применить показанный стартер в проекте `<проект>` по плану `<ID>`». Согласие на интервью, `FULL` или подготовку структуры этого права не даёт. Идентификатор связывает корень проекта, исходное состояние, версию, контрольную сумму архива и манифест файлов. Изменение любого из них требует нового предпросмотра и согласия.
> 3. После согласия разрешена только загрузка указанного архива по HTTPS с точного разрешённого адреса официального издателя. Запись каталога должна содержать неизменяемую версию, заранее проверенную контрольную сумму и манифест. `UNVERIFIED`, плавающие версии, перенаправление за разрешённый адрес, несовпадение суммы или манифеста останавливают операцию до записи в проект.
> 4. Архив проверяется вне проекта. Разрешено перенести только перечисленные обычные файлы исходного кода и декларативные манифесты, включая показанный lock-файл. Запрещены установка зависимостей, запуск генераторов, сборки и кода стартера, исполняемые скрипты, хуки, автоматические действия, секреты, `.env*`, ссылки, специальные файлы, выход за корень и запись в `.git`. Находка секрета или ошибка сканирования блокирует перенос.
> 5. Непосредственно перед переносом повторно проверить флаг, статус, класс `EMPTY` и исходный снимок по действующим правилам FULL. `NEEDS` сам по себе пустоту не доказывает. Перед каждой записью сверять ожидаемое состояние с учётом уже созданных этой операцией файлов. Создавать пути исключительно без замены. Коллизия, параллельное изменение или смена корня останавливает применение.
> 6. В существующих 11 разделах `docs/passport/init.md` зафиксировать источник, версию, дату проверки, контрольную сумму и ID согласованного плана. Успех требует совпадения результата с манифестом и финального `project-init-check --status-json <корень>` с `READY` и кодом `0`. При любой ошибке, включая ошибку паспорта или проверки, откатить по журналу только собственные неизменённые добавления. Сохранить чужие изменения. Неполный откат блокирует повтор. После полного отката повтор требует новой проверки состояния и согласия. Повтор завершённой операции с тем же манифестом даёт 0 записей.

Preserve the passport requirement: create `docs/passport/init.md` with exactly 11 sections using `/root/workspaces/tools/templates/project-init-passport.md`; fill it with facts from checked sources and do not invent commands. If a fact is missing, mark it unknown/an open question. In the “Logging” section, use the applicable standard `docs/agent-rules/global/logging-and-observability.md` and preserve the 5 required checks: file creation, path in stdout, level filtering, no secrets, and operation preserved when logging write fails. “Delivery architecture” specifies server-side agent work, Windows 10 with a terminal for the owner, and delivery through the repository and the short links `share` and `agent-download`. Do not overwrite the passport if its contract already matches (although a classified empty root does not contain such a file).

Хвосты проекта ведутся там же, где паспорт: `docs/passport/`; проект не копирует глобальное правило 43, а только указывает этот путь. Закрытие хвоста требует доказательства и записи `tools/bin/tails`.

The atom passport is written by the verifier: `codex-role verifier <atom> --write-passport <absolute path>`. The path must be absolute; this write is performed by the `verifier` role.

Preserve passport validation: `test -s docs/passport/init.md`, `grep -c '^## ' docs/passport/init.md` (expected `11`), then run `/root/workspaces/tools/bin/init-flag check .` and `/root/workspaces/tools/bin/project-init-check --status-json .` again. Readiness is confirmed only by `project-init-check` returning `READY`; do not declare it for `NEEDS` or an error. If required information is missing, record that in the report and propose a state/need; do not automatically create `.agent/needs.json` unless its inclusion is explicitly agreed in the plan.

Preserve skill-add gating: for selected skills, find candidates with `/root/workspaces/tools/bin/skill-add search <task or stack>`, check each with `/root/workspaces/tools/bin/skill-add gate <directory>`, and propose/install only a `PASS` result with no findings. Do not install a skill without agreement to include it; do not place executable hooks. For secret discovery, use only `/root/workspaces/tools/bin/cred-find <service>`; do not open, copy, or print secrets; state only variable names and paths.

## Reports and restrictions

Do not access projects outside the current directory. Do not create Beads tasks for project-init itself and do not perform Git operations. Work items you take from the owner still require their own Beads task under the global rule. Search for a ready-made package/template/generator before proposing a custom solution. Limit project writes to the listed safe scaffold for an empty project and the baseline and metadata writes permitted for an existing project.

The [Stage 2 FULL starter amendment](#full-empty-project) is the only exception to these write limits. No extra writes beyond those it expressly permits are allowed, except the anti-slop rule file and the anti-slop skill copies described in Anti-slop checks after explicit owner agreement and the `skill-add gate` and `skills-lint` checks.

## Extensions

Choose the working method through the `methodology` skill by reference, never by copying its text.
`/root/workspaces/tools/bin/_project_init.py` is the single source of `LIMITS`, `VERDICTS`, `PRIORITY`, `rc_for()`, and `ARTIFACT_KINDS`.
For each extension, list the files actually needed, without a preset count. A new verdict requires changes to the module, checker, runner mapping (`bin/project-init-run:41`), and portfolio priority in `PRIORITY`; otherwise the runner cannot map checker code/verdict and, on lines 45–46, downgrades the result to `ERROR`. `LIMITS` are already read by `project-init-check` and `project-init-run`. Commands and boundary checks are in `/root/workspaces/tools/docs/PROJECT-INIT-EXTENDING.md`.
Do not add a threshold without a `tool:file:line` source reference that justifies it.
Defer a new stack until a consumer exists. Defer contract v2 migration until version 2 is declared in the contract markdown.
