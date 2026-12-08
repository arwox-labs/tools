# Atom t3-passport-flag: verifier may save its passport

## Goal
In /root/workspaces/tools/bin/codex-role add the flag `--write-passport <absolute-path>` for the verifier role: it switches the effective sandbox to workspace-write, adds a permission line to the prompt, and forwards the flag to the snapshot re-entry.

## Roadmap
- [ ] parse `--write-passport <path>` in the option loop; store it; forward it in snapshot_args
- [ ] reject non-verifier roles and relative paths with exit 2 and a clear message
- [ ] when set: sandbox=workspace-write and launch_sandbox=workspace-write; append prompt line "SANDBOX: workspace-write. You may create exactly <path> and nothing else; the artifact is still your report."
- [ ] keep the read-only prompt branch skipped in this mode
- [ ] extend /root/workspaces/tools/bin/codex-role-test: stub call as verifier with the flag asserts `-s workspace-write` and the path inside the prompt argument; builder with the flag exits 2

## Files
- /root/workspaces/tools/bin/codex-role
- /root/workspaces/tools/bin/codex-role-test

## Checks
1. `bash /root/workspaces/tools/bin/codex-role-test` -> green
2. `codex-role verifier <atom> --write-passport /tmp/x.md` with the stub -> rc=0 and prompt contains the path
3. `codex-role builder <atom> --write-passport /tmp/x.md` -> rc=2

## Prohibitions
Do not change the other roles' behaviour or the RUNNER format. No git commands.

## Fail condition
Any test red, the flag leaks to other roles, or the snapshot re-entry loses it.
