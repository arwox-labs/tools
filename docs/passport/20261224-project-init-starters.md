# Паспорт приёмки стартеров project-init

Атом `17.565c`. Независимая проверка 2026-12-24 в `/root/workspaces/tools`. Ветка `fix/codex/dcfg-0xqo1-secure-sync`, HEAD `5e32031e5875222b9adb8c4f6801383aecd43922`. Ветка и HEAD совпали до и после прогонов.

## 1. Свежие прогоны

Каждый набор запущен отдельно командой `timeout --kill-after=10s 180s bin/<имя-набора>`. Итог **PASS**, 6/6 наборов, 276 проверок, 0 ошибок.

| Набор | Код возврата | Последняя строка |
| --- | ---: | --- |
| `bin/project-init-run-test` | 0 | `project-init-run-test: 145 passed, 0 failed` |
| `bin/project-init-apply-test` | 0 | `project-init-apply-test: 12 passed, 0 failed` |
| `bin/project-init-test` | 0 | `project-init-test: 46 passed, 0 failed` |
| `bin/project-init-log-test` | 0 | `project-init-log-test: 53 passed, 0 failed` |
| `bin/project-init-checks-test` | 0 | `TESTS: 5 passed, 0 failed` |
| `bin/init-flag-test` | 0 | `init-flag-test: 15/15 ok` |

`15/15 ok` — штатная итоговая строка `bin/init-flag-test` для 15 пройденных проверок.

## 2. Целостность кандидата

Итог **PASS**, SHA-256 всех 10 входов совпали. Относительные пути указаны от корня проекта.

| Путь | SHA-256 до | SHA-256 после |
| --- | --- | --- |
| `bin/project-init-run` | `46358abb6fd67747b0e7c8932d098b195c85e1fff995b70bb39e5b44dc6557b0` | `46358abb6fd67747b0e7c8932d098b195c85e1fff995b70bb39e5b44dc6557b0` |
| `bin/_project_init_upgrade.py` | `679393a7eef017e7365f15a1158a38dbdaed3eb16af57265f5faa9d539d72202` | `679393a7eef017e7365f15a1158a38dbdaed3eb16af57265f5faa9d539d72202` |
| `bin/project-init-apply` | `6bdd4faa71c38ccf63cd6ca6bfa2b594ebeb3cf783eb987d5e13cc67b6b6e6b4` | `6bdd4faa71c38ccf63cd6ca6bfa2b594ebeb3cf783eb987d5e13cc67b6b6e6b4` |
| `bin/project-init-starters.json` | `add2516bed233638076744eed7bb436a9f0c68fa23b9dfb4b548ddbe5c325255` | `add2516bed233638076744eed7bb436a9f0c68fa23b9dfb4b548ddbe5c325255` |
| `bin/project-init-run-test` | `0c01b1febf1bfc9022009bf6c70f84c687646b29b56b842b1d3f6bcff647cdf7` | `0c01b1febf1bfc9022009bf6c70f84c687646b29b56b842b1d3f6bcff647cdf7` |
| `bin/project-init-apply-test` | `f23ae2f753ee0f814fec0ca6637f4e855d88e3b6bcb26a891691a179e2671005` | `f23ae2f753ee0f814fec0ca6637f4e855d88e3b6bcb26a891691a179e2671005` |
| `bin/project-init-test` | `d883fed1880a6d3075150bd70190256e3d1fd047a743e16657e55eb52c0dc1ca` | `d883fed1880a6d3075150bd70190256e3d1fd047a743e16657e55eb52c0dc1ca` |
| `.agents/skills/project-init/SKILL.md` | `53bb1ab212c73e782d05db3507b777923620219772e6a6f684d79e1c45ca2d75` | `53bb1ab212c73e782d05db3507b777923620219772e6a6f684d79e1c45ca2d75` |
| `.agents/skills/project-init/references/ready-solutions.md` | `047f83b43100897cfb0a77cc3197363bb6d04a421d672b195a1e60f931f314fe` | `047f83b43100897cfb0a77cc3197363bb6d04a421d672b195a1e60f931f314fe` |
| `/root/.config/opencode/AGENTS.md` | `341de3ef584c8bdce9201ad88b82c24b9f675780acefe77fcb47c2238c96696d` | `341de3ef584c8bdce9201ad88b82c24b9f675780acefe77fcb47c2238c96696d` |

