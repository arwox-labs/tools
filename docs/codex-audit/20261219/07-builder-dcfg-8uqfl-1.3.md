Implemented `dcfg-8uqfl-1.3`. [codex-role](/root/workspaces/tools/bin/codex-role:69) resolves the installed roadmap validator through PATH symlinks and passes that validator to its snapshot even when the outer invocation overrides `ROADMAP_CHECK`.

[codex-role-test](/root/workspaces/tools/bin/codex-role-test:48) exercises both symlink cases, uses distinct card IDs for concurrent retries, and checks that launch refusal stops the operation before invoking Codex.

Both files passed `bash -n`. The offline suite ran once with stubs and exited `0` with **62 passed, 0 failed**. [Raw suite log](/root/workspaces/projects/.agent-work/dcfg-8uqfl/suite-final.log:63)

| File | Verified baseline prefix | Final SHA-256 |
|---|---|---|
| `codex-role` | `db86767432a8` | `4380b990bf4f7a5cdb705a8badcd2a59c569588983af6fd5247554bb00aceb42` |
| `codex-role-test` | `f16c9055ef32` | `987a60773b554be95da5791c13b408c0bcb94624f1742cea5dfea7ceaa1dadb6` |

PASS
