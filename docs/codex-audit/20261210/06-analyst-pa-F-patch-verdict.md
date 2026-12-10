**ATOM F — данных недостаточно для полного подтверждения безопасности патча на действующем сайте.** Проверка `is_file()` устраняет зафиксированную причину сбоя на PHP 8.5. Наличие нативного `mbstring` на сервере осталось непроверенным.

**Рекомендация — (a).** Поставлять `bootstrap80.php` из той же версии `symfony/polyfill-mbstring` в составе воспроизводимой сборки плагина, поскольку это восстанавливает штатную загрузку на PHP 8 независимо от наличия расширения. [Исходный файл Symfony v1.22.1](https://raw.githubusercontent.com/symfony/polyfill-mbstring/v1.22.1/bootstrap80.php)

### Что сделано

Указанный `beget-ssh` завершился локально с `Permission denied` и кодом `126`. У файла режим `0644`. Установлено **0 SSH-соединений**. Ниже отдельно указаны результаты чтения локального снимка и наблюдения серверного аудита от 10.12.2026.

**Строки загрузчика.** Исходная строка прочитана из `bootstrap.php` в снимке до исправления. Исправленная строка дословно приведена в серверном аудите. Имя резервной копии на сервере — `bootstrap.php.bak-20261210`. Содержимое самой `.bak` и полный diff в этом запуске сверить не удалось. [Исходный загрузчик, строка 14](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/symfony/polyfill-mbstring/bootstrap.php:14) · [Серверный аудит](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:73) · [Запись о резервной копии](/root/workspaces/projects/clients/planeta-autostekla/docs/plans/2026-12-10-php85-incident.md:24)

```diff
-if (\PHP_VERSION_ID >= 80000) {
+if (\PHP_VERSION_ID >= 80000 && is_file(__DIR__.'/bootstrap80.php')) {
     return require __DIR__.'/bootstrap80.php';
 }
```

**Содержимое каталога.** `ls -1` на снимке до патча дал следующий вывод. Последующий серверный аудит отдельно подтвердил отсутствие `bootstrap80.php`. Свежего серверного вывода `sed -n '1,30p'` и `ls -1` нет. [Серверный аудит](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:82)

```text
LICENSE
Mbstring.php
README.md
Resources
bootstrap.php
composer.json
```

| Проверка | Результат |
|---|---|
| Нативный `mbstring` | Серверные `php -m \| grep -i mbstring` и `php -r 'var_dump(function_exists("mb_strlen"));'` не выполнились. Статус расширения и результат `mb_strlen` неизвестны. Для вывода о сайте важен также веб-PHP. Отчёт фиксирует разные версии веб-PHP и CLI. [Отчёт об инциденте](/root/workspaces/projects/clients/planeta-autostekla/docs/plans/2026-12-10-php85-incident.md:33) |
| Composer | В снимке `autoload_files.php:9` и `autoload_static.php:10` указывают на `polyfill-mbstring/bootstrap.php` под одинаковым ключом. Загрузчик выбирает карту и выполняет `require $file`. Остальные совпадения относятся к классам, пространству имён и метаданным пакета. [Карта файлов](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/autoload_files.php:9) · [Выполнение `require`](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/autoload_real.php:69) |
| Версия и обновление | Серверный аудит зафиксировал `caldera-forms 1.9.4`, `active`, `update: none`. На дату аудита WordPress не предлагал обновление. В снимке Composer указывает `symfony/polyfill-mbstring v1.22.1`, ревизию `5232de97ee3b75b0360528dae24e73db49566ab1`. [Версия плагина](/root/workspaces/projects/clients/planeta-autostekla/docs/audits/2026-12-10-live-audit.md:72) · [Версия зависимости](/root/workspaces/projects/clients/planeta-autostekla/backups/20261210/public_html/wp-content/plugins/caldera-forms/vendor/composer/installed.php:170) |

### Что это значит

Для показанного условия поведение меняется только при PHP ≥ 8 и `is_file(...) === false`. На сервере зафиксирован именно случай отсутствующего файла. До патча `require` завершал запрос фатальной ошибкой, после патча выполнение переходит к резервным определениям функций. При наличии обычного файла обе версии выполняют тот же `require`. На PHP < 8 обе переходят к резервным определениям. После реактивации страницы вернули HTTP 200 и содержали разметку Caldera. Отправку формы аудит не проверял. [Отчёт об инциденте](/root/workspaces/projects/clients/planeta-autostekla/docs/plans/2026-12-10-php85-incident.md:28)

### Итог

| Риск по возрастанию | Вариант | Что может сломаться |
|---|---|---|
| 1 — минимальный | **(a) Включить штатный `bootstrap80.php` в сборку.** Для зафиксированной поставки версия — `v1.22.1`. | Файл из другой версии может не совпасть с реализацией `Mbstring.php`. Разовое копирование на сервер потеряется при переустановке. При каждой сборке следует сверять версию зависимости и контрольную сумму файла. |
| 2 — средний | **(c) Хранить guard как `.patch` с манифестом SHA-256.** | Манифест позволяет обнаружить изменение исходника. Пока `bootstrap80.php` отсутствует, недостающие функции определяет старая ветка с другими сигнатурами. При смене версии плагина патч потребует повторной проверки. |
| 3 — максимальный | **(b) Удалить каталог при нативном `mbstring`.** | Когда Composer дойдёт до записи `bootstrap.php`, `require` отсутствующего файла прервёт загрузку. Нативное расширение предоставляет функции `mb_*`, но запись в карте Composer сохраняется. |

### Дальнейшие шаги

- Для закрытия атома нужна свежая проверка на Beget: полный diff с `.bak`, листинг каталога, обе проверки PHP и текущий вывод WP-CLI. Выбор владельца не требуется.
