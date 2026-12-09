## Что сделано

Добавлены 2 регрессионных случая только в [tests/test_sync.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_sync.php:2179).

## Что это значит

`php tests/test_sync.php` завершился с `rc=0` и вывел:

```text
[PASS] backfill payment status comes from KINT
[PASS] backfill KINT payment failure omits payment enum
=== Results: 439 passed, 0 failed ===
```

`wc -l tests/test_*.php | tail -1` вывел `8747 total`, что ниже лимита 9000.

`bash bin/check.sh` завершился с `rc=1` и последней строкой `GATE: FAILED (2 check group(s) red)`. Gate отметил `codesize found new violations beyond baseline` и `committing directly on main (branch + PR required)`. Ветка и PR выходят за разрешённые действия этой задачи.

## Итог

**заблокировано**: изменения внесены, целевой тест проходит, но требуемый общий gate не подтвердил приёмку.

### Дальнейшие шаги

- Для этой задачи изменений больше нет; затронут только `tests/test_sync.php`.
- Приёмка атома остаётся заблокированной результатом общего gate.
