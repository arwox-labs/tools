**Атом 80.52 · PR #625 · Нужны правки**

**P1. Неполный набор счетов может быть сохранён как подтверждённый.** Если 1 счёт отклонён из-за пустого идентификатора или отсутствующей суммы, а другой проходит фильтр, `$failures` растёт и синхронизация товарных строк пропускается. Команда обновления сделки сохраняет прежние поля, но новый код регистрирует `pendingInvoiceAttempts` по оставшемуся `$valid`. После ответа `true` на `crm.deal.update` потребитель сохраняет этот неполный набор в `billing:invoice-rows:v1`. [Фильтрация](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5042), [условие синхронизации строк](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5090), [регистрация кандидата](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5120), [запись подтверждения](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:6249)

Дословное условие из diff, которое пропускает этот случай:

```diff
+            if ($rows !== [] && count($rows) === count($valid) && $invoicedTotal !== null) {
```

**Снимок 80.51.** PR открыт. `baseRefOid` совпадает с зафиксированным SHA `main`. Снимок связывает успешную проверку `test` с указанным head через сверку SHA до и после сбора. Сама строка CI SHA не содержит. Сравнение содержит 1 файл и 36 изменённых строк при лимите 80. [Снимок](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.51-integrator-pr625-review-evidence.md:5)

```text
"headRefOid":"78e45c26215203d3dd7dfae4dd2caaecf1826203","number":625,"state":"OPEN"
"baseRefOid":"031d2e732d192ea31a2278050d47ae7612887d32"
031d2e732d192ea31a2278050d47ae7612887d32
test	pass	29s	https://github.com/arwoxbx24/kint-b24/actions/runs/50772860169/job/156679614850
{"files":[{"additions":35,"changes":36,"deletions":1,"filename":"src/SyncEngine.php","status":"modified"}]}
```

**Локальная проверка.** Пересчитанный SHA-256 совпал с хешем файла GitHub из снимка. `php -l` завершился с кодом `0`. Изменений файлов, сетевых запросов и запусков тестов не было.

```text
77af5960ec16573bd9aabfbe832e00c1f445cca76dab6ffc83c1aa9c76fd27d9  -
77af5960ec16573bd9aabfbe832e00c1f445cca76dab6ffc83c1aa9c76fd27d9  /tmp/opencode/kint-b24-lego/src/SyncEngine.php
No syntax errors detected in /tmp/opencode/kint-b24-lego/src/SyncEngine.php
```

FAIL

REVIEW: sha=78e45c26215203d3dd7dfae4dd2caaecf1826203 verdict=FAIL rc=1
