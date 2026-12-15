PASS

Оба теста вернули `rc=0`. `findmnt` подтвердил режим `ro` для каталога OpenCode, базы и файлов WAL/SHM. Запрос `sqlite3 -readonly` вернул `0`.

Полный вывод обоих тестов и результаты проверок записаны в [отчёт из 22 строк](/root/workspaces/tools/docs/codex-audit/20261215/28-tester-oc-AB.md).
