## Что сделано

Атом 80.356 реализован в рабочем дереве. Перенёс 164 метода из 13 групп плана 80.207 и `finishPaymentAttempt`, добавленный после подготовки плана. Сигнатуры и тела всех 165 методов совпадают с `HEAD` побайтно.

Для переноса использовал PHP-трейты, сохранив видимость методов и доступ к общему состоянию `SyncEngine`. План 80.207 предусматривал отдельные объекты с `Closure`. [План 80.207](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md)

## Что это значит

`bin/check.sh` разрешает перенос в несколько файлов из allowlist базового коммита, проверяет лимит 800 строк каждого получателя и требует чистого сокращения `SyncEngine.php`. Изменение `bin/check.sh` разрешено в этом же переносе. Все 13 путей уже были в базовом allowlist.

`wc -l src/SyncEngine.php` → `971 src/SyncEngine.php`.

| Группа из плана 80.207 | Файл назначения | `wc -l` |
|---|---|---:|
| Платежи, акцепты, комментарии | `PaymentSync.php` | 376 |
| Счета и PDF | `InvoiceSync.php` | 345 |
| Статусы и справочники | `BookingStatusProjection.php` | 401 |
| Поисковые документы | `SearchDocSync.php` | 209 |
| Данные гостей, кэши, карточки | `GuestCardSync.php` | 679 |
| Личность и доказательства контакта | `GuestIdentityProof.php` | 635 |
| Компании и связь с контактом | `CompanyProjection.php` | 221 |
| Состав контактов и допуск | `ContactSync.php` | 513 |
| Ответы batch, подтверждения и сверка | `BatchReconciliation.php` | 404 |
| Bulk и повтор outbox | `BulkDealReplay.php` | 445 |
| Допуск, сверка и запись сделки | `DealProjection.php` | 613 |
| Окно брони, реестр, документ | `BookingRegistryWindow.php` | 617 |
| Сборка `processBooking` | `BookingSyncFlow.php` | 167 |

`git diff --stat` для отслеживаемых файлов:

```text
 bin/check.sh       |  161 +-
 src/SyncEngine.php | 6049 +++-------------------------------------------------
 2 files changed, 396 insertions(+), 5814 deletions(-)
```

Ещё 13 новых файлов содержат 5625 строк, указанных в таблице.

## Итог

`php -l` завершился с кодом `0` для всех 14 PHP-файлов. `bash bin/check.sh --policy "$(git rev-parse HEAD)"` завершился с кодом `0`:

```text
TREE: no state (skipped)
POLICY: checking working tree against HEAD
 [OK] No errors
POLICY: static checks passed
policy exit=0
```

PASS
