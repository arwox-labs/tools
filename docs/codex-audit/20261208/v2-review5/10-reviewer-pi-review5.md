**Нужны правки по критерию 5.** Дефекты review4 **5.1 и 5.2 закрыты**. В том же блоке воспроизведён другой дефект средней серьёзности. Раннер принимает прежнее предложение, в котором `root.path` указывает на другой проект, если `root.id` и отпечатки входов совпадают. Он ошибочно указывает повреждённое предложение как источник анализа. [Условие выбора](/root/workspaces/tools/bin/project-init-run:224) · [Контракт повторного использования](/root/.agents/skills/project-init/SKILL.md:47)

### Воспроизведение дефекта

Выполнен блок выбора из текущего `project-init-run` на данных в памяти. Текущий корень — `/fixture/project`. У единственного прежнего предложения `prior` есть непустой `report.md`, совпадают версия, класс, входы и SHA-1 корня. После контрольного запуска изменено ровно 1 поле — `root.path` на `/fixture/other`.

| Прежнее предложение | Ожидалось | Получено |
|---|---|---|
| `root.path=/fixture/project` | `REUSED from=prior` | `REUSED from=prior` |
| `root.path=/fixture/other` | `REUSED from=none` | `REUSED from=prior` |

Раннер проверяет тип `root.path`, но при выборе сравнивает с текущим корнем только `root.id`. [Проверка типа](/root/workspaces/tools/bin/project-init-run:216) · [Сравнение](/root/workspaces/tools/bin/project-init-run:224)

### Проверки 1–5

| № | Результат |
|---|---|
| 1 | **5.1 закрыт.** В блоке вычисления отпечатка и выбора предложения проверен файл размером `1048582` байта с учётом `seed\n`. Первый запуск дал `REUSED from=none`, контроль без изменений — `REUSED from=prior`. Изменение 1 байта при одинаковых размере и `mtime_ns` дало `REUSED from=none`. Независимый тест проверяет запись через `dd conv=notrunc` и восстановление `mtime`. [Тест](/root/workspaces/tools/bin/project-init-run-test:128) |
| 2 | **5.2 закрыт.** При совпадающих входах единственный кандидат с `open_questions=42` дал `REUSED from=none`. Возврат значения `[]` дал `REUSED from=prior`. Этот случай также входит в прошедший набор tester4. [Тест](/root/workspaces/tools/bin/project-init-run-test:114) |
| 3 | **ytDownloader работает по независимому прогону tester4.** 2 последовательных запуска дали `PASSPORT: PASS` и `rc=0` с включённым `pipefail`. Строки повторного использования — `REUSED from=dryrun-20261208T193248Z` и `REUSED from=dryrun-20261208T193259Z`. [Журнал](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester4/08-tester-pi-tester4.md.err:152) |
| 4 | Поиск в текущем раннере дал `220:            and isinstance(old.get("open_questions"),list)`. [Раннер](/root/workspaces/tools/bin/project-init-run:220) |
| 5 | Поиск `--force`, `--stack`, `--only`, `--mode` в обоих документах дал пустой вывод и `rc=1`. Оба документа согласованы по режимам и тестовым переопределениям. [Навык](/root/.agents/skills/project-init/SKILL.md:20) · [Команда](/root/.config/opencode/commands/project-init.md:8) |

В буквальной команде пункта 1 после `cd "$d"` путь `$d/state` находится внутри проекта. Проверка этого расположения в review5 дала `REUSED from=-`, `PASSPORT: FAIL: state-root-inside-project`, `rc=5` до создания каталога. Поэтому для пунктов 1–2 выше приведено исполнение блоков раннера в памяти, а для файловых запусков — свидетельства tester4. [Проверка границы](/root/workspaces/tools/bin/project-init-run:76)

По остальным **7 критериям** регрессий в проверенном объёме не обнаружено. Сохранены защита переопределений, отклонение заранее существующей ссылки внутрь проекта, запрет создания каталога состояния в проекте, ограничения каркаса, обработка кода checker и согласованность документации. По критерию тестов tester4 зафиксировал `29/29`, `17/17` и `13/13`, у всех 3 команд `rc=0`. Общий вердикт самого tester4 — `FAIL: edited files` из-за состояния рабочего дерева `tools`. [Отчёт tester4](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester4/08-tester-pi-tester4.md:3)

REVIEW5: FAIL: project-init-run:224 — замена только root.path на /fixture/other при прежнем root.id даёт REUSED from=prior вместо REUSED from=none
