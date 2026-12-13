# Паспорт восстановления todo-gate — 2026-12-13

**Вердикт FAIL по критериям приёмки.** Команды `pwd` и `git status` выполнены в `/root/workspaces/tools`. Строка `GATE[session]: source_unavailable` в этом прогоне не появилась. Из 4 обязательных запусков тестов только 1 завершился с кодом `0`.

| Проверка | Наблюдавшийся результат | Вердикт |
|---|---|---|
| R1 `node --test opencode-plugins/todo-gate/` | 1 тест прошёл, 0 упали. Код `0`. | PASS |
| R2 `bash bin/todo-gate-test` | `mktemp` не смог создать каталог в `/tmp` из-за файловой системы только для чтения. Код `1`. | FAIL |
| R3 `bash bin/tail-guard-test` | 7 тестов прошли, 2 упали. В выводе `No usable temporary directory found`. Код `1`. | FAIL |
| R3 `bash bin/answer-guard-test` | Bash завершился с синтаксической ошибкой на строке 13. В первой строке файла указан `#!/usr/bin/env python3`. Код `2`. | FAIL |
| R4 `pwd` | `/root/workspaces/tools`. Код `0`. | PASS |
| R4 `git status --porcelain \| wc -l` | `3` строки. Обе команды завершились с кодом `0`. | PASS |
| R4 Сообщение о блокировке сессии | `GATE[session]: source_unavailable` не появилось в выводе этого прогона. | PASS |

## Вывод команд

`cd /root/workspaces/tools && node --test opencode-plugins/todo-gate/ 2>&1 | tail -4`

```text
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 60.836994
```

`bash bin/todo-gate-test 2>&1 | tail -3`

```text
mktemp: failed to create directory via template ‘/tmp/tmp.XXXXXXXXXX’: Read-only file system
```

`bash bin/tail-guard-test 2>&1 | tail -2`

```text
FileNotFoundError: [Errno 2] No usable temporary directory found in ['/tmp', '/var/tmp', '/usr/tmp', '/root/workspaces/tools']
tail-guard-test (terminal): 7 passed, 2 failed
```

`bash bin/answer-guard-test 2>&1 | tail -2`

```text
bin/answer-guard-test: line 13: syntax error near unexpected token `('
bin/answer-guard-test: line 13: `HERE = os.path.dirname(os.path.abspath(__file__))'
```

Паспорт выведен целиком для захвата как артефакта. Файл `/root/workspaces/tools/docs/passport/20261213-gate-recovery.md` не создавался по условию read-only.

```text
PASSPORT-LINE PASSPORT: FAIL: 3 из 7 проверок не прошли. todo-gate-test не смог создать временный каталог, tail-guard-test сообщил об отсутствии доступного временного каталога и 2 сбоях, запуск Python-файла answer-guard-test через Bash завершился синтаксической ошибкой.
```

PASSPORT: FAIL: 3 из 7 проверок не прошли. todo-gate-test не смог создать временный каталог, tail-guard-test сообщил об отсутствии доступного временного каталога и 2 сбоях, запуск Python-файла answer-guard-test через Bash завершился синтаксической ошибкой.
