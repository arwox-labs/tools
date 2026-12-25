# Атом 80.462 — обязательное решение архитектора

**1. Группу 2 считать выполненной поставкой PR #653. Дополнительный PR и `src/InvoiceSync.php` не требуются.** Это решение заменяет только назначение получателя и требование отдельного PR для строки 2 плана 80.429. Критерий группы 2 сохраняется в итоговой приёмке этапа 8.

В плане 80.207 строка 1 назначала платежи в `PaymentSync.php`, а строка 2 — «Счета и PDF → `src/InvoiceSync.php`». Однако в проверенном diff PR #653 все 4 тела строки 2 уже добавлены в `PaymentSync.php`. На базе `e8a7bfaf9a631d80684942271ebfb59bf96da177` размещение следующее. [Строки 1–2 плана](</root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:25>) · [Diff PR #653](</tmp/opencode/kint-b24-lego/.agent-work/80.413/report.txt:69>) · [Квитанция слияния](</root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.415-integrator-s8g1-quote-merge.md:1>)

| Метод | Тело в `src/PaymentSync.php` | Вход в `src/SyncEngine.php` | Потребитель в `tests/test_sync.php` |
|---|---:|---|---:|
| `processInvoicesForBooking` | 44 | 3850, `protected`, передаёт `&$invoiceCount` и `&$pdfCount` | 1038, reflection |
| `invoiceSignatureReady` | 222 | — | — |
| `attachInvoicePdf` | 343 | 3970, `private`, возвращает результат `PaymentSync` | 997, reflection |
| `invoicePrintFormReference` | 454 | — | — |

Оба делегата сохранить с текущими сигнатурами. Кэш `$invoicePrintFormReference` также принадлежит `PaymentSync`. Файл `src/InvoiceSync.php` отсутствует. Локальная ветка `main` указывает на `572426d`; координаты сверены по экспорту целевого SHA. Git blob движка `ef5b509…` совпадает с итогом PR #656, а blob `PaymentSync.php` `9f4f272…` — с итогом PR #653. [Делегат со счётчиками](</tmp/opencode/kint-main-g2/src/SyncEngine.php:3850>) · [Делегат PDF](</tmp/opencode/kint-main-g2/src/SyncEngine.php:3970>) · [Diff PR #656](</tmp/opencode/kint-b24-lego/.agent-work/atom-80.426-pr-656.txt:697>) · [Квитанция целевого SHA](</root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.428-integrator-s8g6-merge.md:5>)

План 80.429 предписывал «Исключить 0 групп. Объединить 0 групп», но также требовал «для движка `deleted − added > 0`». У группы 2 осталось **0 строк чистого сокращения**. Перекладывание тел из `PaymentSync.php` в `InvoiceSync.php` не удовлетворяет обязательной проверке: «transfer exception requires net removal from src/SyncEngine.php matched by additions in destination». Создавать пустой класс или удалять используемые входы для получения положительного `numstat` запрещено. Фактическое сокращение движка на 665 строк уже учтено в PR #653. [План 80.429](</root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.429-designer-final-plan.md:25>) · [Политика переноса](</tmp/opencode/kint-main-g2/bin/check.sh:123>) · [Замер 80.430](</root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.430-builder-s8g2.md:25>) · [Ревью PR #653](</root/workspaces/tools/docs/codex-audit/20261221/10-reviewer-atom-80.414-reviewer-s8g1-quote.md:7>)

**2. Лид фиксирует приёмку без изменений кода.** В существующей карточке 80.430 лид ссылается на stdout 80.462 и вносит запись:

> Этап 8, группа 2. Требование выполнено поставкой PR #653, merge `346973a6119cdf5b2377db68dce33f000926ea6b`. На `e8a7bfaf9a631d80684942271ebfb59bf96da177` подтверждены 4 тела в `src/PaymentSync.php` и 2 совместимых входа в `src/SyncEngine.php`. Отдельный перенос снят решением 80.462. Дополнительных PR — 0. Дополнительное сокращение движка — 0 строк. Основание — diff и ревью #653, квитанции 80.415 и 80.428, замер 80.430.

