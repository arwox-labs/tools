KINT не затрагивал. Изменения внесены только в заданные файлы: добавлена константа в [FieldMapper.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php), обновлены числа и метки в `test_sync.php`, а в verify-фикстуру `test_setup.php` добавлено поле `UF_CRM_KINT_KINT_SOURCED` типа `enumeration`. Ранее существовавшие изменения в файлах сохранены.

Приёмка не пройдена полностью: проверка `deal fields sent for every declared code` учитывает только REST3-вызовы, хотя enum создаётся отдельным `crm.deal.userfield.add`. Исправление этой проверки выходит за ваш запрет менять только числа, метки и фикстуры, поэтому оставлено без изменения.

✅ Sync-тесты прошли. Доказательство: `php tests/test_sync.php | tail -3` →

```text
[sync] invoice[invoice-pdf-failure] PDF attachment failed: RuntimeException

=== Results: 367 passed, 0 failed ===
ALL GREEN
```

⚪ Setup-тесты проверяет агент: ошибка в описанной выше проверке. Доказательство: `php tests/test_setup.php | tail -3` →

```text
[PASS] legacy verify detects type drift

FAILED: deal fields sent for every declared code
```

⚪ Общий гейт не пройден из-за ошибки setup-теста. Доказательство: `bash bin/check.sh | tail -4` →

```text
  OK   on branch codex/2026-12-01-kint-flag (not main/master)
  OK   no .env in the index

GATE: FAILED (1 check group(s) red)
```

✅ Лимит строк соблюдён: `wc -l tests/*.php | tail -1` → `  9000 total`
