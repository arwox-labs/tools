Изменены только три файла задания. Добавлены проверки текста событий и баланса, офлайн-сверка фикстуры и группа `1e/7` в гейте.

Проверки прошли:

```text
$ php -l bin/invariant-check.php bin/parity-check.php && php bin/parity-check.php; echo rc=$?
No syntax errors detected in bin/invariant-check.php
No syntax errors detected in bin/parity-check.php
OK demo billing history matches detail mappings
OK B24 balance matches billing detail
rc=0
```

```text
$ php bin/invariant-check.php 2>&1 | grep -E 'event texts|balance equals'; echo rc=$?
OK event texts carry totals
OK balance equals invoiced minus paid
rc=0
```

```text
$ bash bin/check.sh 2>&1 | grep -E 'Billing parity|GATE'
-- 1e/7 Billing parity --
GATE: PASS
```

✅ Проверки событий, баланса и паритета проходят — владелец может запустить те же три команды в терминале.  
Доказательство: команды и вывод приведены выше.
