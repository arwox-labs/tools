Готово. Добавлены отчёт с таблицей и `--json`, а также CLI-тест с двумя причинами. SQLite открывается в режиме `mode=ro`; `src/`, `demo/`, схема Store и сетевые вызовы не затрагивались.

Проверки:

```text
$ php bin/report-skipped-contacts.php --help
Usage: DB_PATH=/path/to/sync.sqlite php bin/report-skipped-contacts.php [--json]
```

```text
$ bash bin/check.sh
...
  OK   cli: passed
...
  OK   test suite size 8996 lines (budget 9000)
...
GATE: PASS
```

```text
$ wc -l tests/*.php | tail -1
  8996 total
```
