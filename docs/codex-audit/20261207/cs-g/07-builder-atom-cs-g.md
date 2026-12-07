### Что сделано

Изменены только 3 разрешённых файла: [codesize-check.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/codesize-check.php), [codesize-baseline.json](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/codesize-baseline.json) и [решение codesize-ratchet](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/decisions/2026-12-07-codesize-ratchet.md).

Чекер измеряет методы с именами только внутри именованных классов. Замыкания, стрелочные функции и анонимные классы не становятся измеряемыми символами; их вложенные тела исключаются из метрики сложности внешнего метода. Baseline теперь хранит JSON-объект со стабильными ключами `Class::method|rule`.

### Проверки

- `php bin/codesize-check.php` → пустой вывод, `rc=0`.
- Baseline без 1 записи → `BookingRegistry::backfillEmptyStatusEnums CyclomaticComplexity 12`, `rc=1` — ровно 1 строка.
- Baseline с заниженной метрикой → `BookingRegistry::observe CyclomaticComplexity 32`, `rc=1` — ровно 1 строка.
- Вставка пустой строки в `src/BookingRegistry.php` → `rc=0`; файл восстановлен, `git diff -- src/BookingRegistry.php` пуст.
- Запуск из `/tmp` → пустой вывод, `rc=0`.
- `bash bin/check.sh` сначала завершился с ошибкой PHPStan; после исправления проверки типа повторный запуск дал `GATE: PASS`, `rc=0`. Итого гейт запускался 2 раза.
- `git diff --check` → `rc=0`; в baseline `stdClass`, 32 записи.

### Итог

**Реализовано.** Коммита и отправки нет. KINT не затрагивался.

✅ Метрики именованных методов имеют стабильные ключи.  
Доказательство: `php bin/codesize-check.php` → пустой вывод, `rc=0`.

**Дальнейшие шаги**

- Дальнейших действий с моей стороны нет.
- Выбор владельца не требуется.
