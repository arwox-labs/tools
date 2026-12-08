**Нужны правки по критерию 5.** В блоке повторного использования `proposal.json` воспроизведены 2 дефекта. Независимый прогон штатного набора дал `24 passed, 0 failed`.

### 8 критериев

| № | Критерий | Вердикт | Основание |
|---|---|---|---|
| 1 | Защита переопределений | PASS | `PROJECT_INIT_STATE_ROOT` учитывается только при `PROJECT_INIT_ALLOW_OVERRIDE=1`. Тот же допуск проверяется для `--root` и `--state-root`. В наборе есть отдельная проверка переменной без флагов. [Runner](/root/workspaces/tools/bin/project-init-run:9) · [Тест](/root/workspaces/tools/bin/project-init-run-test:69) |
| 2 | Выход через символьную ссылку | PASS | Тест с заранее существующей ссылкой `<state_root>/<id>` в проект проверяет `rc=5`, диагноз `state-root-escape` и сохранность дерева. **NOTE** — конкурентная замена родителя из замечания раунда 2 не воспроизведена. [Runner](/root/workspaces/tools/bin/project-init-run:78) · [Тест](/root/workspaces/tools/bin/project-init-run-test:79) |
| 3 | Запрет `mkdir` внутри проекта | PASS | Для корня `/` выражение `${root%/}/` даёт `/`. Проверка отклоняет абсолютный путь состояния до первого `mkdir`. Сценарий `/` входит в прошедший набор. [Runner](/root/workspaces/tools/bin/project-init-run:71) · [Тест](/root/workspaces/tools/bin/project-init-run-test:73) |
| 4 | Состав каркаса | PASS | План явно разрешает каталоги, документацию, конфигурацию и декларации навыков и плагинов. Исполняемый и прикладной код включён в запрещённые категории. Поиск прежней формулировки вернул `rc=1`. [План каркаса](/root/workspaces/tools/bin/project-init-run:179) |
| 5 | Отпечатки входов и проверка прежнего анализа | **FAIL** | Изменение состава проекта может сохранить прежний ключ. Повреждённое поле `root` в прежнем предложении прерывает новый запуск. Воспроизведения приведены ниже. [Ключ](/root/workspaces/tools/bin/project-init-run:147) · [Проверка предложения](/root/workspaces/tools/bin/project-init-run:163) |
| 6 | Код завершения checker | PASS | Сочетание `rc=5` и JSON-вердикта `READY` переводится в `ERROR`. В `FULL` runner возвращает `5` до создания каталога состояния. Тест проверяет также `artifacts=-` и отсутствие каталога. [Runner](/root/workspaces/tools/bin/project-init-run:37) · [Тест](/root/workspaces/tools/bin/project-init-run-test:89) |
| 7 | Результат тестов | PASS | Локальный запуск остановился на `mktemp`. В журнале независимого тестировщика зафиксирована итоговая строка именно `project-init-run-test` — `24 passed, 0 failed`. [Журнал тестировщика](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester2/08-tester-pi-tester2.md.err:90) |
| 8 | Согласованность навыка и команды | PASS | Оба документа задают одинаковые режимы, допуск тестовых флагов и поведение при ошибке checker. Поиск 4 удалённых флагов вернул `rc=1` по обоим файлам. [Навык](/root/.agents/skills/project-init/SKILL.md:20) · [Команда](/root/.config/opencode/commands/project-init.md:8) |

### Воспроизводимые дефекты критерия 5

**5.1 · Средняя · Изменение списка объектов не инвалидирует предложение.** Runner включает символьные ссылки и каталоги верхнего уровня в `architecture.md`, но при формировании `inputs.tree` пропускает все объекты, кроме обычных файлов. Список `entries`, из которого строится архитектура, в ключ также не входит. [Фильтр](/root/workspaces/tools/bin/project-init-run:131) · [Ключ](/root/workspaces/tools/bin/project-init-run:147) · [Вывод архитектуры](/root/workspaces/tools/bin/project-init-run:181)

Воспроизведение без записи: блок вычисления ключа из строк `124–147` выполнен 2 раза для одного `/proc/<pid>/fd` живого дочернего процесса. Между снимками процесс открыл `/dev/null` на чтение, добавив видимую ссылку `3`. Для обоих снимков использована штатная ветка отсутствующего Git. Фактический результат:

```text
architecture_entries_changed=True added=[('3', 'symlink')] inputs_equal=True tree=[]
```

Класс в обоих случаях — `EXISTING`. При валидном прежнем предложении условие допускает `REUSED` после изменения входа, видимого в архитектуре. [Условие совпадения](/root/workspaces/tools/bin/project-init-run:164)

**5.2 · Средняя · Повреждённое предложение прерывает новый анализ.** Воспроизведение без записи: фактическому блоку выбора прежнего предложения передан в памяти кандидат с непустым `report.md`, всеми обязательными полями, совпадающими версиями и классом `EXISTING`, но со значением `"root": null`. Выражение `old.get("root",{}).get("id")` завершилось сообщением:

```text
AttributeError: 'NoneType' object has no attribute 'get'
```

Обработчик пропускает `OSError`, `ValueError` и `TypeError`. Полученный `AttributeError` выходит из цикла и завершает генератор. Оболочка в таком случае возвращает `5` с `artifact-write-error`. Повреждение 1 старого предложения блокирует создание нового анализа. [Обращение к `root`](/root/workspaces/tools/bin/project-init-run:163) · [Обработчик](/root/workspaces/tools/bin/project-init-run:166) · [Код возврата](/root/workspaces/tools/bin/project-init-run:185)

### 4 запрошенные команды и фактический вывод

**1.** Из `/root/workspaces/tools`:

```console
$ bin/project-init-run-test 2>&1 | tail -1
mktemp: failed to create directory via template ‘/tmp/tmp.XXXXXXXXXX’: Read-only file system
```

**2.**

```console
$ grep -n 'PROJECT_INIT_ALLOW_OVERRIDE\|git_status_sha\|realpath -m' /root/workspaces/tools/bin/project-init-run | head -10
9:allow_override=${PROJECT_INIT_ALLOW_OVERRIDE:-0}
70:state_root=$(realpath -m "$state_root") || exit 5
78:resolved_id=$(realpath -m "$id_dir") || resolved_id=
87:resolved_id=$(realpath -m "$id_dir") || resolved_id=
101:resolved_candidate=$(realpath -m "$candidate") || resolved_candidate=
104:resolved_candidate=$(realpath -m "$candidate") || resolved_candidate=
145:    git_status_sha=hashlib.sha256(subprocess.check_output(["git","-C",str(rootp),"status","--porcelain","-z"],stderr=subprocess.DEVNULL)).hexdigest()
146:except (OSError,subprocess.CalledProcessError): head=None; git_status_sha=None
147:inputs={"tree":tree,"git_head":head,"git_status_sha":git_status_sha}
```

**3.**

```console
$ grep -n 'source files required' /root/workspaces/tools/bin/project-init-run; echo rc=$?
rc=1
```

**4.**

```console
$ grep -nE '\-\-(force|stack|only|mode)' /root/.agents/skills/project-init/SKILL.md /root/.config/opencode/commands/project-init.md; echo rc=$?
rc=1
```

### Дальнейшие шаги

- Для повторной приёмки критерия 5 проверить инвалидацию при изменении состава каталога и продолжение анализа при `"root": null` в прежнем предложении. Решение владельца не требуется.

REVIEW3: FAIL: 5
