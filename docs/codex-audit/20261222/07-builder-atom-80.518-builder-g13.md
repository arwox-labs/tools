Атом 80.518 реализован. `processBooking` перенесён в [BookingSyncFlow.php](/tmp/opencode/reb13a/src/BookingSyncFlow.php:72). В [SyncEngine.php](/tmp/opencode/reb13a/src/SyncEngine.php:1714) остался делегат с прежней сигнатурой. При переносе сохранена привязка текущей базы к `ContactSync::resolveBookingContacts`. Исходник сохранён в [SyncEngine.before.php](/tmp/opencode/reb13a/SyncEngine.before.php).

Строка 13 плана: «Сохранить `protected processBooking(array $booking, ?array $document, ?array $statuses = null, bool $registryRefresh = false): array`, результат `array{?int, ?int}` и вызовы через переопределяемые входы экземпляра. Счета и платежи остаются самостоятельными шагами тика». [План 80.463](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.463-designer-batch-plan.md:25)

В `tests/` через `ReflectionMethod` вызываются `syncDealProductRows`, `attachInvoicePdf`, `timelineCommentId`, `processInvoicesForBooking`, `timelineCommentExists`, `cheapSignature`, `stayDays`, `buildUrl` и `backoffSeconds`. Совпадений для `processBooking` нет. Тесты не запускались, обращений к КИНТ и Git-мутаций не было. [test_sync.php](/tmp/opencode/reb13a/tests/test_sync.php:3747) · [test_kint.php](/tmp/opencode/reb13a/tests/test_kint.php:35) · [test_demo.php](/tmp/opencode/reb13a/tests/test_demo.php:2233)

Эталонный delta движка: `34` добавления и `148` удалений. Фактический результат совпал по объёму. `SyncEngine.php` сократился на `114` строк, новый класс занимает `227` из разрешённых `800`. Изменены только `2` файла в `src/` и создана разрешённая копия исходника.

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/BookingSyncFlow.php
  2666 src/SyncEngine.php
   227 src/BookingSyncFlow.php
  2893 total
34	148	SyncEngine.before.php => src/SyncEngine.php
```

Исправленный вызов на строке `151`. PHPDoc `\Closure(array, string, ?array, bool): array` сохранён. [Код](/tmp/opencode/reb13a/src/BookingSyncFlow.php:151) · [Решение 80.503](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.503-designer-full-plan.md:22)

```php
$fields = ($this->withKintStatusStage)($fields, $kintId, $statusForStage, $dealId === null);
```

PASS
