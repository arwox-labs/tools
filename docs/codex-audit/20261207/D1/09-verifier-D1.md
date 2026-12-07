# Приёмка D1 · 07.12.2026

Рабочий каталог проверок — `/root/workspaces/projects/clients/sanatory-avto/kint-b24`. Ветка — `codex/card-config-20261207`.

## 1. Состав секции kint — PASS

В общей конфигурации категории 0 найдена 1 секция `kint`. Все 39 имён из реестра совпали с элементами секции с учётом кратности. Пропущенных и лишних элементов — 0.

## 2. Флаги полей — PASS

У всех 39 полей `SHOW_IN_LIST=Y` и `IS_SEARCHABLE=Y`. В столбце `SHOW_FILTER` получены только `S` и `E`.

### Команда и вывод для пунктов 1 и 2

Столбцы строк полей — `FIELD_NAME SHOW_IN_LIST IS_SEARCHABLE SHOW_FILTER`.

Команда

```bash
set -e
B24_WEBHOOK="$(php -r 'require "autoload.php"; $c=new KintB24\Config(); echo $c->b24WebhookUrl();')"
export B24_WEBHOOK
case "$B24_WEBHOOK" in
  https://b24-bit835.bitrix24.ru/*) echo 'portal=b24-bit835.bitrix24.ru' ;;
  *) echo 'portal identity mismatch'; exit 2 ;;
esac
python3 - <<'PY'
import json
import subprocess
from collections import Counter

def read(method, *args):
    raw = subprocess.check_output(['/root/workspaces/tools/b24', method, *args])
    return json.loads(raw)

fields = read('crm.deal.userfield.list', '--all')
fields = [f for f in fields if f['FIELD_NAME'].startswith('UF_CRM_KINT_')]
expected = Counter(f['FIELD_NAME'] for f in fields)
print('catalog_fields=', len(fields), sep='')
bad = []
for f in sorted(fields, key=lambda f: f['FIELD_NAME']):
    flags = [f.get(k) for k in ('SHOW_IN_LIST', 'IS_SEARCHABLE', 'SHOW_FILTER')]
    print(f['FIELD_NAME'], *flags)
    if flags[:2] != ['Y', 'Y'] or flags[2] in (None, '', 'N'):
        bad.append(f['FIELD_NAME'])
print('flag_violations=', bad, sep='')
card = read('crm.deal.details.configuration.get', 'EXTRA[dealCategoryId]=0', 'scope=C')
if isinstance(card, dict):
    card = card['data']
sections = [s for s in card if s['name'] == 'kint']
actual = Counter(e['name'] for s in sections for e in s['elements'])
print('kint_sections=', len(sections), sep='')
print('section_fields=', sum(actual.values()), sep='')
print('missing=', sorted((expected - actual).elements()), sep='')
print('extra=', sorted((actual - expected).elements()), sep='')
print('catalog_duplicates=', sorted(k for k, v in expected.items() if v > 1), sep='')
PY
```

Дословный вывод

```text
portal=b24-bit835.bitrix24.ru
catalog_fields=39
UF_CRM_KINT_ACTUAL_DEPARTURE Y Y E
UF_CRM_KINT_BALANCE Y Y E
UF_CRM_KINT_BOOKED Y Y E
UF_CRM_KINT_BOOKING_ID Y Y S
UF_CRM_KINT_COMPANY_NAME Y Y S
UF_CRM_KINT_COMPANY_PHONE Y Y S
UF_CRM_KINT_CONTRACT Y Y S
UF_CRM_KINT_DATE_FROM Y Y E
UF_CRM_KINT_DATE_TO Y Y E
UF_CRM_KINT_DAYS Y Y E
UF_CRM_KINT_DESCRIPTION Y Y S
UF_CRM_KINT_GC_ARRIVAL Y Y E
UF_CRM_KINT_GC_DEPARTURE Y Y E
UF_CRM_KINT_GC_NUMBER Y Y S
UF_CRM_KINT_GC_ROOM Y Y S
UF_CRM_KINT_GUESTS Y Y E
UF_CRM_KINT_GUEST_DOB Y Y E
UF_CRM_KINT_INVOICED_TOTAL Y Y E
UF_CRM_KINT_INVOICE_AMOUNT Y Y E
UF_CRM_KINT_INVOICE_DATE Y Y E
UF_CRM_KINT_INVOICE_ID Y Y S
UF_CRM_KINT_INVOICE_NUMBER Y Y S
UF_CRM_KINT_KINT_SOURCED Y Y E
UF_CRM_KINT_KINT_STATUS_ENUM Y Y E
UF_CRM_KINT_MEAL Y Y S
UF_CRM_KINT_PAID_AMOUNT Y Y E
UF_CRM_KINT_PAID_TOTAL Y Y E
UF_CRM_KINT_PAYMENT_DATE Y Y E
UF_CRM_KINT_PAYMENT_ID Y Y S
UF_CRM_KINT_PAYMENT_NUMBER Y Y S
UF_CRM_KINT_PAYMENT_STATUS_ENUM Y Y E
UF_CRM_KINT_PLANNED_DEPARTURE Y Y E
UF_CRM_KINT_ROOM Y Y S
UF_CRM_KINT_ROOM_CATEGORY Y Y S
UF_CRM_KINT_SANATORIUM Y Y S
UF_CRM_KINT_STAY_VARIANT Y Y S
UF_CRM_KINT_TO_PROCESS Y Y E
UF_CRM_KINT_TREATMENT Y Y S
UF_CRM_KINT_VOUCHER_CATEGORY Y Y S
flag_violations=[]
kint_sections=1
section_fields=39
missing=[]
extra=[]
catalog_duplicates=[]
```

## 3. Методы и реестр — PASS

Методы get и set присутствуют в обоих файлах. Проверка реестра завершилась с кодом 0.

Команда

```bash
grep -n "crm.deal.details.configuration" bin/setup-b24.php docs/b24-methods.txt
php bin/registry-check.php
printf 'registry_exit=%s\n' "$?"
```

Дословный вывод

```text
bin/setup-b24.php:667:        kintSetupCheckWrite($b24->call('crm.deal.details.configuration.set', [
bin/setup-b24.php:678:    $result = $b24->call('crm.deal.details.configuration.get', [
bin/setup-b24.php:763:            echo "  [PLAN] crm.deal.details.configuration.set scope=C EXTRA[dealCategoryId]=0\n";
docs/b24-methods.txt:24:crm.deal.details.configuration.get rest #setup
docs/b24-methods.txt:25:crm.deal.details.configuration.set rest #setup
registry drift: 0
registry_exit=0
```

## 4. Полный гейт — BLOCKED

Каталог проекта смонтирован в режиме `ro`. Команда `bash bin/check.sh` пропущена по условию пункта 4. Итог приёмки основан на проверенных пунктах 1–3.

Команда

```bash
findmnt -T . -no TARGET,VFS-OPTIONS
if test -w .; then bash bin/check.sh; else echo 'BLOCKED: project directory is read-only'; fi
```

Дословный вывод

```text
/      ro,nosuid,nodev,relatime
BLOCKED: project directory is read-only
```

PASSPORT: PASS
