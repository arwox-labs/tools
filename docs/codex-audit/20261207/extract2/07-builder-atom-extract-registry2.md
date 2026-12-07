## Что сделано

Вынесены методы реестра в `BookingRegistry`; в `SyncEngine` заменены 3 вызова. Изменены только [SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php) и [BookingRegistry.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/BookingRegistry.php). Новые тесты не добавлялись.

## Что это значит

Перенос выполнен, но обязательные проверки не прошли:

- `bash bin/check.sh` → `GATE: FAILED (3 check group(s) red)`, rc=1. Гейт сообщил об ошибке PHPStan в `BookingRegistry.php:296` и сбоях `sync`/`smoke`.
- `php tests/test_sync.php 2>&1 | tail -1` → завершение с ошибкой `Call to a member function b24WebhookUrl() on null` в `BookingRegistry.php:246`; ожидаемого `ALL GREEN` нет.
- `wc -l src/SyncEngine.php` → `2852 src/SyncEngine.php`.

## Итог

**заблокировано** — критерии приёмки требуют зелёного гейта и успешного `test_sync.php`. Исправление ошибки `Config = null` потребовало бы менять поведение при ошибках, что запрещено атомом. Индекс Codebase Memory недоступен в текущих инструментах.

⚪ Проверки выполнялись агентом: приведены команды и их фактические результаты; агентский критерий по длине файла выполнен, остальные критерии не пройдены.

### Дальнейшие шаги

- Нужна отдельная техническая постановка на устранение ошибок `Config = null` и PHPStan, поскольку это выходит за запрет изменения поведения.
- Коммит и другие действия с Git не выполнялись.
