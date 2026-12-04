Проверка выполнена на ветке `codex/fields-gaps`. В таблице приведены дословные строки вывода, определяющие результат каждой проверки.

| V1..V5 | PASS/FAIL | Команда | Дословный вывод |
|---|---|---|---|
| V1 | FAIL · rc=1 | `bash bin/check.sh` | `  FAIL sync`<br>`  FAIL cli`<br>`  FAIL setup`<br>`GATE: FAILED (3 check group(s) red)` |
| V2 | PASS · rc=0 | `php bin/registry-check.php` | `registry drift: 0` |
| V3 | FAIL · rc=255 | `php tests/test_sync.php` | `  [FAIL] prod writes are locked by default: got=false expected=true`<br>`PHP Fatal error:  Uncaught RuntimeException: Store: cannot create database directory: . in /root/workspaces/projects/clients/sanatory-avto/kint-b24/src/Store.php:24` |
| V3 | PASS · rc=0 | `php tests/test_smoke.php` | `=== Results: 36 passed, 0 failed ===` |
| V4 | PASS · rc=0 | `php bin/setup-b24.php --verify` | `  [OK]      UF_CRM_KINT_GUEST_DOB type=date`<br>`=== Verify OK: 41 fields and 13 stages present ===` |
| V5 | PASS · rc=0 | `grep -n "has no individual id" src/SyncEngine.php` | `1819:                $this->store->warn("guest[$index] has no individual id");` |
| V5 | FAIL · rc=0 · совпадения в 2 из 3 файлов, `src/FieldMapper.php` отсутствует в выводе | `grep -n "UF_CRM_KINT_GUEST_DOB" src/SyncEngine.php src/FieldMapper.php bin/setup-b24.php` | `src/SyncEngine.php:817:        unset($command['params']['fields']['CONTACT_ID'], $command['params']['fields']['UF_CRM_KINT_GUEST_DOB']);`<br>`src/SyncEngine.php:1910:        return ['UF_CRM_KINT_GUEST_DOB' => $birthdate ?? ''];`<br>`bin/setup-b24.php:70:    ['FIELD_NAME' => 'UF_CRM_KINT_GUEST_DOB', 'USER_TYPE_ID' => 'date', 'EDIT_FORM_LABEL' => ['ru' => 'КИНТ: Дата рождения гостя', 'en' => 'KINT: Guest birth date']],` |
| V5 | PASS · rc=0 | `grep -n "duplicate.findbycomm" src/SyncEngine.php` | `1991:                $result = $this->b24->call('crm.duplicate.findbycomm', [` |

VERDICT: FAILED (V1, V3, V5)
