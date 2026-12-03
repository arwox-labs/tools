Создал [bin/session-archive-test](/root/workspaces/tools/bin/session-archive-test) с правами `755`.

- `bin/session-archive-test` завершился с `rc=0` и `RESULT: 7/7 passed`.
- `bash -n bin/session-archive-test` завершился с `rc=0`.
- При подстановке `node`, возвращающего `42`, тест вывел `FAIL: plugin-syntax — node --check rc=42` и завершился с `rc=1`.

Проверка Python запускает точку входа `py_compile` через `runpy` с отключённой записью `.pyc`. Проверяемые скрипты не редактировал.
