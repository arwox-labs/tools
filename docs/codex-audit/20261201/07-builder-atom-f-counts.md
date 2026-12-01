KINT не затрагивал. Добавил две константы `FieldMapper`, обновил ожидания каталога и setup, добавил оба enum поля в фикстуру типов. Фактическое число dry run планов — **54**; ожидание обновлено. Проверка REST 3.0 подтверждает, что первым полем остаётся `UF_CRM_KINT_BOOKING_ID`.

Все четыре проверки прошли:

1. `php tests/test_sync.php | tail -3`
   ```text
   [sync] invoice[invoice-pdf-failure] PDF attachment failed: RuntimeException

   === Results: 367 passed, 0 failed ===
   ALL GREEN
   ```

2. `php tests/test_setup.php | tail -3`
   ```text
   [PASS] legacy verify detects type drift

   All setup tests passed.
   ```

3. `bash bin/check.sh | tail -4`
   ```text
     OK   on branch codex/2026-12-01-status-enum (not main/master)
     OK   no .env in the index

   GATE: PASS
   ```

4. `wc -l tests/*.php | tail -1`
   ```text
     9000 total
   ```

Изменены только [FieldMapper.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php), [test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php) и [test_setup.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_setup.php).

✅ Тесты приведены к 44 полям каталога и 47 кодам setup — проверки владельцу: команды выше  
Доказательство: `bash bin/check.sh | tail -4` → `GATE: PASS`
