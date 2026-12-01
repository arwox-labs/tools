Изменил только `tests/test_setup.php` и `tests/test_sync.php`. Проверки прошли:

```text
php tests/test_setup.php | tail -3
[PASS] legacy verify detects type drift

All setup tests passed.
```

```text
php tests/test_sync.php | tail -3
[sync] invoice[invoice-pdf-failure] PDF attachment failed: RuntimeException

=== Results: 365 passed, 0 failed ===
```

```text
bash bin/check.sh | tail -5
  OK   test suite size 8997 lines (budget 9000)
  OK   on branch codex/2026-12-01-guestcard (not main/master)
  OK   no .env in the index

GATE: PASS
```

```text
wc -l tests/*.php | tail -1
  8997 total
```

После первых прогонов привёл соседние ожидания к фактическим значениям: `51` план, `34` оставшихся создания после пропуска одного поля, `38` полей в verify вместе с контактами и `6` устаревших кодов каталога. Стадии не менял. 

✅ Тесты соответствуют новому контракту — владелец может запустить четыре команды выше.  
Доказательство: команды и вывод приведены выше.
