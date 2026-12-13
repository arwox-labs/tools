**Реализовано.** В [AGENTS.md](/root/.config/opencode/AGENTS.md:272) добавлено правило 64. `grep -c` показал рост с `13` до `14`. `diff` подтвердил, что добавлены только пустая строка и новое правило.

> 64. **Workspace paths and temporary directories (HARD).** The only permitted working directory root is `/root/workspaces/projects`. Every agent must work in its own directory under that root. Store atom cards in `<repo>/.agent-work/atoms/`, store artifacts and results in `<repo>/.agent-work/out/<atom>/`, and keep each candidate or work tree in `<repo>/.agent-work/<name>/`. `/tmp` and all other system temporary directories are forbidden for atom cards, artifacts, results, profiles, and databases because rotation deletes them. Give every tool that needs a scratch path a path under `.agent-work`. If a check finds an artifact under `/tmp`, treat it as a defect and move the artifact to its required workspace location in the same turn. The sole exception is a program’s own internal temporary file that the program creates and removes itself.

`Z6 added=1 rules_total=14 removed=0`

PASS
