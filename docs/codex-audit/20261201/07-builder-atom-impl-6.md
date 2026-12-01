KINT не затрагивал; `ChangeGuestParameters` не вызывал. Исправил распаковку CheckGuest в [SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1991) и [demo/index.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/index.php:1111). В тест добавил две проверки для отсутствующей карты: тик возвращает `0`, `crm.deal.update` не вызывается.

Проверки:

```text
php -l src/SyncEngine.php && php -l demo/index.php
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in demo/index.php
```

```text
grep -n "payload\['Result'\] ?? \$payload" src/SyncEngine.php demo/index.php
src/SyncEngine.php:1991:                $result = is_array($payload) ? ($payload['Result'] ?? $payload) : null;
demo/index.php:1111:                    $result = is_array($payload) ? ($payload['Result'] ?? $payload) : null;
```

```text
php tests/test_sync.php | tail -3
[sync] invoice[invoice-pdf-failure] PDF attachment failed: RuntimeException

=== Results: 367 passed, 0 failed ===
```

```text
bash bin/check.sh | tail -4
  OK   on branch codex/2026-12-01-guestcard (not main/master)
  OK   no .env in the index

GATE: PASS
```

✅ Разбор ответа и проверки отсутствующей карты исправлены — владелец может сверить результаты по командам выше.  
Доказательство: `bash bin/check.sh | tail -4` → `GATE: PASS`
