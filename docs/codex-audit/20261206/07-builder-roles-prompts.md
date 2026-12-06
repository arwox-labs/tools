Добавил 13 блоков правил по четыре строки в [ROLES.md](/root/workspaces/tools/docs/roles/ROLES.md). [codex-role](/root/workspaces/tools/bin/codex-role) вставляет блок выбранной роли сразу после текста атома. Проверил сборку промпта для всех 13 ролей. При отсутствии блока или файла промпт совпадает с исходным, включая порядок и текст существующих добавок.

**Артефакт проверки**

```text
$ bin/codex-role --list
ROLE        MODEL          EFFORT  SANDBOX          ORDER
plan        gpt-6.2-astra  high    read-only        2
critic      gpt-6.2-astra  high    read-only        3
designer    gpt-6.2-astra  high    read-only        4
explorer    gpt-6-luna     low     read-only        5
analyst     gpt-6.2-astra  high    read-only        6
builder     gpt-6.2-sol    medium  workspace-write  7
tester      gpt-6.2-sol    medium  workspace-write  8
verifier    gpt-6.2-astra  medium  read-only        9
reviewer    gpt-6.2-astra  high    read-only        10
integrator  gpt-6.2-sol    medium  workspace-write  11
reporter    gpt-6-luna     low     read-only        12
guard       gpt-6.2-astra  high    read-only        13
log-auditor gpt-6-luna     low     read-only        14

$ grep -c '^## ' docs/roles/ROLES.md
13

$ bash -n bin/codex-role
$ echo $?
0
```
