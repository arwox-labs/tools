**oc-E реализовано.** `bash /root/workspaces/tools/bin/project-init-checks-test`
```text
PASS: validator exits 0
PASS: CHECKS count equals registry data rows
PASS: no duplicate ids in registry or output
PASS: every registry expectation is at least as long as ok
PASS: good fixture at all byte limits
PASS: +1 byte rejected in /root/.config/opencode/AGENTS.md
PASS: +1 byte rejected in /root/AGENTS.md
PASS: +1 byte rejected in /root/workspaces/AGENTS.md
PASS: +1 byte rejected in /root/workspaces/projects/AGENTS.md
PASS: copied global rule in local AGENTS rejected
PASS: copied declared global rule in passport rejected
PASS: broken declarative link rejected
PASS: broken passport link rejected
PASS: executable hook rejected
PASS: fixture restored
PASS: project audit fixtures
TESTS: 5 passed, 0 failed
rc=0
```
`wc -c` → `25203 /root/.config/opencode/AGENTS.md`, `3729 /root/AGENTS.md`, `10987 /root/workspaces/AGENTS.md`, `17402 /root/workspaces/projects/AGENTS.md`, `57321 total`.
`git diff --stat` → `bin/codex-role                               |  41 ++++-`, `bin/project-init-checks                      | 246 ++++++++++++++++++++++++++-`, `bin/project-init-checks-test                 | 101 ++++++++++-`, `opencode-plugins/delegation-enforce/index.js |  27 ++-`, `opencode-plugins/todo-gate/index.js          |   4 +-`, `5 files changed, 407 insertions(+), 12 deletions(-)`. Атом меняет 2 скрипта `project-init-checks*`. `git diff --check` и `bash -n` вернули `0`.

PASS
