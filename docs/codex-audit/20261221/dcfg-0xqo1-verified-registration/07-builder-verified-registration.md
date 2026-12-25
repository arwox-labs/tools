**Что сделано.** Реализован допуск dev KINT через серверный мост. В режиме `production` мост выдаёт сессию только для сервиса, закреплённого в серверной конфигурации, при точном совпадении `client_id` и `redirect_uri` с записью о приёмке из защищённого реестра. Для входа также нужна предварительная привязка `(yandex_oauth, client_id, psuid)` к 1 действующей локальной записи. Совпадения контакта недостаточно.

**Проверки.** До правок регрессионный прогон упал. После правок прошли все 8 целевых тестов. Полный набор — 241 тест прошёл, 1 тест живой регистрации пропущен. Gitleaks и `git diff --check` прошли.

**Файлы.** [applications.py](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/applications.py), [service_bridge.py](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/service_bridge.py), [callback.py](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/callback.py), [identity.py](/root/workspaces/projects/yandex/yandex-sso/yandex_sso/identity.py), [policy.py](/root/workspaces/projects/yandex/yandex-sso/demo/policy.py), [test_verified_registration.py](/root/workspaces/projects/yandex/yandex-sso/tests/test_verified_registration.py), [OWNER-SETUP.md](/root/workspaces/projects/yandex/yandex-sso/docs/OWNER-SETUP.md).

**Итог.** Патч реализован и проверен локально. Развёртывание, живая приёмка и активация dev KINT остаются отдельными этапами. Рабочий реестр и Git не изменялись.

PASS
