## Classes

All **551 failures across 80 distinct sessions** are counted once. For shell denials, the class describes the visible command. The log does not identify which rule won. `ANOMALY` means the class recurred in at least three sessions.

| Class | Occurrences | Sessions | Verdict | One verbatim example |
|---|---:|---:|---|---|
| Deny by secret rule | 110 | 29 | ANOMALY | `pm2 describe kint-b24-sync` |
| Deny by branch rule | 81 | 19 | ANOMALY | `git push -q -u origin claude/wip-snapshot-2026-11-28` |
| Deny by destructive-command rule | 34 | 14 | ANOMALY | `cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && git push --force-with-lease origin claude/kint-empty-fields 2>&1 \| tail -3` |
| Scanner refusal | 11 | 9 | ANOMALY | `Portable shell scanner cannot analyze command: invalid-redirect. A she` |
| Guard budget | 14 | 5 | ANOMALY | `GUARD: tool budget exceeded (301/300) for lead session ses_df6513358ff` |
| Execution error | 93 | 42 | ANOMALY | `No changes to apply: oldString and newString are identical.` |
| Aborted | 5 | 3 | ANOMALY | `Tool execution interrupted` |
| Other | 203 | 53 | ANOMALY | `Permission denied: external_directory` |

Of the 405 generic shell denials, 110 showed secret-path, environment, or PM2 inspection, 81 showed branch operations or pushes, 34 showed destructive-command forms, and 180 lacked a clear assignment. Destructive forms took precedence in compound calls. Of the 110 and 81, **78 and 15**, respectively, visibly match patterns quoted in the digest. The other class also contains 14 Plan-directory restrictions, 8 edit/write denials, and 1 external-directory denial.

**Does the deny message name the rule? No.** The file contains **56 distinct recorded error messages**. Only three are `Permission denied` messages: `Permission denied: shell` ×405, `Permission denied: edit` ×8, and `Permission denied: external_directory` ×1. They name the action or permission scope.

**False-positive evidence** below pairs the exact logged command with the matching `opencode.jsonc` pattern where supplied. These examples show what the rule catches. Authorization for an individual call is not in data.

- Template read — `cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && cat .env.example` — line 527, `cat *.env*`.
- Service health — `pm2 describe kint-b24-demo 2>/dev/null | grep -E 'status|uptime|restarts' | head -3` — line 537, `pm2 describe*`.
- Process status and restart counts — `pm2 jlist 2>/dev/null | jq -r '.[] | "\(.name) | \(.pm2_env.status) | restarts=\(.pm2_env.restart_time)"' | sort | head -60` — line 535, `pm2 jlist*`.
- Count of Git environment entries — `env | grep -c '^GIT_'; echo "grep rc=$?"; ls /tmp/ppb3` — line 530, `env`.
- Local topic-branch creation — `cd /root/workspaces/tools && git checkout -b opencode/codex-atom 2>&1 | tail -2` — line 519, `git checkout *opencode*`.
- Force-push dry run — `cd /tmp/bhfx/repo && git push --force-with-lease --dry-run origin :refs/heads/zz-probe 2>&1; echo exit=$?` — exact rule: **not in data**.
- Read-only stash listing, counted under Other — `cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && git stash list` — exact rule: **not in data**.

## Nails

**Whole-command comparison:** after trimming and collapsing whitespace, exactly one recorded command field appeared 3+ times in one session. At **6** occurrences in `ses_df1320e30ffeXmkvex749WWOKO`, it was `cd /root/workspaces/projects/clients/sanatory-avto/kint-b24 && git checkout -q -b claude/wip-snapshot-2026-11-28 && git add bin/sync.php src`. The field ends at the 140-character export boundary. A seventh call contains the same checkout with a different continuation.

The table counts complete visible subcommands once per failed call, retaining arguments and ignoring output redirection, directory changes, assignments, `export`, `echo`, `head`, and `tail`. A repeated component identifies a retry pattern. The error belongs to the whole call.

| Session | Command | Repeats |
|---|---|---:|
| `ses_dd4b2f6b0ffeZrKg3xlU4Yy5yB` | `pm2 jlist` | 3 |
| `ses_dd780d3beffelTOoRhcilIpjQu` | `git push` | 3 |
| `ses_ddc6611bdffexyqibn2xQiTaq9` | `pm2 jlist` | 7 |
| `ses_de12fb31affeAyTEpy8BBBCh9G` | `git stash list` | 5 |
| `ses_ded2c6b24ffez346eoMTQTm5pm` | `git status --porcelain` | 3 |
| `ses_df10e6333ffeWWkw1TrdPEyDCv` | `git config user.email t@t` | 3 |
| `ses_df10e6333ffeWWkw1TrdPEyDCv` | `git config user.name t` | 3 |
| `ses_df10e6333ffeWWkw1TrdPEyDCv` | `git push -q -u origin main` | 3 |
| `ses_df114e314ffeOHnbY8oj3MuMmN` | `git checkout -q main` | 3 |
| `ses_df114e314ffeOHnbY8oj3MuMmN` | `git branch opencode/un-x` | 5 |
| `ses_df114e314ffeOHnbY8oj3MuMmN` | `git checkout -q opencode/un-x` | 5 |
| `ses_df11a1f84ffedOxKfJ7Bd1OYwA` | `git push origin HEAD:refs/heads/claude/seedfix` | 4 |
| `ses_df12810c3ffejxRdX2S3Cj3T3u` | `env` | 6 |
| `ses_df1320e30ffeXmkvex749WWOKO` | `pm2 jlist` | 3 |
| `ses_df1320e30ffeXmkvex749WWOKO` | `git status --porcelain` | 3 |
| `ses_df1320e30ffeXmkvex749WWOKO` | `git checkout -q -b claude/wip-snapshot-2026-11-28` | 7 |
| `ses_df16a5755ffeJwf4PznWzdyzUs` | `mkdir -p $R` | 4 |
| `ses_df16a5755ffeJwf4PznWzdyzUs` | `git init -q --bare $R/origin.git` | 4 |
| `ses_df16a5755ffeJwf4PznWzdyzUs` | `git clone -q $R/origin.git $R/r` | 3 |
| `ses_df2a4c2a1ffeFRjmf3M86xDC3A` | `grep -c '^DEMO_AUTH_'` | 3 |

## By design, not an anomaly

Secret-read denials, actual force-push denials, and enforcement of a stated tool budget are expected controls. Provider-ladder model switching is expected behavior. The digest counts 186 `model-switched` events in 21 sessions separately from failed tool calls.

## Cannot be judged from this data

The winning deny rule, omitted command suffixes, distinct **untruncated** error-message count, and trigger for each model switch are **not in data**. Other ranks first by occurrences but contains several causes. Secret-related denials are the largest specific class.

ANOMALY_CLASSES: 8  
TOP: other
