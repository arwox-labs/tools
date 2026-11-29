Затронул KINT: перед `demoBookingCard(...)` добавлен один запрос реквизитов контрагента; при ошибке пишется сообщение в `error_log`, карточка продолжает собираться.

В `demo/index.php` добавлены строка реквизитов, кнопка B24 со скрываемой секцией и расширенные ширина и отступы окна. Другие секции не переставлял.

Проверки:

```text
$ php -l demo/index.php
No syntax errors detected in demo/index.php
$ grep -c "b24-fields-toggle" demo/index.php
2
$ grep -c "max-width:min(1680px,96vw)" demo/index.php
1
$ grep -c "Реквизиты" demo/index.php
7
```
