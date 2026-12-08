**6 из 7 критериев прошли проверку.** Все 7 документов побайтово совпадают с исходниками, запись решения существует, все 14 инструментов исполняемы. Статусы PR #662 и #818 остались неподтверждёнными.

| № | Критерий | Результат и вывод |
|---|---|---|
| 1 | Сравнение 7 документов через `cmp -s` | PASS. Вывод пуст, код `0`. |
| 2 | Ссылки в `INDEX.md` | PASS. Для `06-acceptance-and-open-questions` вывод `0`, код `1`. Для `06-acceptance-open-questions` вывод `2`, код `0`. |
| 3 | Запись решения | PASS. `test -s` завершился с кодом `0`, вывод пуст. Первые 3 строки приведены ниже. |
| 4 | Исполняемость 14 инструментов | PASS. Вывод пуст, код `0`. |
| 5 | Версия навыка и упоминания реестра | PASS. Для `version: 2.2` вывод `1`, код `0`. Для `registry\|реестр` вывод `0`, код `1`. |
| 6 | Коммит пакета и состояние рабочего дерева | PASS. Обе команды завершились с кодом `0`. Вывод приведён ниже. |
| 7 | Состояние PR #662 и #818 | FAIL. Обе команды `gh pr view` завершились с кодом `1`. |

**Критерий 3** · `head -n 3 /root/workspaces/projects/docs/decisions/20261208-project-init-decisions.md`

```text
Дата: 2026-12-08
Источник: `/tmp/opencode/init-skill/` и `docs/plans/2026-12-07-project-init-skill-package/`
Связи: `docs/plans/2026-12-07-project-init-skill-package/INDEX.md`; `docs/plans/2026-12-07-project-init-skill-package/06-acceptance-open-questions.md`
```

**Критерий 6** · `git -C /root/workspaces/projects log --oneline -2`

```text
5da302cf5 docs(plans): спецификация project-init скилла — 7 документов пакета и индекс (init-skill-package-persist) (#662)
a02ce97ce docs(passport): приёмка запрета служебных строк (#661)
```

`GIT_OPTIONAL_LOCKS=0 git -C /root/workspaces/projects status --porcelain`

```text
 M docs/plans/2026-12-07-project-init-skill-package/INDEX.md
?? docs/decisions/20261208-project-init-decisions.md
```

**Критерий 7** · Точные команды и вывод

```text
$ gh pr view 662 --json state --jq .state
error connecting to api.github.com
check your internet connection or https://githubstatus.com

$ gh pr view 818 --json state --jq .state
error connecting to api.github.com
check your internet connection or https://githubstatus.com
```

Для каждой команды повторный запуск с запросом сетевого доступа остановился до исполнения с сообщением `Rejected("approval request failed")`.

VERDICT: FAIL: `gh pr view 662 --json state --jq .state` и `gh pr view 818 --json state --jq .state` вернули `error connecting to api.github.com`.

PASSPORT: FAIL: критерий 7 — статус MERGED для PR #662 и #818 не подтверждён.
