Атом 80.505 реализован. КИНТ не затронут. Все 13 методов перенесены в [BatchReconciliation.php](/tmp/opencode/reb9/src/BatchReconciliation.php:8). Файл побайтно совпадает с `pack3/g9`. В [SyncEngine.php](/tmp/opencode/reb9/src/SyncEngine.php:150) экземпляр создаётся после `GuestIdentityProof` и перед `ContactSync`. `reconcile`, `singleB24Id` и `flushBatches` сохранены как делегаты с исходными сигнатурами. Исходник сохранён в [SyncEngine.before.php](/tmp/opencode/reb9/SyncEngine.before.php).

**Строка 9 плана**

> **9 → `src/BatchReconciliation.php`**, 13 | `createdB24Id`, `finishCommentEvent`, `unchangedBilling`, `clearChangedSignature`, `reconcile`, `singleB24Id`, `rememberBillingSignature`, `saveAcknowledgedBillingSignatures`, `flushBatches`, `recordBatchChange`, `batchAliasSucceeded`, `confirmInvoiceRows`, `savePendingBatchStates` | Начала блоков 3912, 4008, 4251, 4316. Сохранить `protected reconcile`, `protected singleB24Id`, `public flushBatches`, изъятие и немедленную очистку очереди, ACK по исходному alias. В `finishCommentEvent` оставить `$hasPdfAttachment = false`. Для `attached` нужны успешная команда, положительный ID комментария и непустой `FILES` в той же команде. Без подтверждения PDF остаётся `pending`.

[План 80.463, §2](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.463-designer-batch-plan.md:21)

В `tests/` найдено 6 обращений к `SyncEngine` через `ReflectionMethod`. Ни одно не обращается к переносимым методам.

```text
717:  new ReflectionMethod(SyncEngine::class, 'syncDealProductRows')
997:  new ReflectionMethod(SyncEngine::class, 'attachInvoicePdf')
1017: new ReflectionMethod(SyncEngine::class, 'timelineCommentId')
1038: new ReflectionMethod(SyncEngine::class, 'processInvoicesForBooking')
1692: new ReflectionMethod(SyncEngine::class, 'timelineCommentExists')
3747: new ReflectionMethod(SyncEngine::class, 'cheapSignature')
```

[tests/test_sync.php](/tmp/opencode/reb9/tests/test_sync.php:717)

**Проводка из `pack3/g9`**

```php
$this->batchReconciliation = new BatchReconciliation(
    b24: $this->b24,
    store: $this->store,
    lazy: $this->lazy,
    guestIdentityProof: $this->guestIdentityProof,
    dealCompanyFields: self::DEAL_COMPANY_FIELDS,
    pendingWrites: $this->pendingWrites,
    pendingPdfState: $this->pendingPdfState,
    pendingCommentEvents: $this->pendingCommentEvents,
    pendingContactCompanyState: $this->pendingContactCompanyState,
    dealProjectionSources: $this->dealProjectionSources,
    pendingBatchStates: $this->pendingBatchStates,
    pendingBillingMappings: $this->pendingBillingMappings,
    pendingInvoiceAttempts: $this->pendingInvoiceAttempts,
    pendingPaymentAttempts: $this->pendingPaymentAttempts,
    pendingBillingSignatures: $this->pendingBillingSignatures,
    readWithTelemetry: $this->readWithTelemetry(...),
    resolveSingleB24Id: $this->singleB24Id(...),
    recordDataChange: $this->recordDataChange(...),
    finishPaymentAttempt: $this->finishPaymentAttempt(...),
    logCommentEvent: $this->logCommentEvent(...),
    timelineCommentId: $this->timelineCommentId(...),
);
```

[Эталонный SyncEngine.php](/tmp/opencode/pack3/g9/src/SyncEngine.php:149)

**Проверки**

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/BatchReconciliation.php
No syntax errors detected in src/BatchReconciliation.php
$ wc -l src/SyncEngine.php src/BatchReconciliation.php
  3176 src/SyncEngine.php
   436 src/BatchReconciliation.php
  3612 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
48	389	SyncEngine.before.php => src/SyncEngine.php
```

`SyncEngine.php` сокращён на 341 строку. Новый класс укладывается в лимит 800 строк. Изменены 2 исходных файла и сохранена разрешённая копия. Тесты не запускались, Git не изменялся. Исходные 3517 строк подтверждены. Экспорт без `.git`, поэтому SHA базы локально не проверен.

PASS
