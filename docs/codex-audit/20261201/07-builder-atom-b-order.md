Переместил `UF_CRM_KINT_KINT_SOURCED` в конец списка; запись не менял. Обновил счётчики до фактических значений: всего создаётся 36 полей, включая одно enum-поле через legacy-вызов; `crm.deal.field.custom.list` вызывается 35 раз. Первым полем снова идёт `UF_CRM_KINT_BOOKING_ID`.

Проверки:

```text
$ php tests/test_setup.php | tail -3
[PASS] legacy verify detects type drift

FAILED: verify exits 0 when everything exists, verify reports no missing entries, verify keeps the OK summary line, verify passes when garbage fields are absent, verify failure summary carries counts, legacy verify exits 0 on matching types
```

Оставшиеся падения verify сообщают, что фикстуры не находят `UF_CRM_KINT_KINT_SOURCED`. Исправление фикстур выходит за разрешённые изменения чисел и порядка.

```text
$ bash bin/check.sh | tail -4
  OK   on branch codex/2026-12-01-kint-flag (not main/master)
  OK   no .env in the index

GATE: FAILED (2 check group(s) red)
```

```text
$ php bin/setup-b24.php --dry-run | tail -2

=== Summary: 0 created, 51 skipped, 1 planned, 0 failed ===
```

```text
$ wc -l tests/*.php | tail -1
  9000 total
```

✅ Порядок записи и числовые ожидания обновлены — первый код сделки `UF_CRM_KINT_BOOKING_ID`; в dry-run запланировано одно поле.  
⚪ Полный тест и gate проверяет агент: verify фикстуры не находят enum-поле.  
Доказательство: `php tests/test_setup.php | tail -3` → `FAILED: … verify exits 0 when everything exists … legacy verify exits 0 on matching types`; `bash bin/check.sh | tail -4` → `GATE: FAILED (2 check group(s) red)`
