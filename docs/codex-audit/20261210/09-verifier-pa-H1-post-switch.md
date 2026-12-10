# H1 — проверка после переключения Super Page Cache, 2026-12-10

**Вердикт проверки — BLOCKED.** В среде проверки DNS не разрешил имена сайта и SSH-хоста. HTTP-ответы и данные WordPress получить не удалось. Оснований подтвердить поломку сайта или принять переключение кэша нет.

## Паспорт проверки

| command | verbatim output |
|---|---|
| `curl -sSI --max-time 15 https://planeta-autostekla.ru/` | `curl: (6) Could not resolve host: planeta-autostekla.ru` |
| `curl -sSI --max-time 15 https://planeta-autostekla.ru/wp-admin/` | `curl: (6) Could not resolve host: planeta-autostekla.ru` |
| `/root/workspaces/projects/clients/planeta-autostekla/scripts/beget-ssh 'pwd'` | `ssh: Could not resolve hostname autostsp.beget.tech: Temporary failure in name resolution` |

## Результаты по критериям

| Критерий | Вердикт | Свидетельство |
|---|---|---|
| Форма `CF5e36f80c9f51e`, попап и новая запись в БД | BLOCKED | Выполнено 0 отправок. Сценарий поддерживает выбор формы через `PA_FORM_IDS`, но при запуске записывает скриншот и дополняет файл отчёта. Условия запуска запрещают запись файлов. Попап не проверен, новый `id` не установлен. |
| Главная страница возвращает `200` и обслуживается новым кэшем | BLOCKED | `curl` завершился с кодом `6` до получения HTTP-статуса и заголовков. Значение опции WordPress также не получено. |
| После запросов появились файлы страничного кэша | BLOCKED | SSH завершился с кодом `255` до выполнения удалённой команды. Состояние `wp-content/cache/` неизвестно. |
| `/wp-admin/` перенаправляет на вход без публичного кэширования | BLOCKED | HTTP-ответ не получен. Статус, `Location` и `Cache-Control` неизвестны. |

**Дальнейшие шаги**

- Повторить H1 в среде с доступом к сайту и Beget SSH, где разрешена запись штатных артефактов сценария. Выполнить 1 отправку и сверить новую запись с формой. Выбор владельца не требуется.

PASSPORT: FAIL: новый id формы, HTTP 200 и обслуживание страницы новым кэшем не подтверждены.
