Атом D выполнен. КИНТ не затрагивал; фикстура побайтно совпадает с исходным файлом. Изменены только три файла задания. Посторонний `.agent-work/codex-role.lock` оставлен без изменений.

`bin/contract-check.php` проверяет три условия через `FieldMapper`, а `bin/check.sh` запускает эту проверку после группы `1c`.

**Проверки**

```text
php -l bin/contract-check.php && php bin/contract-check.php; echo rc=$?
No syntax errors detected in bin/contract-check.php
OK invoice detail contract
OK payment detail contract
OK payment status contract
rc=0
```

```text
bash bin/check.sh 2>&1 | grep -E 'KINT contracts|GATE'
  OK   KINT contracts hold on live fixture
GATE: PASS
```

```text
bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

✅ Контрактная проверка подключена к quality gate — владелец может проверить запуском `bash bin/check.sh`.

Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.
