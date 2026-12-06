## Что сделано

В `tests/test_sync.php` усилена проверка выбора гостя: контакт гостя с телефоном должен существовать, у гостя без телефона контакта быть не должно, а единственный `crm.deal.add` должен использовать существующий `CONTACT_ID` гостя с телефоном. Проверка нулевого GUID оставлена без изменений.

## Что это значит

Индивидуальные проверки прошли, размер набора — 8999 строк. Общий gate завершился ошибкой из-за `B24 method registry drift`.

## Итог

Вердикт: **прогон заблокирован** — обязательный gate не прошёл.

Доказательства:

```text
php -l tests/test_sync.php
No syntax errors detected in tests/test_sync.php
```

```text
php tests/test_sync.php 2>&1 | grep -c '\[FAIL\]'
0
```

```text
wc -l tests/*.php | tail -1
  8999 total
```

```text
bash bin/check.sh 2>&1 | tail -6
  OK   no duplicated assertion labels
  OK   test suite size 8999 lines (budget 9000)
  OK   on branch codex/no-phone-guard-cleanup (not main/master)
  OK   no .env in the index

GATE: FAILED (1 check group(s) red)
```

Проверка причины gate указала `FAIL B24 method registry drift`. В рабочем дереве до моей правки уже были изменения в других файлах; их я не редактировал.

### Дальнейшие шаги

- Исправить причину `B24 method registry drift` в рамках разрешённого задания нельзя: `src/` и `bin/` исключены.
- ⚪ Повторный gate проверяет агент после устранения drift.