MCP для `root-workspaces-tools` сообщил `ready`, `indexed_at=2026-12-23T13:11:13Z` и целевые ветку и SHA. Сборка индекса на чистом HEAD не подтверждена. В рабочем дереве были посторонние изменения, проверка покрытия вернула `metadata_changed` для части путей и `parse_unusable` для `bin/project-init-apply-test`. Исходники сверены через `git grep` и `git show` по полному SHA, включая `bin/project-init-apply-test`. Побайтовое сравнение с Git прошло для 12/12 путей проекта, включая все 6 тестовых сценариев. Внешний файл `/root/.config/opencode/AGENTS.md` проверен по SHA-256 до и после.

## 3. Протоколы пилотов

Итог **PASS**. Выполнена свежая сверка ранее записанных протоколов. Числа созданных файлов совпали с размерами манифестов в `bin/project-init-starters.json`.

| Пилот | Первый apply | Повторный apply | Финальный статус | Источник |
| --- | --- | --- | --- | --- |
| 17.566 FastAPI 0.12.0 | `APPLIED`, 192 | `REPEATED`, 0 | `READY` | [Протокол FastAPI](/root/workspaces/tools/.agent-work/pilot-17.566/protocol.md:93), [отчёт тестировщика](/root/workspaces/projects/.agent-work/testing-pack-ideation/swarm-out/08-tester-17.566-tester-atom.md:3) |
| 17.57 Laravel v13.11.0 | `APPLIED`, 37 | `REPEATED`, 0 | `READY` | [Протокол Laravel](/root/workspaces/tools/.agent-work/pilot-17.57/protocol.md:79), [отчёт тестировщика](/root/workspaces/projects/.agent-work/testing-pack-ideation/swarm-out/08-tester-17.57-tester-atom.md:4) |
| 17.58 HTML5 Boilerplate v9.0.1 | `APPLIED`, 43 | `REPEATED`, 0 | `READY` | [Протокол HTML5](/root/workspaces/projects/.agent-work/testing-pack-ideation/pilot-protocols/17.58-html5.md:46) |

У протоколов FastAPI и Laravel указан прежний HEAD `47b0f068c7bd3006a1ec2664973d7b74a41d982e`. Все зафиксированные в них SHA-256 входов совпали с текущими файлами, 13/13 и 9/9 соответственно. Для HTML5 сверены SHA-256 архива, размер 86480 байт и число путей по текущему манифесту. Протоколы подтверждают раскладку по манифесту, совпадение путей, хешей, размеров и режимов, а также повтор без записей. Запуск приложений за пределами проверки.

## 4. Сверка 17.563

В карточке ожидалось 10 проверок `project-init-apply-test`. После разделения случаев группы 4 фактический итог составил 12 пройденных проверок и 0 ошибок. Это расхождение с ожиданием карточки зафиксировано как `17.563 FAIL`. Свежий прогон подтвердил 12/12. [Сводка 17.59](/root/workspaces/projects/.agent-work/testing-pack-ideation/report-out/06-analyst-17.59-analyst-atom.md:20), [верификация 17.565b](/root/workspaces/projects/.agent-work/testing-pack-ideation/verifier-out4/08-tester-17.565b-tester-atom.md:5), [план Astra 17.561](/root/workspaces/projects/.agent-work/testing-pack-ideation/astra-out/02-plan-17.561-plan-atom.md:11).

PASSPORT: PASS
