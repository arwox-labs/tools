FAIL

1.1.1 **Trace:** OpenCode identity is checked only when `OPENCODE=1` or `--opencode-session-id` is set; an inherited `OPENCODE_SESSION_ID` alone does not trigger validation ([codex-role](/root/workspaces/tools/bin/codex-role:158)). The launcher pins role model, effort, sandbox and order ([lines 32–48](/root/workspaces/tools/bin/codex-role:32)); permits explicit model/effort overrides only for 4 roles ([lines 100–119](/root/workspaces/tools/bin/codex-role:100)); builds the prompt from the atom and appends read-only instructions ([lines 312–347](/root/workspaces/tools/bin/codex-role:312)). It constructs a `codex exec` command at [line 206](/root/workspaces/tools/bin/codex-role:206), but the relevant argv continuation was not captured in this review. Read-only roles are launched as `workspace-write` with the artifact directory as workdir/root ([lines 269–278](/root/workspaces/tools/bin/codex-role:269)).

2. **Help and tests:** `codex exec --help` documents `--profile` as layering on top of base user config and `--ignore-user-config` as skipping `config.toml` while retaining auth ([help output, lines 75–76, 122–123]). The inspected test excerpts did not verify either option.

**Comparison:** Keeping `--ignore-user-config` would suppress user config; removing it would load it; a worker profile would layer onto base config. The inspected help does not establish how these choices affect this launcher’s model, effort, or concise summaries.

**Minimum safe design:** Unproven from the inspected excerpts: launcher argv, transcript/stdout handling, whether user config changes role controls, and a profile’s effect. No PASS: tests were not run, and the relevant argv/test evidence is incomplete.
