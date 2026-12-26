# sd-6 — safe-delete: политика по содержимому, file→dir, operation_root

## Goal
Снять именные блокировки safe-delete: допуск отслеживаемых чистых файлов, file→dir, копия в BK и secret-gate для неотслеживаемых, deps предупреждение, clients без спец-запрета.

## Files
- bin/safe-delete
- bin/safe-delete-test

## Contract
REMOVES: bin/safe-delete 85
Старые ветви безусловных отказов по имени заменены проверкой `tracked_head_ok`/`named_path_ok`, содержимым через `secret-gate` и копией в `BK`.

## Roadmap
- [x] operation_root для file; file→dir
- [x] именные запреты → secret-gate + BK
- [x] тесты 8/8, rerun 15/15, жёсткие негативы 11/11

## Checks
- bash bin/safe-delete-test: новые 8/8 PASS; rerun 15/15.

## Prohibitions
- Не ослаблять secrets/.env/*.pem/*.key/BK/конфиги агентов.

## Fail condition
Секрет удалён; жёсткий запрет ослаблен; удаление без копии.
