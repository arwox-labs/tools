PASSPORT: FAIL: `bin/check.sh` завершился с rc=1, а в `origin/main..HEAD` вместо ожидаемого `f53fd00` найден `4032dee`.

1. **Gate — FAIL.** На ветке `codex/final-audit-20261207` команда `bash bin/check.sh` завершилась с rc=1. В выводе отмечены группы `sync` и `cli`. Последняя строка дословно:

   ```text
   GATE: FAILED (2 check group(s) red)
   ```

2. **Счётчик `[FAIL]` — 0, запуск теста завершился аварийно.** Команда `php tests/test_sync.php 2>&1 | grep -c '^\[FAIL\]'` вывела:

   ```text
   0
   ```

   Коды завершения из `PIPESTATUS`:

   ```text
   php_rc=255 grep_rc=1
   ```

   Шаблон ищет `[FAIL]` в начале строки. В выводе gate перед `[FAIL]` есть пробелы. Там же зафиксирована причина аварийного завершения:

   ```text
         [FAIL] prod writes are locked by default: got=false expected=true
       PHP Fatal error:  Uncaught RuntimeException: Store: cannot create database directory: . in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php:24
   ```

3. **История — FAIL.** Количество совпало, 4 коммита. Хеш snapshot отличается. Вывод `git log --oneline origin/main..HEAD`:

   ```text
   86452b2 opencode-deepseek-v4.1-flash-1017: docs(kint): финальный аудит порталов, строка TIMELINE, спецификация остатка (final-audit)
   5b8f041 opencode-deepseek-v4.1-flash-1017: fix(sync): маркер комментария #pay/#inv, поиск по всем страницам, sent по ID ответа (comment-marker)
   35c0319 opencode-deepseek-v4.1-flash-1017: fix(sync): контакт — ключ company+contactId, ID мультиполей, хеш после успеха (contact-fix)
   4032dee chore(wip): snapshot 20261207T132001Z
   ```

4. **Состав изменений — PASS.** Вывод `git diff origin/main...HEAD --stat`:

   ```text
    docs/2026-12-07-final-audit.md |  60 ++++++++++++
    docs/TIMELINE.md               |   1 +
    specs/002-final-audit/plan.md  |  26 ++++++
    specs/002-final-audit/spec.md  |  36 +++++++
    specs/002-final-audit/tasks.md |  13 +++
    src/SyncEngine.php             | 208 ++++++++++++++++++++++++++++++++++-------
    tests/test_sync.php            | 115 +++++++++++++++++++++--
    7 files changed, 418 insertions(+), 41 deletions(-)
   ```

5. **Маркеры в `src/SyncEngine.php` — PASS.** Дословный вывод 3 команд `grep -c` в порядке задания:

   ```text
   1
   2
   2
   ```

6. **Рабочее дерево — PASS.** После завершения проверок `git status --porcelain` вернул rc=0. Вывод пустой, 0 строк.

PASSPORT: FAIL: gate вернул rc=1 (sync, cli), в origin/main..HEAD вместо f53fd00 найден 4032dee.
