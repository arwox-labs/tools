# Паспорт: разблокировка автономной работы агентов в ytDownloader, 07.12.2026

Проверяющий: `codex-role verifier`, модель `gpt-6.2-astra`, `RUNNER role=verifier model=gpt-6.2-astra sandbox=workspace-write rc=0 bytes=1377 atom_sha=7a85ae652e`.

| # | Критерий | Дословный вывод | Итог |
|---|---|---|---|
| 1 | Контракт агентов и команды запуска | `75` строк, `xvfb-run` → `2`, `no-sandbox` → `2` | пройдено |
| 2 | Проектная инструкция совпадает с защитой ветки | `grep -c '0 ревью'` → `1` | пройдено |
| 3 | Флаг инициализации | `STATE=ready` | пройдено |
| 4 | Решение о разблокировке | `82` строки, разделов `6` | пройдено |
| 5 | PR в истории проекта | `#31`, `#30`, `#29` | пройдено |
| 6 | Настройки переданы живой сессии | `AGENT-CONTRACT` в панели `cl:1.0` → `1` | пройдено |
| 7 | Гейты делегирования и тодо | `delegation-gate-test: 6/6 ok`, `todo-gate-test: 4/4 ok` | пройдено |

Состояние защиты main (отдельный замер лида):
`gh api repos/arwox-labs/ytDownloader/branches/main/protection --jq '{sig:.required_signatures.enabled,rev:.required_pull_request_reviews.required_approving_review_count,lin:.required_linear_history.enabled,adm:.enforce_admins.enabled}'` → `{"adm":true,"lin":true,"rev":0,"sig":true}`.

Вердикт проверяющего дословно: `PASSPORT: PASS`.

PASSPORT: PASS