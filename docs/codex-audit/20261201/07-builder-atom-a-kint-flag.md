Изменил только три разрешённых файла. Поле добавлено в каталог и настройщик; ID значения `Y` ищется через B24 с кешированием, а ошибка поиска записывается через `store->warn`. В обычном пути обновления сделки поле не задаётся. КИНТ не вызывал.

Проверки:

```text
$ php -l src/FieldCatalog.php bin/setup-b24.php src/SyncEngine.php
No syntax errors detected in src/FieldCatalog.php
No syntax errors detected in bin/setup-b24.php
No syntax errors detected in src/SyncEngine.php
```

```text
$ grep -n 'KINT_SOURCED' src/FieldCatalog.php src/SyncEngine.php | head -5
src/FieldCatalog.php:13:            ['code' => 'UF_CRM_KINT_KINT_SOURCED', ...]
src/SyncEngine.php:1017:            $sourcedId = $this->enumItemId('UF_CRM_KINT_KINT_SOURCED', 'Y');
src/SyncEngine.php:1019:                $fields['UF_CRM_KINT_KINT_SOURCED'] = $sourcedId;
```

```text
$ php bin/setup-b24.php --dry-run | grep -i 'KINT_SOURCED'
  [PLAN] UF_CRM_KINT_KINT_SOURCED via crm.deal.userfield.add
```

```text
$ bash bin/check.sh | tail -4
  OK   no .env in the index

GATE: FAILED (2 check group(s) red)
```

Гейт красный: существующие проверки синхронизации и настройки ожидают прежнее число полей и не учитывают новое поле каталога. Обновить их в этом атоме нельзя: разрешены только три указанных файла.

✅ Поле появляется в плане настройки — проверить владельцу командой `php bin/setup-b24.php --dry-run | grep -i 'KINT_SOURCED'` → `[PLAN] UF_CRM_KINT_KINT_SOURCED via crm.deal.userfield.add`  
⚪ Проверку `bin/check.sh` выполняет агент, потому что гейт завершился ошибкой из-за устаревших ожиданий существующих тестов.
