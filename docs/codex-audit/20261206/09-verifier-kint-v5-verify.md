Проверены ветка `codex/kint-new-portal-run` и HEAD `872ca9f`. Шесть критериев прошли. Гейт и проверка идемпотентности получили `SANDBOX-LIMIT`.

| Критерий | Вердикт | Команда | Вывод |
|---|---|---|---|
| 1. Гейт | SANDBOX-LIMIT | `bash bin/check.sh` с сохранением кода возврата и `tail -3` | `rc=1` · `GATE: FAILED (2 check group(s) red)` · группы `cli`, `sync`<br>`[ERROR] cannot create DB directory: /root/workspaces/projects/clients/sanatory-avto/kint-b24/tests/cli-missing-db-241-4841ebef` |
| 2. Стадии портала | PASS | `php -r`, вызов `crm.status.list` с `filter=["ENTITY_ID"=>"DEAL_STAGE"]` и сортировкой по `SORT` | `count=15`. Все 15 ожидаемых кодов присутствуют, запрещённых кодов нет. Строки ответа приведены ниже. |
| 3. Совпадение с кодом | PASS | `php -r`, загрузка `autoload.php`, вызов `crm.status.list` и сравнение `STATUS_ID`, `NAME`, `SORT` с `$dealStages` и `$systemStages` из `bin/setup-b24.php` | `code=15 portal=15 differences=0` |
| 4. Схема полей | PASS | `php bin/setup-b24.php --verify` | `rc=0`<br>`=== Verify OK: 51 fields and 15 stages present ===` |
| 5. Идемпотентность | SANDBOX-LIMIT | `php bin/sync.php --only=bookings --dry-run 2>&1 \| tail -8` | `rc=1` · `[ERROR] cannot create DB directory: /var/lib/kint-b24`<br>Запуск остановился до формирования плана. Число запланированных `crm.deal.add` не установлено. |
| 6. Сделки | PASS | `php -r`, вызов `crm.deal.list` с выборкой `ID, STAGE_ID, UF_CRM_KINT_BOOKING_ID, OPPORTUNITY` и подсчётом | `count=18 filled=18 invalid_stages=0` |
| 7. Планировщик | PASS | `pm2 ls \| grep kint-b24-sync`<br>`wc -l < /root/.pm2/logs/kint-b24-sync-error.log` и `grep -c "SYNC_FROM_DATE: '2026-11-30'" /root/workspaces/tools/ecosystem.config.js` | `kint-b24-sync` — `online`<br>Строк в журнале ошибок — `0`, совпадений в конфигурации — `1`. |
| 8. Документы | PASS | `grep -c "2026-12-06-new-portal-run-plan" docs/TIMELINE.md`<br>`grep -c "b24-bit835" docs/CONFIGURATION.md` | `1`<br>`4` |

**Стадии портала** в формате `STATUS_ID NAME SORT`:

```text
NEW Новое 10
INVOICE_SENT Контроль предоплаты 20
PARTIALLY_PAID Контроль полной оплаты 30
PAID Ожидает заезда 40
CHECKED_IN Проживание до продажи 45
EARLY_CHECKOUT Досрочный выезд (сокращение дат) 48
QUESTIONS Вопросы 50
CHECKED_OUT Ожидает финальной оплаты (пост-оплата) 55
WON Сделка успешна 60
LOSE Сделка провалена 70
CANCELED Отмена 70
NO_PAYMENT Нет оплаты 71
CANCEL_NAG Отмена дожим 72
CANCEL_AFTER_PAY Снятие брони после оплаты 73
TRAVELINE Купили в Travel Line 74
```

При отдельном запуске `tests/test_sync.php` получены `[FAIL] prod writes are locked by default: got=false expected=true` и `Store: cannot create database directory: .`. Этот запуск не установил, работает ли блокировка записи в production.

VERDICT: FAIL — приёмка неполная по критериям 1 и 5. `GATE: PASS` не получен, план dry-run отсутствует. Ограничения песочницы не засчитаны как дефекты продукта.

PASSPORT: FAIL: SANDBOX-LIMIT по критериям 1 и 5, гейт и идемпотентность не подтверждены.
