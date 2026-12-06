KINT не затрагивал. Изменил только 2 присваивания в `bin/setup-b24.php`, сохранив вызовы через переменные. Приёмка **заблокирована**: проверка реестра завершилась с 5 строками `[DRIFT]`.

Проверки, вывод дословно:

```text
$ php -l bin/setup-b24.php
No syntax errors detected in bin/setup-b24.php
rc=0
```

```text
$ php bin/registry-check.php
[DRIFT] registry-only #setup rest crm.contact.userfield.update
[DRIFT] registry-only #setup rest crm.deal.userfield.update
[DRIFT] registry-only #setup v3 crm.company.field.custom.update
[DRIFT] registry-only #setup v3 crm.contact.field.custom.update
[DRIFT] registry-only #setup v3 crm.deal.field.custom.update
registry drift: 5
rc=1
```

```text
$ php bin/setup-b24.php --verify
deal fields:
  [OK]      UF_CRM_KINT_BOOKING_ID type=string
  [OK]      UF_CRM_KINT_SANATORIUM type=string
  [OK]      UF_CRM_KINT_GUESTS type=integer
  [OK]      UF_CRM_KINT_DATE_FROM type=date
  [OK]      UF_CRM_KINT_DATE_TO type=date
  [OK]      UF_CRM_KINT_ROOM type=string
  [OK]      UF_CRM_KINT_ROOM_CATEGORY type=string
  [OK]      UF_CRM_KINT_BOOKED type=integer
  [OK]      UF_CRM_KINT_TO_PROCESS type=integer
  [OK]      UF_CRM_KINT_INVOICE_ID type=string
  [OK]      UF_CRM_KINT_INVOICE_NUMBER type=string
  [OK]      UF_CRM_KINT_INVOICE_DATE type=date
  [OK]      UF_CRM_KINT_INVOICE_AMOUNT type=double
  [OK]      UF_CRM_KINT_INVOICED_TOTAL type=double
  [OK]      UF_CRM_KINT_PAID_TOTAL type=double
  [OK]      UF_CRM_KINT_BALANCE type=double
  [OK]      UF_CRM_KINT_GC_ARRIVAL type=date
  [OK]      UF_CRM_KINT_GC_DEPARTURE type=date
  [OK]      UF_CRM_KINT_STAY_VARIANT type=string
  [OK]      UF_CRM_KINT_TREATMENT type=string
  [OK]      UF_CRM_KINT_MEAL type=string
  [OK]      UF_CRM_KINT_COMPANY_PHONE type=string
  [OK]      UF_CRM_KINT_COMPANY_NAME type=string
  [OK]      UF_CRM_KINT_DESCRIPTION type=string
  [OK]      UF_CRM_KINT_DAYS type=integer
  [OK]      UF_CRM_KINT_CONTRACT type=string
  [OK]      UF_CRM_KINT_VOUCHER_CATEGORY type=string
  [OK]      UF_CRM_KINT_PAYMENT_ID type=string
  [OK]      UF_CRM_KINT_PAYMENT_NUMBER type=string
  [OK]      UF_CRM_KINT_PAYMENT_DATE type=date
  [OK]      UF_CRM_KINT_PAID_AMOUNT type=double
  [OK]      UF_CRM_KINT_GUEST_DOB type=date
  [OK]      UF_CRM_KINT_GC_NUMBER type=string
  [OK]      UF_CRM_KINT_GC_ROOM type=string
  [OK]      UF_CRM_KINT_ACTUAL_DEPARTURE type=date
  [OK]      UF_CRM_KINT_PLANNED_DEPARTURE type=date
  [OK]      UF_CRM_KINT_KINT_SOURCED type=enumeration
  [OK]      UF_CRM_KINT_PAYMENT_STATUS_ENUM type=enumeration
  [OK]      UF_CRM_KINT_KINT_STATUS_ENUM type=enumeration
contact fields:
  [OK]      UF_CRM_KINT_GUEST_ID type=string
  [OK]      UF_CRM_KINT_GENDER type=string
  [OK]      UF_CRM_KINT_AGE type=integer
company fields:
  [OK]      UF_CRM_KINT_INN type=string
  [OK]      UF_CRM_KINT_KPP type=string
  [OK]      UF_CRM_KINT_COMPANY_PHONE type=string
stages (DEAL_STAGE):
  [OK]      stage NEW
  [OK]      stage INVOICE_SENT
  [OK]      stage PARTIALLY_PAID
  [OK]      stage PAID
  [OK]      stage CHECKED_IN
  [OK]      stage EARLY_CHECKOUT
  [OK]      stage QUESTIONS
  [OK]      stage CHECKED_OUT
  [OK]      stage CANCELED
  [OK]      stage NO_PAYMENT
  [OK]      stage CANCEL_NAG
  [OK]      stage CANCEL_AFTER_PAY
  [OK]      stage TRAVELINE
  [OK]      stage WON
  [OK]      stage LOSE

=== Verify OK: 45 fields and 15 stages present ===
rc=0
```

```text
$ git diff --stat
 bin/setup-b24.php    | 64 ++++++++++++++++++++++++++++++++++++++++++++--------
 docs/b24-methods.txt |  5 ++++
 2 files changed, 60 insertions(+), 9 deletions(-)
rc=0
```

`docs/b24-methods.txt` уже имел незакоммиченные изменения; я его не менял. В `bin/setup-b24.php` тоже были прежние изменения, которые сохранены. Реестр-checker не связывает строковые литералы внутри `match` с вызовами через переменную; устранить `[DRIFT]` в указанных границах не удалось.

### Дальнейшие шаги

- Для устранения `[DRIFT]` потребуется изменение `bin/registry-check.php`, запрещённое заданным списком файлов.
- В CRM запись не запускалась; коммит не создавался.
