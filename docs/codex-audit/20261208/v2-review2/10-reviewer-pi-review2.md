**Нужны правки.** Прочитаны все 5 файлов, выполнены 5 из 6 команд. Проверка подтвердила отказ `--root` с кодом `2`, но обнаружила отдельный путь подмены каталога состояния. Свежий результат `20 passed, 0 failed` не подтверждён.

### 8 критериев

| № | Вердикт | Свидетельство и последствие |
|---|---|---|
| 1 | **FAIL · overrides · высокая** | `--root` и `--state-root` защищены проверкой `PROJECT_INIT_ALLOW_OVERRIDE`. Однако runner принимает `PROJECT_INIT_STATE_ROOT` из окружения без этой проверки. Команда № 2 завершилась на разборе `--root`, поэтому её `rc=2` подтверждает только отказ флага. [Runner, строка 7](/root/workspaces/tools/bin/project-init-run:7) |
| 2 | **FAIL · выход через символьную ссылку · высокая** | Runner отклоняет уже существующую ссылку `<state_root>/<id>`. Между проверкой конечного пути и `mkdir` он заново обращается к родителю по имени. Если другой процесс заменит родительский каталог в этом интервале, создание каталога может выйти за проверенную границу. Вывод по коду. [Проверка пути и `mkdir`](/root/workspaces/tools/bin/project-init-run:91) |
| 3 | **FAIL · `mkdir` внутри проекта · высокая** | Для разрешённого текущего каталога `/` шаблон `"$root/"*` начинается с `//` и пропускает обычный абсолютный путь состояния. Если checker допускает продолжение, оба `mkdir` выполняются внутри дерева проекта. [Сравнение с корнем](/root/workspaces/tools/bin/project-init-run:68) · [Первый `mkdir`](/root/workspaces/tools/bin/project-init-run:82) |
| 4 | **PASS · состав каркаса** | План разрешает каталоги, документацию, конфигурацию и декларации навыков и плагинов. Прикладной и исполняемый код явно запрещён. Поиск прежней формулировки вернул `rc=1`. [Текст плана](/root/workspaces/tools/bin/project-init-run:150) |
| 5 | **FAIL · отпечаток входов · высокая** | Runner требует непустой `report.md` и хеширует обычные файлы верхнего уровня размером до `1 МиБ`. Обход ограничен `rootp.iterdir()`. Правка содержимого существующего вложенного файла при прежнем `HEAD` может сохранить весь отпечаток и привести к повторному использованию устаревшего анализа. [Обход и хеширование](/root/workspaces/tools/bin/project-init-run:109) · [Условие повторного использования](/root/workspaces/tools/bin/project-init-run:131) |
| 6 | **PASS · код checker** | Runner сопоставляет код завершения с JSON-вердиктом. Сочетание `rc=5` и `READY` даёт `ERROR`, а `FULL` завершается с кодом `5` до создания каталогов. [Сопоставление](/root/workspaces/tools/bin/project-init-run:31) · [Остановка `FULL`](/root/workspaces/tools/bin/project-init-run:58) |
| 7 | **FAIL · тесты `20/0` · приёмка не подтверждена** | Тест начинает с `mktemp -d`, затем записывает фикстуры. Запрет попыток создания файлов исключил запуск. Фактическое число прошедших и упавших тестов в этой проверке неизвестно. [Начало теста](/root/workspaces/tools/bin/project-init-run-test:6) |
| 8 | **PASS · согласованность навыка и команды** | Оба документа одинаково описывают тестовые overrides и ошибку checker: `FULL` останавливается до записи, `DRY-RUN` допускает внешний диагностический отчёт. Поиск 4 удалённых флагов в обоих документах вернул `rc=1`. [Навык](/root/.agents/skills/project-init/SKILL.md:35) · [Команда](/root/.config/opencode/commands/project-init.md:12) |

### Команды и фактический вывод

**1.** `cd /root/workspaces/tools && bin/project-init-run-test 2>&1 | tail -1` — не запущена из-за запрета создания файлов. Вывода нет.

**2.** `PROJECT_INIT_STATE_ROOT=/tmp/opencode/rev2 bin/project-init-run --root /tmp; echo rc=$?`

```text
usage: project-init-run [--dry-run] [--root DIR] [--state-root DIR]
rc=2
```

**3.** `grep -c 'PROJECT_INIT_ALLOW_OVERRIDE' /root/.agents/skills/project-init/SKILL.md /root/.config/opencode/commands/project-init.md`

```text
/root/.agents/skills/project-init/SKILL.md:1
/root/.config/opencode/commands/project-init.md:1
```

**4.** `grep -n 'mtime_ns\|sha256' /root/workspaces/tools/bin/project-init-run | head -4`

```text
112:    entry={"path":p.name,"type":typ,"size":st.st_size,"mtime_ns":st.st_mtime_ns}
114:        entry["sha256"]=hashlib.sha256(p.read_bytes()).hexdigest()
```

**5.** `grep -n 'Minimal source files\|source files required' /root/workspaces/tools/bin/project-init-run; echo rc=$?`

```text
rc=1
```

**6.** `grep -nE '\-\-(force|stack|only|mode)' /root/.agents/skills/project-init/SKILL.md /root/.config/opencode/commands/project-init.md; echo rc=$?`

```text
rc=1
```

REVIEW2: FAIL: 1, 2, 3, 5, 7
