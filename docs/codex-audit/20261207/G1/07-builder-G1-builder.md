## Что сделано

В `bin/fix-card-fields.php` заменены 2 склеенные строки на полные литералы `crm.deal.details.configuration.get` и `crm.deal.details.configuration.set`. Поведение скрипта не менялось.

## Что это значит

Dry-run и синтаксис проходят. Проверка реестра завершилась с `registry drift: 2`: детектор относит методы к `#sync`, а в `docs/b24-methods.txt` они записаны как `#setup`. Устранить это расхождение в пределах разрешённого файла нельзя: менять реестр и детектор запрещено.

## Итог

**заблокировано** — целевой критерий drift 0 не выполнен. Изменён только файл задания; коммит не создавался.

- ⚪ Drift проверяет агент, потому что это проверка репозитория.
- Доказательство: `php bin/registry-check.php` → `[DRIFT] code-only #sync rest crm.deal.details.configuration.get`, `[DRIFT] code-only #sync rest crm.deal.details.configuration.set`, `registry drift: 2`, код `1`.
- ✅ Dry-run показывает 39 меток. Доказательство: `php bin/fix-card-fields.php --dry-run` → `labels=39 personal=39 company=0`, код `0`.
- ✅ Синтаксис корректен. Доказательство: `php -l bin/fix-card-fields.php` → `No syntax errors detected in bin/fix-card-fields.php`.

### Дальнейшие шаги

- Чтобы получить `registry drift: 0`, нужно согласовать корректировку scope классификации или записи реестра.
- Владелец выбирать это сейчас не обязан; атом передан как заблокированный из-за несовместимых ограничений.
