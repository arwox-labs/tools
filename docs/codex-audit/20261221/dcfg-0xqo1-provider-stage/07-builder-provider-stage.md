**dcfg-0xqo1 — реализовано.** Аудит callback различает 6 известных этапов `provider_error`. При отклонённом HTTP-ответе он сохраняет только класс статуса. Тесты подтвердили, что произвольные данные не попадают в журнал, а `token_invalid` сохраняет прежний формат.

Изменены 5 файлов:

- [yandex_sso/callback.py](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/callback.py)
- [yandex_sso/yandex.py](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/yandex.py)
- [yandex_sso/audit.py](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/audit.py)
- [tests/test_callback.py](/root/workspaces/projects/yandex/yandex-sso/tests/test_callback.py)
- [tests/test_controls.py](/root/workspaces/projects/yandex/yandex-sso/tests/test_controls.py)

Регрессия воспроизведена до правки. После правки прошли 28 целевых тестов и `git diff --check`. Полный прогон в `.venv` — 233 прошли, 1 живая проверка регистрации пропущена.

PASS
