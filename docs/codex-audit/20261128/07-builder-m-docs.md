KINT не затрагивал. Создал [docs/DEV-PROD-DEPLOY.md](/root/workspaces/projects/.worktrees/codex/kint-docs/docs/DEV-PROD-DEPLOY.md) с описанием сред, порядка отгрузки, правил NPM, проверок после деплоя, отката dev и команд gate. Другие файлы не менял; `bd` и git-команды отдельно не запускал.

Проверка:

```text
bash bin/check.sh
== kint-b24 quality gate ==
root: /root/workspaces/projects/.worktrees/codex/kint-docs
mode: full

-- 1/7 PHP syntax --
-- 2/7 declare(strict_types=1) --
-- 3/7 forbidden constructs --
-- 4/7 secrets --
-- 5/7 test suites --
-- 6/7 test discipline --
-- 7/7 git hygiene --

== results ==
  OK   php -l on every file
  OK   strict_types in every file
  OK   no var_dump/die/error_reporting(0)/empty catch
  OK   .env is not tracked
  OK   .env in .gitignore
  OK   sync: ALL GREEN
  OK   smoke: ALL GREEN
  OK   policy: 50 checks, 0 failures
  OK   cli: passed
  OK   demo: ALL GREEN
  OK   test suite fixed, no clone markers
  OK   no duplicated assertion labels
  OK   test suite size 8996 lines (budget 9000)
  OK   on branch codex/docs (not main/master)
  OK   no .env in the index

GATE: PASS
exit_code=0
```

Сведения о NPM proxy host 43, сертификате 70 и релизном подтверждении указаны как факты из задания владельца: в просмотренных файлах не нашёл независимого подтверждения этих деталей.
