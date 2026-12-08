**Нужны правки.** Runner может создать каталог артефактов внутри существующего проекта, повторно использовать устаревший анализ и продолжить `FULL` после ошибки checker. Результат `14 passed, 0 failed` не подтверждён.

### Запрошенные команды

1. `/root/workspaces/tools/bin/project-init-run-test 2>&1 | tail -1` — не запущена. На строке 5 тест вызывает `mktemp -d`, затем записывает файлы и запускает runner с обращением к Git. Это нарушило бы условия проверки. В предоставленном отчёте тестировщика последняя строка предыдущего запуска — `project-init-run-test: 12 passed, 0 failed`. [Тест](/root/workspaces/tools/bin/project-init-run-test:5) · [Отчёт тестировщика](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester/08-tester-pi-tester.md:3)
2. `/root/workspaces/tools/bin/project-init-run --bogus; echo rc=$?` — выполнена из уже существующего пустого `/tmp/opencode/pilot/empty`. До и после вызова каталог был пуст, а каталог состояния для его SHA-1 отсутствовал. Вывод:
   ```text
   usage: project-init-run [--dry-run] [--root DIR] [--state-root DIR]
   rc=2
   ```
3. `grep -c 'project-init-run' /root/.agents/skills/project-init/SKILL.md` — вывод `2`, код `0`.
4. `grep -nE '\-\-(force|stack|only|mode)' /root/.agents/skills/project-init/SKILL.md /root/.config/opencode/commands/project-init.md; echo rc=$?` — вывод `rc=1`. Совпадений нет.

### Приёмка по 9 пунктам

| № | Критерий | Вердикт | Свидетельство и последствие |
|---|---|---|---|
| 1 | Ровно 2 режима | **FAIL · средняя** | Значений режима действительно 2, но контракт разрешает только 2 формы вызова. Парсер также принимает `--root DIR` и `--state-root DIR`, в том числе вместе с `--dry-run`. Первый параметр позволяет сменить проект вопреки правилу «только текущий каталог». [Парсер](/root/workspaces/tools/bin/project-init-run:14) · [Контракт команды](/root/.config/opencode/commands/project-init.md:10) |
| 2 | Внешние артефакты и `id = sha1(path)` | **FAIL · высокая** | SHA-1 вычислен верно по каноническому абсолютному пути. Проверка расположения охватывает только `state_root`. Если его дочерний `<id>` уже является ссылкой внутрь проекта, `mkdir "$candidate"` создаёт там каталог артефакта до проверки конечного пути. [Хеширование](/root/workspaces/tools/bin/project-init-run:24) · [Создание каталога](/root/workspaces/tools/bin/project-init-run:59) |
| 3 | Существующий проект никогда не изменяется | **FAIL · высокая** | В пилоте статус реального проекта после dry-run совпал с исходным. Однако при условии из п. 2 `mkdir` уже изменил дерево проекта, а последующий отказ `safe_write` не удаляет созданный каталог. [Пилот, шаг 9](/root/workspaces/tools/docs/codex-audit/20261208/v2-pilot/07-builder-pi-pilot3.md) · [Порядок записи](/root/workspaces/tools/bin/project-init-run:75) |
| 4 | Каркас пустого проекта ограничен, код исключён | **FAIL · высокая** | Текущая версия создаёт `scaffold-plan.md` и прямо включает в разрешённые категории `Minimal source files required by the approved stack`. Исполняемый код при этом вызове не создаётся, но выданный план разрешает исходники вопреки контракту. [Генерация плана](/root/workspaces/tools/bin/project-init-run:126) |
| 5 | Максимум 15 вопросов | **PASS** | Навык считает каждый показанный вопрос, включая вопросы в пакете и уточнения, и требует остановиться до создания каркаса при исчерпании лимита с нерешённым обязательным выбором. Команда задаёт тот же предел. [Навык](/root/.agents/skills/project-init/SKILL.md:55) · [Команда](/root/.config/opencode/commands/project-init.md:14) |
| 6 | Повторное использование только при совпадении входов | **FAIL · высокая** | Отпечаток содержит имена, типы и размеры объектов верхнего уровня плюс Git HEAD. Правка файла с сохранением размера и HEAD остаётся незаметной. Для выбора предыдущего результата достаточно подходящего `proposal.json`, даже если `report.md` отсутствует. [Состав отпечатка](/root/workspaces/tools/bin/project-init-run:90) · [Отбор proposal](/root/workspaces/tools/bin/project-init-run:104) |
| 7 | Статус checker управляет продолжением | **FAIL · высокая** | `OFF`, `INVALID` и `CONFLICT` имеют явные ветки остановки `FULL`, но `\|\| true` отбрасывает код завершения checker. Если при ошибке checker успел вывести JSON с `READY`, runner продолжит `FULL` вопреки требованию учитывать и JSON, и код. [Вызов checker](/root/workspaces/tools/bin/project-init-run:28) · [Правило навыка](/root/.agents/skills/project-init/SKILL.md:30) |
| 8 | Тесты `14/0` | **FAIL · приёмка не подтверждена** | Тестировщик зафиксировал `12 passed, 0 failed`. Текущий набор требует записи, поэтому свежего результата `14/0` в этом аудите нет. Падение тестов не установлено. [Отчёт тестировщика](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester/08-tester-pi-tester.md:3) |
| 9 | Навык и команда согласованы, удалённые флаги отсутствуют | **FAIL · средняя** | Поиск подтвердил отсутствие всех 4 удалённых флагов. При неизвестном статусе checker команда предписывает блокировать записи без оговорки, а навык явно разрешает dry-run записать внешний диагностический отчёт. Для одного результата checker документы задают разные границы записи. [Команда](/root/.config/opencode/commands/project-init.md:12) · [Навык](/root/.agents/skills/project-init/SKILL.md:35) |

REVIEW: FAIL: 1, 2, 3, 4, 6, 7, 8, 9
