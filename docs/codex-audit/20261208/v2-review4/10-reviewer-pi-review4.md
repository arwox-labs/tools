**Нужны правки по критерию 5.** Оба дефекта из review3 закрыты. На реальном ytDownloader независимый тестировщик подтвердил `PASSPORT: PASS` и повторное использование результата. Однако в текущем runner воспроизведены ещё 2 случая, когда он ошибочно сообщает `REUSED`.

### Воспроизводимые замечания

| № | Серьёзность | Воспроизведение и последствия |
|---|---|---|
| 5.1 | Средняя | В проекте без Git взять файл размером `1048577` байт, изменить 1 байт, сохранив размер и `mtime_ns`. Runner исключает файл из хеширования содержимого. Отпечатки совпадают, и runner принимает прежнее предложение. Контроль с файлом размером `1048576` байт обнаружил изменение. [Фильтр размера](/root/workspaces/tools/bin/project-init-run:167) · [Решение о повторном использовании](/root/workspaces/tools/bin/project-init-run:191) |
| 5.2 | Средняя | В прежнем валидном `proposal.json` с непустым `report.md` заменить `"open_questions":[]` на `"open_questions":42`. Runner проверяет наличие поля, пропускает ошибку типа и указывает повреждённое предложение как источник. [Проверка обязательных полей](/root/workspaces/tools/bin/project-init-run:186) · [Выбор источника](/root/workspaces/tools/bin/project-init-run:192) |

Оба случая проверены выполнением блоков текущего runner в памяти. Для 5.1 использованы 2 содержимых файла и одинаковые метаданные, для 5.2 — JSON-кандидат и отчёт в архиве в памяти. Фактический вывод включает контроль для прежнего дефекта `root=null`:

```text
size=1048577 content_changed=True content_hashed=0 inputs_equal=True reused=previous
control_size=1048576 inputs_equal=False
root=null reused=None
open_questions=42 reused=previous
```

### Оценка по контракту

| Пункт | Вердикт | Основание |
|---|---|---|
| a. Критерий 5 | FAIL | В прежнем воспроизведении с `/proc/<pid>/fd` добавление ссылки теперь меняет ключ: `added_fd=3 type=symlink tree_count=4->5 inputs_equal=False`. Кандидат с `root=null` также корректно пропущен. Остаются 5.1 и 5.2 выше. |
| b. Реальный проект | PASS по tester3 | Оба запуска ytDownloader вернули `0`. Во 2-м `REUSED from=` точно совпал с именем каталога 1-го. [Журнал запусков](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester3/08-tester-pi-tester3.md.err:119) |
| c. Коды checker | PASS | Сохранено соответствие `0→READY`, `1→NEEDS`, `2→INVALID`, `3→CONFLICT`, `4→OFF`. Несовпадение кода и JSON даёт `ERROR` и итоговый `rc=5`. [Сопоставление](/root/workspaces/tools/bin/project-init-run:37) · [Возврат из dry-run](/root/workspaces/tools/bin/project-init-run:221) |
| d. Запись в проект | PASS по проверенному пути | Нового пути записи артефактов в проект не обнаружено. Runner проверяет каталог состояния до `mkdir` и назначение каждого `safe_write`. У tester3 число записей `git status --porcelain` для ytDownloader до и после равно `0`. Эта проверка охватывает видимые Git изменения рабочего дерева. [Проверка каталога](/root/workspaces/tools/bin/project-init-run:76) · [Проверка файла](/root/workspaces/tools/bin/project-init-run:122) · [Замер tester3](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester3/08-tester-pi-tester3.md.err:128) |
| e. Навык и команда | PASS | Оба документа задают `FULL` без аргументов и `--dry-run` как единственный пользовательский флаг. Условие допуска тестовых переопределений совпадает. [Навык](/root/.agents/skills/project-init/SKILL.md:20) · [Команда](/root/.config/opencode/commands/project-init.md:8) |
| f. Тестовые наборы | PASS по tester3 | `project-init-run-test: 26 passed, 0 failed`, `project-init-test: 17 passed, 0 failed`, `init-flag-test: 13/13 ok`. У всех 3 команд `rc=0`. Отдельные ручные проверки 5 и 6 самого tester3 вернули `rc=5` при запуске из корня `tools`, содержащего каталог состояния. [Результаты наборов](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester3/08-tester-pi-tester3.md.err:69) · [Ручные проверки](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester3/08-tester-pi-tester3.md.err:90) |

### Запрошенные команды и вывод

**1–2.** `cd /root/workspaces/projects/ytDownloader && /root/workspaces/tools/bin/project-init-run --dry-run; echo rc=$?`

Для этих 2 запусков приведён вывод tester3. Свежий запуск в review4 потребовал бы создания внешнего каталога даже при `--dry-run`, что запрещено условиями атома. Tester3 сохранил код runner под метками `CHECK_RC`. [Вызов `mkdir`](/root/workspaces/tools/bin/project-init-run:107) · [Исходный журнал](/root/workspaces/tools/docs/codex-audit/20261208/v2-tester3/08-tester-pi-tester3.md.err:120)

```text
PROJECT-INIT mode=DRY-RUN verdict=NEEDS class=EXISTING artifacts=/root/workspaces/tools/state/project-init/0f24e1f4e06fabf812ff5815f30a47f1ec3371f6/dryrun-20261208T192536Z
REUSED from=dryrun-20261208T192445Z
PASSPORT: PASS
CHECK_RC 7a=0
PROJECT-INIT mode=DRY-RUN verdict=NEEDS class=EXISTING artifacts=/root/workspaces/tools/state/project-init/0f24e1f4e06fabf812ff5815f30a47f1ec3371f6/dryrun-20261208T192538Z
REUSED from=dryrun-20261208T192536Z
PASSPORT: PASS
CHECK_RC 7b=0
```

**3–5.** Выполнены в review4:

```console
$ grep -n 'tree_count\|git_diff_sha\|AttributeError\|content_hashed' /root/workspaces/tools/bin/project-init-run | head -8
136:tree_count=len(all_paths)
137:tree_truncated=tree_count>100000
154:        git_diff_sha=hashlib.sha256(subprocess.check_output(["git","-C",str(rootp),"diff","HEAD","--binary"],stderr=subprocess.DEVNULL)).hexdigest()
156:        head=None; git_status_sha=None; git_diff_sha=None
158:    git_status_sha=None; git_diff_sha=None
159:inputs={"tree":tree,"tree_count":tree_count,"tree_truncated":tree_truncated,"git_head":head,"git_status_sha":git_status_sha}
161:    inputs["git_diff_sha"]=git_diff_sha
172:    inputs["content_hashed"]=min(len(eligible),2000)

$ grep -n 'source files required\|Minimal source files' /root/workspaces/tools/bin/project-init-run; echo rc=$?
rc=1

$ grep -nE '\-\-(force|stack|only|mode)' /root/.agents/skills/project-init/SKILL.md /root/.config/opencode/commands/project-init.md; echo rc=$?
rc=1
```

REVIEW4: FAIL: 5.1 project-init-run:167 — изменение 1 байта при размере 1048577 и сохранённом mtime даёт REUSED; 5.2 project-init-run:191 — предложение с open_questions=42 даёт REUSED
