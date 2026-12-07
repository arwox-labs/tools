PASSPORT: FAIL: гейт завершился с rc=1, тест sync прерван, snapshot-коммит отличается от ожидаемого, рабочее дерево не чисто.

Проверена ветка `codex/final-audit-20261207`.

1. **Гейт — FAIL.** `bash bin/check.sh` завершился с `rc=1`. Строки проваленных проверок и последняя строка вывода дословно:

   ```text
     FAIL gitleaks: 8 leak(s) in working tree
     FAIL sync
     FAIL cli
     FAIL demo
   ```

   ```text
   GATE: FAILED (4 check group(s) red)
   ```

2. **Счётчик `[FAIL]` — 0, тест sync прерван.** Дословный вывод `php tests/test_sync.php 2>&1 | grep -c '^\[FAIL\]'`:

   ```text
   0
   ```

   Коды завершения процессов — `php rc=255`, `grep rc=1`. Шаблон ищет `[FAIL]` с начала строки, а тест печатает его с отступом. При запуске через гейт зафиксированы ошибка проверки и аварийное завершение:

   ```text
         [FAIL] prod writes are locked by default: got=false expected=true
       PHP Fatal error:  Uncaught RuntimeException: Store: cannot create database directory: . in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php:24
   ```

3. **Коммиты — FAIL.** В диапазоне ровно 4 коммита. У snapshot фактический хеш `4032dee`, ожидался `f53fd00`. Вывод `git log --oneline origin/main..HEAD`:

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

5. **Маркеры в `src/SyncEngine.php` — PASS.** Дословный вывод 3 команд `grep -c` в порядке задания — ключ контакта, маркеры комментария, параметр `start`:

   ```text
   1
   2
   2
   ```

6. **Рабочее дерево — FAIL.** После проверок `git status --porcelain` вывел:

   ```text
   ?? .tmp-verify/
   ```

PASSPORT: FAIL: гейт завершился с rc=1, тест sync прерван, snapshot-коммит отличается от ожидаемого, рабочее дерево не чисто.
