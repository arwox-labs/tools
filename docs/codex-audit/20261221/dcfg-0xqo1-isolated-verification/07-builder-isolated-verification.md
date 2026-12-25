PASS

**Реализовано `dcfg-0xqo1`.** Операторская проверка регистрации `kint-dev` работает через существующий Flask callback. Она использует отдельные cookie и временное хранилище, проверяет привязанные к браузеру `state` и PKCE S256, однократно принимает callback и сравнивает профиль с тестовыми привязками. Ответ содержит только категорию результата. Прикладная сессия и запись `registration_acceptance` не создаются. Штатный callback КИНТ по-прежнему перенаправляется в КИНТ.

**Проверки.** 7 из 7 целевых тестов прошли. В полном наборе прошли 248 из 249 тестов, 1 ручной тест живой регистрации пропущен. Gitleaks и `git diff --check` прошли.

**Файлы патча.** [Маршруты Flask](/root/workspaces/projects/yandex/yandex-sso/demo/routes.py), [операторская форма](/root/workspaces/projects/yandex/yandex-sso/demo/registration_verification.py), [запуск демо](/root/workspaces/projects/yandex/yandex-sso/demo/run.py), [проверка в SDK](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/registration_verification.py), [загрузчик регистраций](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/applications.py), [OAuth-попытки](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/attempts.py), [тесты](/root/workspaces/projects/yandex/yandex-sso/tests/test_registration_verification.py).

**Для живой проверки** нужны тестовые привязки для той же регистрации, ключ оператора, исключение чувствительных данных из журналов и штатный перезапуск существующего Flask-демо. Активную конфигурацию и службу не менял. Обычный вход, ротация сессии и доступ к заявкам КИНТ требуют отдельной сквозной проверки. [Инструкция по включению и откату](/root/workspaces/projects/yandex/yandex-sso/docs/REGISTRATION-VERIFICATION.md)
