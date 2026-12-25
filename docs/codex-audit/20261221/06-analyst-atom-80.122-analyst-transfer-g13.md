## Результат

ПРОВЕРЕНО: в `SyncEngine.php` переносимый блок занимает строки **6069–6393**, всего **325 строк**; сам файл — **6394 строки** (`wc -l`). Класс `BatchReconciliation` в `src/` сейчас отсутствует.

План ссылается на прежнюю карту: в нём группа указана как `5932–6125`, а исходный срез — как 6125 строк. Текущие anchors ниже сняты по фактическому файлу. [План](</tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md:39>) также указывает на общий учёт подтверждённых изменений и успешную запись состояния после подтверждения alias.

Сканирование `src/` не нашло `Closure::bind`, Reflection или `call_user_func`. Тесты и `php -l` не запускались.

## Зависимости и границы

Группа обращается к `B24Client` (`call`, `batch`, `batchAll`, `lastBatchResults`), `Store` и `LazyGate`. Их можно передать как конструкторные collaborators, по образцу [ProductRowReader](</tmp/opencode/kint-b24-lego/src/ProductRowReader.php:9>) и [ProductRowWriter](</tmp/opencode/kint-b24-lego/src/ProductRowWriter.php:9>).

Состояние остаётся во владении `SyncEngine`: `pendingWrites`, `pendingBatchStates`, `pendingContactCompanyState`, `pendingBillingMappings`, `pendingInvoiceAttempts`, `pendingBillingSignatures`, `pendingPdfState`, `dealProjectionSources` ([объявления](</tmp/opencode/kint-b24-lego/src/SyncEngine.php:51>)). Передавать его новому классу через конструкторные callbacks чтения и обновления: другие участки движка также напрямую используют очереди.

Для вызовов приватных методов движка передать callbacks в конструктор: `hasCurrentContactProof`, `readContactProof`, `hasProvedPersonCard`, `recordContactOutcome`, `recordDataChange`, `finishCommentEvent`, `timelineCommentId`, `createdB24Id`, `dealContactId`. `DEAL_COMPANY_FIELDS` также нужен при проверке команды сделки; передать его значение через конструктор.

Методы `readWithTelemetry`, `readBatchWithTelemetry`, `singleB24Id`, `batchAliasSucceeded`, `savePendingBatchStates`, `recordBatchChange` и `rememberBillingSignature` используются за пределами блока. Сохранить их точки вызова в `SyncEngine` как делегаты; `reconcile` и публичный `flushBatches` также сохранить как совместимые façade-методы. Их текущие внешние обращения видны, например, на строках 960, 1223–1224, 1492, 1704, 1741, 5249 и 5683.

ПРОВЕРЕНО: по результатам чтения исходника и плана зависимость, требующая нового файла за пределами allowlist, не выявлена. Необходимые callbacks и façade-вызовы помещаются в разрешённые 2 файла.

## Точная карточка атома для builder

```text
# Atom: transfer BatchReconciliation.php -> reconcile..savePendingBatchStates

Verb: extract

Allowed files:
- src/SyncEngine.php
- src/BatchReconciliation.php (new)

Contract:
- Move the inclusive current SyncEngine.php block 6069–6393 (325 lines), from reconcile() through savePendingBatchStates(), into BatchReconciliation.
- Preserve method behavior, call ordering, visibility at the SyncEngine boundary, telemetry outcomes, alias confirmation rules, mapping writes, pending state writes, warnings, and partial batch failure handling.
- Keep shared queue and projection state owned by SyncEngine. Supply B24Client, Store, LazyGate, DEAL_COMPANY_FIELDS, and state/helper access through constructor collaborators and callbacks.
- Preserve the existing SyncEngine call surface for reconcile(), flushBatches(), readWithTelemetry(), readBatchWithTelemetry(), singleB24Id(), rememberBillingSignature(), recordBatchChange(), batchAliasSucceeded(), and savePendingBatchStates() using delegates where called outside the moved block.
- Preserve the current meaning of strict successful batch results, invoice-row confirmation, contact proof checks, timeline comment completion, and acknowledged billing signatures.
- Do not use Closure::bind, Reflection, or call_user_func to invoke moved methods.

Checks:
1. Run php -l on src/SyncEngine.php and src/BatchReconciliation.php.
2. Confirm every existing external call to moved methods still resolves through the SyncEngine façade.
3. Confirm no duplicate method implementation remains and compare actual per-file added + deleted lines against the budgets below.

Per-file change budget:
- src/SyncEngine.php: measured deletion 325 lines (6069–6393) + at most 100 added lines for collaborator wiring and façade delegates = 425 changed lines, <= 800.
- src/BatchReconciliation.php: measured moved block 325 lines + at most 100 added lines for namespace, class, constructor, collaborators, and callbacks = 425 changed lines, <= 800.
- Recalculate from the implementation diff; do not treat these upper bounds as a substitute for counting actual additions and deletions.

Prohibitions:
- Edit files outside the 2-file allowlist.
- Change business behavior, public/protected SyncEngine contracts, command ordering, or success criteria.
- Add duplicate methods, tests, dependencies, dynamic invocation, or unrelated refactors.
- Run services or access GitHub, external services, databases, network, or secrets.

Fail condition:
- Any actual per-file added + deleted count exceeds 800.
- Any hidden dynamic call invokes a moved method.
- Any dependency cannot be supplied through the constructor collaborators/callbacks or a preserved SyncEngine façade method.
- Any moved behavior or external call path is unaccounted for.

Roadmap:
- [ ] Extract the measured block and wire its dependencies within the 2-file allowlist.
- [ ] Check syntax, external caller routing, duplicate methods, and per-file change budgets.
```

**Вердикт:** гипотеза о переносе в пределах заданного allowlist подтверждена при сохранении перечисленных конструкторных collaborators, callbacks и façade-методов. Бюджет оценён как **425/800** изменённых строк на файл при ограничении обвязки 100 строк; builder должен пересчитать фактическую diff-арифметику. Приёмка самого переноса пока не проверялась.

PASS
