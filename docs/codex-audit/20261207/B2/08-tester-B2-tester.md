KINT не затрагивал. Изменил только [tests/test_setup.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/test_setup.php): мок сохраняет конфигурацию из `set`, возвращает её через `get`, а тест verify проверяет отсутствующее поле на основе набора UF.

**Вердикт: тесты выявили дефекты; приёмка не пройдена.**

Проверки завершились так:

- `php tests/test_setup.php` — FAIL: `verify reports never field as unexpected drift` и `acknowledged but missing field`.
- `bash bin/check.sh` — `GATE: FAILED`: те же ошибки suite, дрейф реестра методов B24 (`crm.deal.details.configuration.get/set`) и превышение бюджета строк.
- `wc -l tests/*.php` — `9072 total` при лимите `9000`.

В рабочем дереве также уже изменён `bin/setup-b24.php`; я его не редактировал. Его изменения связаны с обнаруженным дрейфом реестра, а менять продуктовый код условия атома запрещают.

✅ Мок конфигурации карточки обновлён — **проверяет агент**, поскольку это тестовый код.  
Доказательство: `bash bin/check.sh` → `GATE: FAILED (3 check group(s) red)`

### Дальнейшие шаги

- Исправить оставшиеся 2 отказа тестов, не ослабляя проверки полей.
- Устранить дрейф реестра методов и сократить тестовый набор до 9000 строк.
