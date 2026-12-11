## Симптом

Проверка `card carries resolved PDF capability through cache` в `tests/test_demo.php:2780–2787` получает HTTP 502, а в обоих ответах отсутствует `invoices.pdf`. Ожидается `[200, true, true]`.

## Где слой

Сбой происходит в серверном обработчике карточки `action=card`. Он читает кэш `card:v2:<id>` в `demo/index.php:979–980`, определяет доступность PDF в `demo/index.php:998–1004`, добавляет флаг `invoices.pdf` в `demo/lib.php:1073` и записывает карточку в `demo/index.php:1138–1139`. Ссылка на печатную форму кэшируется отдельно в `demo/lib.php:577` и `demo/lib.php:603`. Сам PDF отдаёт обработчик `action=invoice-pdf` в `demo/index.php:1316–1320`.

## Причина

При промахе кэша `demo/index.php:1027` передаёт неинициализированную переменную `$dbPath` в `demoGuestPhoneMap()`. Инициализация `$dbPath` в `demo/index.php:640–647` относится к ветке `action=list` (`demo/index.php:625`). Ветка `action=card` начинается в `demo/index.php:970`. Параметр функции требует `string` (`demo/lib.php:61`), поэтому передача `null` вызывает `TypeError`. Обработчик перехватывает ошибку в `demo/index.php:1147–1149` и возвращает JSON ошибки с HTTP 502 до сборки и записи карточки в `demo/index.php:1138–1139`.

## Правка

В `demo/index.php:1027` заменить `demoGuestPhoneMap($dbPath)` на `demoGuestPhoneMap((new Config())->dbPath())`. Получение пути через `Config::dbPath()` уже используется в `demo/index.php:647`. Формат JSON, ключи и сроки жизни кэша, маршрут PDF и обращения к КИНТ сохраняются.

## Проверка правки

```bash
php tests/test_demo.php 2>&1 | grep -Fx '  [PASS] card carries resolved PDF capability through cache'
```

До правки ожидается код выхода `1`. После правки ожидаются строка `[PASS]` для этой проверки и код выхода `0`. При прогоне обработчика на фикстуре из `tests/test_demo.php:2505–2626` исходный код дважды вернул HTTP 502 без `invoices.pdf`. С указанной заменой в памяти оба ответа вернули HTTP 200 и `invoices.pdf=true`. В файловом кэше карточки также записалось `invoices.pdf=true`.
