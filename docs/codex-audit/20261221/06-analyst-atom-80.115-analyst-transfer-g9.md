## Что сделано

Измерен актуальный файл: `src/SyncEngine.php` — **6394 строк**. Переносимый блок сейчас занимает **4280–5072**, то есть **793 строки**. Внутри есть `projectDealGuests` (4327–4398) и `contactDuplicateIds` (5053–5072). План подтверждает границы группы `resolveGuestContact … contactDuplicateIds` и её ожидаемое поведение (`docs/plans/20261214-syncengine-split.md:30`).

В `src/SyncEngine.php` не найдены `Closure::bind`, Reflection или `call_user_func`. Проверка ограничена этим файлом и исходниками, указанными в задании.

## Что это значит

Ключевые внешние зависимости блока: `$this->store`, `$this->b24`, `$this->kint`, `$this->crmLookup`, `$this->lazy`; свойства состояния контактов (`counterpartyClients`, `counterpartyContacts`, `guestDataCache`, `personProofs`, `provedDealFields`, `dealProjectionSources`, `waitingSources`, `guestDeferPeriod`); а также методы SyncEngine для телеметрии и сверок (`readWithTelemetry`, `readBatchWithTelemetry`, `singleB24Id`, `createdB24Id`, `registryDealMatches`, `mappedDealId`, `recordDataChange`, `hasCurrentContactProof`, `definiteDealRefusal`). Методы, начинающиеся с `private`, нельзя вызывать из нового класса напрямую.

Builder должен передать зависимости и необходимые операции через конструктор `ContactSync`; для методов, которые остаются в SyncEngine, использовать публичные узкие методы-обёртки. Перед переносом нужно сверить сигнатуры и вызвать все перенесённые методы через collaborator. Это соответствует паттерну `ProductRowReader`/`ProductRowWriter`: зависимость передаётся конструктору, наружу выставлены методы операции.

## Builder atom card

```text
Verb: Extract

Allowed files:
- src/SyncEngine.php
- src/ContactSync.php (new; if an equivalent class already exists, extend that file instead)

Contract:
Move the contiguous group currently at src/SyncEngine.php:4280-5072 into ContactSync, from readDealGuestFields through contactDuplicateIds, including projectDealGuests. Preserve behavior, exception handling, side effects, state keys, telemetry labels, and call order. Construct ContactSync with the collaborators and state it needs, following ProductRowReader/ProductRowWriter. Keep SyncEngine as the coordinator: update every caller to invoke the collaborator. Use narrow public SyncEngine wrappers for private SyncEngine behavior that the collaborator still requires. Do not leave duplicate method implementations.

Checks:
1. php -l src/SyncEngine.php and php -l src/ContactSync.php.
2. Update every caller of moved methods and verify each call targets the collaborator.
3. Confirm no moved methods remain duplicated in SyncEngine and the behavior contract is preserved.

Prohibitions:
No edits outside the 2 allowed files. No tests, services, network, secrets, GitHub actions, commit, push, merge, or unrelated refactors.

Fail condition:
Stop and report FAIL if any moved dependency cannot be supplied through the ContactSync constructor or a narrow public SyncEngine wrapper, if behavior cannot be preserved, or if the measured changed-line budget for either file exceeds 800.

Budget estimate from measured contiguous block:
- src/SyncEngine.php: 793 deleted + up to 7 added for collaborator wiring/call-site changes = 800 changed lines.
- src/ContactSync.php: 793 added = 793 changed lines.
```

**Неустранённый риск:** строка `800` для SyncEngine — верхняя оценка с запасом только в 7 добавленных строк. Фактическое число точек вызова и нужный объём обёрток ещё не измерены; если они потребуют больше 7 добавленных строк, бюджет будет превышен и перенос нужно остановить/пересчитать до правок. Зависимости и точный публичный интерфейс нового класса тоже предстоит закрепить при реализации.

[ ] Measure current ranges and external dependencies — выполнено по указанным исходникам и плану  
[ ] Write builder-ready transfer card and verdict — card выведена; артефакт-файл не создан, потому что среда read-only

**Итог:** FAIL — арифметика предельного бюджета верна, но требование выдать артефакт в файл не выполнено из-за read-only sandbox; кроме того, объём wiring не подтверждён измерением.

FAIL