Исходный `FAIL` строителя 80.430 сохраняется как результат попытки выполнить прежнее назначение. Отдельные builder, reviewer и integrator для пустого PR не назначаются. **Независимый verifier** на итоговом SHA повторно сверяет владельца 4 тел, оба входа и паритет счёта/PDF, затем включает строку группы 2 в `docs/passport/<YYYYMMDD>-<atom>.md` со ссылками на #653 и 80.462. [Контракт итоговой приёмки](</root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.429-designer-final-plan.md:38>)

**3. Оставить очередь `5 → 8 → 9 → 10 → 11 → 12 → 13`.** На `e8a7bfaf` все **107 из 107** методов этих строк объявлены в `SyncEngine.php`. В `PaymentSync`, `BookingStatusProjection`, `SearchDocSync`, `CompanyProjection` и `GuestIdentityProof` найдено **0** определений из этих списков. Исключений и добавлений к спискам 80.207 — **0**. Ниже указаны строки **объявлений** на проверенной базе. Перед каждым PR builder заново находит методы по имени и телу на принятом `main`. [Полные поимённые списки](</root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.207-designer-stage8-batches.md:29>)

| Группа | Единственный получатель | Методов | Якоря и обязательства builder |
|---:|---|---:|---|
| 5 | `src/GuestCardSync.php` | 32 | Начала 4 блоков — `firstMappedGuestContact` 2875, `selectDealContact` 3502, `loadCounterpartyContacts` 3764, `processGuestCardsForBooking` 4047. Между блоками оставить `partyTypeFields` 3754 группе 7. В `startGuestContactPhase` 2924 сохранить порядок сброса кэшей и вызов `GuestIdentityProof::clearPersonProofs()`. Перемерить diff движка. |
| 8 | `src/ContactSync.php` | 8 | Начала блоков — 2415, 3001, 3206, 3322. Между ними `admittedNewDealFields` 3174 и `independentDealAdmission` 3281 принадлежат группе 11. У `resolveBookingCounterparty` сохранить `bool &$complete` и `$allowEmptyComplete = false`. |
| 9 | `src/BatchReconciliation.php` | 13 | Блоки начинаются с `createdB24Id` 3912, `unchangedBilling` 4008, `reconcile` 4251 и `singleB24Id` 4316. Перенести текущий `finishCommentEvent` 3931 с параметром `$hasPdfAttachment`. Сохранить изъятие и очистку очереди, ACK по исходному alias и правило 6e: `attached` требует непустого `FILES` в той же команде и положительного ID комментария. При отсутствии подтверждения сохранить `pending`. |
| 10 | `src/BulkDealReplay.php` | 7 | От `prepareBulkDealUpdate` 994 до `verifyOutboxBooking` 1409. Брать `SyncEngine::drainOutbox` 1212. Сохранить `array &$verifiedRefs`, ключи outbox и проверку перед повторной отправкой. |
| 11 | `src/DealProjection.php` | 28 | Первый метод — `confirmedRegistryEnrichment` 2175. Отдельные якоря — `admittedNewDealFields` 3174, `independentDealAdmission` 3281, `syncBookingProductRows` 3860. Последний расположен **между** делегатами `processInvoicesForBooking` 3850 и `withInvoiceStage` 3887. Сохранить `recoverDeal(..., &$deal)`, защиту ручных товарных строк и входы для reflection. |
| 12 | `src/BookingRegistryWindow.php` | 18 | Начала блоков — `waitingBookingDeferred` 673, `maxBookingDate` 1776, `bookingDocumentFields` 2761. Сохранить `refreshRegistryBookings(..., &$seen)`, границы окна, порядок повторов и видимость входов `fetchBookings`, `fetchBookingByRef`, `bookingDocumentFields`. |
| 13 | `src/BookingSyncFlow.php` | 1 | Единственное тело — `processBooking` 2018. Переносить последним. Фасад `SyncEngine::processBooking` остаётся `protected` с 4 параметрами и результатом `array{?int, ?int}`. |

**Вердикт атома 80.462 — решение готово.** На проверенной базе в движке 4599 строк. До критерия этапа `≤1500` требуется ещё как минимум 3099 строк чистого сокращения. Приёмка этапа остаётся за независимым verifier на итоговом SHA. [Исходный замер](</root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.430-builder-s8g2.md:25>) · [Критерий этапа](</root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.429-designer-final-plan.md:38>)

PASS
