# TESTER-ROADMAP3

Output directory inferred from the existing roadmap3 verifier artifacts: `/root/workspaces/tools/docs/codex-audit/20261210-tokens`.

## 1

Command:

```bash
cd /root/workspaces/projects && /root/workspaces/tools/bin/project-init-run --logs; echo rc=$?
```

Verbatim output (stdout and stderr captured together):

```text
{"code":"E_LOG_CARD_REQUIRED","source":"Build CARD from the current project run's observed command, exit status and relevant output or verified file:line evidence. Build the card using schema and save CARD outside the project in writable scratch space.","schema":"/root/.agents/skills/project-init/references/log-card.md","next":"/root/workspaces/tools/bin/project-init-log \"$CARD\""}
rc=2
```

OK — First line contains E_LOG_CARD_REQUIRED and a next field; reported rc=2.

## 2

Command:

```bash
bash /root/workspaces/tools/bin/project-init-run-test; echo rc=$?
```

Verbatim output (stdout and stderr captured together):

```text
limits matched
ok runner_limits_match_contract
ok empty_dry_run
ok existing_dry_run
ok full_existing
ok full_empty
ok full_empty_scaffold_plan
ok reuse_unchanged_root
ok invalidation_new_file
ok large_tree_2500_files
ok reuse_dryrun_proposal
ok force_usage_no_artifacts
ok init_off
ok invalid_dry_run
ok invalid_report_written
ok state_root_override
ok id_sha1
ok override_denied
ok override_allowed
ok env_state_root_ignored
ok root_slash_rejected
ok symlink_state_escape
ok checker_rc_blocked
ok checker_unknown_verdict_contract
ok invalidation_same_size_edit
ok malformed_prior_root
ok root_path_mismatch
ok malformed_prior_open_questions
ok invalidation_large_file_preserved_mtime
ok content_hash_budget_exceeded
ok invalidation_nested_edit
ok invalidation_git_status
ok proposal_requires_report
project-init-run-test: 32 passed, 0 failed
rc=0
```

OK — 32 passed, 0 failed; reported rc=0.

## 3

Command:

```bash
bash /root/workspaces/tools/bin/project-init-log-test; echo rc=$?
```

Verbatim output (stdout and stderr captured together):

```text
project-init-log-test: 53 passed, 0 failed
rc=0
```

OK — 53 passed, 0 failed; reported rc=0.

## 4

Command:

```bash
bash /root/workspaces/tools/bin/project-init-test; echo rc=$?
```

Verbatim output (stdout and stderr captured together):

```text
ok first_entry_without_git
ok fork_clone_starts_missing
ok fork_write_ready
ok fork_passport_created
ok fork_repeat_write_hash
ok changed_manifest_resync
ok repeat_passport_hash_preserved
ok resync_stable
ok checker_default_limit_contract
ok checker_missing_passport
ok checker_empty_passport
ok checker_nonempty_passport
ok status_json_ready
ok status_json_needs
ok status_json_invalid_unknown_key
ok status_json_invalid_dup_profile
ok status_json_invalid_max_parallel
ok status_json_off
ok readiness_parity_missing_agents
ok empty_init_json_conflict
ok listed_file_type_json
ok listed_file_type_text
ok duplicate_corrupt_init_reason
ok agents_unicode_separator_modes
ok agents_project_limit_200
ok index_missing_rules_conflict
ok index_coverage_parity
ok index_missing_rule_parity
ok contract_unreadable_both_modes
ok verdict_rc_contract
ok portfolio_listing_failure
ok portfolio_override_gate
ok portfolio_empty
ok portfolio_mixed_counts
ok portfolio_duplicate
ok portfolio_missing_root
ok portfolio_root_limit
ok portfolio_single_parity
ok portfolio_text_ready
ok portfolio_reversed_order
ok help_lists_forms
ok help_short_alias
ok help_not_path
ok unknown_flag_usage
project-init-test: 44 passed, 0 failed
rc=0
```

OK — 44 passed, 0 failed; reported rc=0.

## 5

Command:

```bash
grep -c 'create Beads tasks yourself' /root/.agents/skills/project-init/SKILL.md
```

Verbatim output (stdout and stderr captured together):

```text
0
```

OK — Count is 0. grep exit status 1 means no matching lines, as expected.

## 6

Command:

```bash
grep -c 'bd create' /root/.agents/skills/project-init/SKILL.md
```

Verbatim output (stdout and stderr captured together):

```text
1
```

OK — Count is 1, satisfying the minimum of 1.

## 7

Command:

```bash
cd /root/workspaces/projects && bd list -p 1 --status open --limit 20 | grep -c roadmap3
```

Verbatim output (stdout and stderr captured together):

```text
warning: workspace gate acquisition failed, continuing ungated: workspacegate: open gate /root/workspaces/projects/.beads.gate.lock: open /root/workspaces/projects/.beads.gate.lock: read-only file system
2
```

Command:

```bash
cd /root/workspaces/projects && bd show dcfg-lnkwj | head -2
```

Verbatim output (stdout and stderr captured together):

```text
warning: workspace gate acquisition failed, continuing ungated: workspacegate: open gate /root/workspaces/projects/.beads.gate.lock: open /root/workspaces/projects/.beads.gate.lock: read-only file system
○ dcfg-lnkwj · roadmap3: project-init --logs без карточки не тупит агента   [P1 · OPEN]
Created by: Claude Code · Type: task
```

OK — Count is 2, satisfying the minimum of 1; task line identifies dcfg-lnkwj. Both commands exited 0 despite the workspace gate warning. No Beads task mutations were requested or executed.

PASSPORT-CANDIDATE: PASS
