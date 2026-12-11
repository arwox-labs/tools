## Симптом

Проверка `card carries resolved PDF capability through cache` дважды запрашивает карточку `card-form-good`. Первый запрос возвращает HTTP 502, а поле `invoices.pdf` отсутствует в обоих ответах. Тест ожидает `[200, true, true]` (`tests/test_demo.php:2780–2787`).

## Где слой

Сбой происходит при сборке карточки `action=card`. Обработчик читает кэш `card:v2:<id>` в `demo/index.php:979–980`. При промахе он определяет доступность печатной формы в `demo/index.php:998–1004`. Сборщик помещает флаг в `invoices.pdf` (`demo/lib.php:1073`), а обработчик записывает готовую карточку в кэш (`demo/index.php:1138–1139`). Сам файл отдаёт `action=invoice-pdf`: заголовок `application/pdf` устанавливается в `demo/index.php:1316`, байты выводятся в `demo/index.php:1319`.

## Причина

**Гипотеза подтверждена.** В `demo/index.php:1027` обработчик карточки вызывает `demoGuestPhoneMap($dbPath)`, хотя `$dbPath` инициализируется в другой ветке, `action=list` (`demo/index.php:625`, `demo/index.php:647`). Функция требует `string` (`demo/lib.php:61`). Изолированный вызов подтвердил `TypeError` при передаче `null`. Обработчик перехватывает исключение и возвращает 502 (`demo/index.php:1147–1149`). Запись карточки на строке 1139 пропускается, поэтому повторный запрос попадает в ту же ветку.

## Правка

В `demo/index.php:1027` получить путь из конфигурации при вызове функции. Метод `Config::dbPath()` возвращает `string` (`src/Config.php:115`).

```php
$guestPhoneMap = demoGuestPhoneMap((new Config())->dbPath());
```

## Проверка правки

Из корня `kint-b24` выполнить:

```bash
php tests/test_demo.php 2>&1 | grep -Fx '  [PASS] card carries resolved PDF capability through cache'
```

До правки ожидается код выхода `1`. После правки ожидаются строка `[PASS]` и код `0`: первый ответ имеет статус 200, а оба ответа содержат `invoices.pdf=true`. В текущем сеансе воспроизведён `TypeError`. Полный HTTP-тест после правки не запускался.
