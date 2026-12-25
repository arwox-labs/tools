# Паспорт dcfg-3x4dg — PHPStan verifier preflight

## Изменение

В `tools/bin/codex-role` сохранён существующий механизм запуска и добавлен узкий preflight для роли `verifier` перед резервированием попытки. Он распознаёт только явный пункт `- [ ] PHPStan local: <config>` внутри существующей секции `Checks` или `Проверки`. Для статической конфигурации с `tmpDir`, разрешающимся внутри writable artifact root, preflight пропускает запуск; для неподдерживаемой, динамической или недоступной конфигурации выводит `RUNNER role=verifier rc=2 reason=phpstan-environment-unavailable route=tester` и завершает запуск до `atom-attempts reserve`. Не-маркированные проверки остаются без изменений.

Prompt требует tester receipt только для помеченной локальной PHPStan проверки. Он не утверждает, что модель может выполнить preflight до reservation; машинная проверка находится в launcher. Неизвестные includes и динамические config остаются ограничением и маршрутизируются к tester.

## Источник и установка

- Источник: `/root/workspaces/tools/bin/codex-role`.
- Итоговый SHA-256: `0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54`.
- Installed path `/root/workspaces/projects/.bin/codex-role` разрешается в тот же source и имеет тот же SHA-256.
- Предыдущий локальный diff launcher сохранён. Другие незавершённые изменения в `bin/codex-role-test` и `bin/codex-role-lock-test` не изменялись.

## Проверки и пределы доказательства

- После последнего изменения: `bash -n /root/workspaces/tools/bin/codex-role` — rc `0`; `git -C /root/workspaces/tools diff --check -- bin/codex-role` — rc `0`.
- На точном SHA `0c706e0cca99d5bc83c58bcc4a1959ff7afedfddd14840fb5477695993eeec54` независимая штатная проверка: `codex-role-test` — `62 passed, 0 failed`; `codex-role-lock-test` — `8 passed`; `codex-role-writable-test` — `10 passed, 0 failed`; `git diff --check -- bin/codex-role` — rc `0` без вывода. SHA до/после независимой проверки совпал.
- Rule 37 применён через `context.md:114`: обязательный marker, маршрут UNKNOWN к tester и отдельная проверка verifier exact receipt.
- Точную PHPStan tester receipt, связанную с хешами входных PHP-файлов и конфига, версией инструмента, выводом и кодом возврата, не обнаружено. Tester может писать в проектном writable root, но успешный PHPStan запуск и полнота такой квитанции фактически не подтверждены; функциональные suite результаты не заменяют эту квитанцию.
- Live модель, PHPStan, клиентские проекты, активные конфиги и сессии не затрагивались.

**PASSPORT: PARTIAL — локальные suite и diff PASS на точном SHA; динамическая tester receipt PHPStan отсутствует.**
