Перенёс `processBooking` в [BookingSyncFlow.php](/tmp/opencode/pack3/g13/src/BookingSyncFlow.php:72). В [SyncEngine.php](/tmp/opencode/pack3/g13/src/SyncEngine.php:2073) сохранены `protected`-сигнатура, 5 существующих вызовов и диспетчеризация через экземпляр движка. Свежий якорь исходного метода — [SyncEngine.before.php:2040](/tmp/opencode/pack3/g13/SyncEngine.before.php:2040).

Строка 13 решения архитектора. [80.462, §3](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.462-designer-g2-ruling.md:34)

> | 13 | `src/BookingSyncFlow.php` | 1 | Единственное тело — `processBooking` 2018. Переносить последним. Фасад `SyncEngine::processBooking` остаётся `protected` с 4 параметрами и результатом `array{?int, ?int}`. |

Поиск `processBooking` в `tests/` дал 0 совпадений. В `tests/test_sync.php` найдены обращения через `ReflectionMethod` к `syncDealProductRows` (717), `attachInvoicePdf` (997), `timelineCommentId` (1017), `processInvoicesForBooking` (1038), `timelineCommentExists` (1692) и `cheapSignature` (3747).

```text
$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php
$ php -l src/BookingSyncFlow.php
No syntax errors detected in src/BookingSyncFlow.php
$ wc -l src/SyncEngine.php src/BookingSyncFlow.php
  3896 src/SyncEngine.php
   227 src/BookingSyncFlow.php
  4123 total
$ git diff --no-index --numstat SyncEngine.before.php src/SyncEngine.php
34	148	SyncEngine.before.php => src/SyncEngine.php
```

Движок сократился на 114 строк. Новый класс занимает 227 из допустимых 800. Контрольные суммы остальных 50 файлов `src/` совпали. Тесты, вызовы KINT и операции, меняющие Git, не выполнялись.

PASS
