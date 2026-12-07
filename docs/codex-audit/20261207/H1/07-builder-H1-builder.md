## Что сделано

В `bin/setup-card-labels.php` удалена проверка `FILTER_LABEL`. Для `--verify` чтение `LIST_COLUMN_LABEL` запрашивает русскую локаль; конфигурации scope=P и scope=C по-прежнему проверяются на наличие всех 39 полей.

## Что это значит

`php -l` и `bash bin/check.sh` прошли. `--verify` завершился с кодом `1`: у 2 полей список фактически возвращает код поля как `LIST_COLUMN_LABEL`, хотя `EDIT_FORM_LABEL` у них человеческий. Проверка через `crm.deal.userfield.get` подтвердила это; документация Bitrix описывает `LANG` для получения подписей в `userfield.list` и `userfield.get` для подписей на всех языках ([list](https://apidocs.bitrix24.com/api-reference/crm/deals/user-defined-fields/crm-deal-userfield-list.html), [get](https://apidocs.bitrix24.com/api-reference/crm/deals/user-defined-fields/crm-deal-userfield-get.html)). Исправлять запись подписей запрещено условиями атома, поэтому требование успешного `--verify` не выполнено.

## Итог: заблокировано

Затронут только `bin/setup-card-labels.php`. Команды и результаты:

```text
php -l bin/setup-card-labels.php
No syntax errors detected in bin/setup-card-labels.php
exit_code=0

php bin/setup-card-labels.php --verify
VERIFY FAILED: fields=UF_CRM_KINT_KINT_SOURCED,UF_CRM_KINT_PAYMENT_STATUS_ENUM
labels=39 personal=39 company=39
exit_code=1

bash bin/check.sh
GATE: PASS
exit_code=0
```

✅ Ложное требование `FILTER_LABEL` убрано — проверить владельцу можно командой `php bin/setup-card-labels.php --verify`; сейчас она показывает фактическое расхождение 2 подписей.  
⚪ Проверяет агент: `bash bin/check.sh` → `GATE: PASS`.

### Дальнейшие шаги

- Чтобы `--verify` вернул `0`, значения `LIST_COLUMN_LABEL` у 2 указанных полей должны отличаться от кодов полей.
- В рамках этого атома запись подписей запрещена, поэтому критерий успешного `--verify` остаётся невыполненным.
