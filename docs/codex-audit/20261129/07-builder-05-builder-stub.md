**KINT не затрагивается; обращения к KINT и B24 не выполнялись.** В `bin/setup-b24.php` исключил `FieldCatalog::garbageCodes()` из списка deal-полей, используемого для создания и `--verify`, и полностью удалил флаг и ветку `--prune-garbage`. В `tests/test_setup.php` удалил проверки этого флага, обновил ожидаемые количества и добавил проверки создания и verify при отсутствии garbage-полей. Изменены только два разрешённых файла.

Проверки по критериям:

1. `grep -c "prune-garbage" bin/setup-b24.php` → `0`.

2. `php bin/setup-b24.php --verify 2>&1 | tail -3` — **не запускал**: CLI обращается к B24, а это запрещено заданием. Офлайн-тест подтвердил успешный verify при отсутствии garbage-полей.

3. Команду с `--dry-run` и `grep` **не запускал** по той же причине: dry-run читает данные из B24. Офлайн-тест подтвердил, что dry-run не планирует создание garbage-полей.

4. `bash bin/check.sh 2>&1 | tail -5`:

```text
  OK   test suite size 8992 lines (budget 9000)
  OK   on branch fix/kint-readonly-and-review (not main/master)
  OK   no .env in the index

GATE: PASS
```

5. `git diff --stat`:

```text
 bin/setup-b24.php    | 42 +++++++------------------------------
 tests/test_setup.php | 58 ++++++++++++++++++++++------------------------------
 2 files changed, 32 insertions(+), 68 deletions(-)
```

`php tests/test_setup.php` прошёл; проверки уникальности меток и ограничений набора тестов также прошли в gate. В рабочей копии были посторонние незатреканные `.agent-work`-пути; их не менял.
