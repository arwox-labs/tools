КИНТ не затронут. Перенёс формирование `UF_CRM_KINT_GUEST_DOB` в [FieldMapper.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/FieldMapper.php:531). В [SyncEngine.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/src/SyncEngine.php:1904) сохранены привязка даты к контакту сделки, очистка старой даты при смене контакта и `unset` при повторе без контакта. Изменил только два разрешённых файла.

**Приёмка не пройдена.** Наборы полей setup и маппера совпадают, но тесты ожидают прежние количества и данные без нового поля. Для зелёного гейта нужно обновить ожидания и тестовые данные в `tests/`, которые находятся за пределами атома.

- `php tests/test_sync.php` → `=== Results: 391 passed, 3 failed ===`. Проверка совпадения наборов полей прошла. Три проверки количества получили `47` вместо `46`, `47` вместо `46` и `44` вместо `43`.
- `bash bin/check.sh` → `GATE: FAILED (2 check group(s) red)`. Упали `sync` и `setup`. В выводе `setup` есть `MISSING UF_CRM_KINT_GUEST_DOB`.

✅ Поле объявлено в маппере, очистка сохранена. Это видно в методе по ссылкам выше.  
Доказательство — `grep -n "UF_CRM_KINT_GUEST_DOB" src/FieldMapper.php src/SyncEngine.php bin/setup-b24.php` → `src/FieldMapper.php:534`, `src/SyncEngine.php:817`, `src/SyncEngine.php:1914`, `bin/setup-b24.php:70`.
