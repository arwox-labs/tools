# V1 — приёмка идемпотентности комментариев

Рабочий каталог: `/root/workspaces/tools/docs/codex-audit/20261207/V1`.

## 1. Ключи событий счёта и платежа — BLOCKED

Команда

```bash
grep -n "comment-event:invoice:\|comment-event:payment:" src/SyncEngine.php
```

Вывод (код 2)

```text
grep: src/SyncEngine.php: No such file or directory
```

## 2. Пропуск дубликатов — BLOCKED

Команда

```bash
grep -n "skip_duplicate" src/SyncEngine.php
```

Вывод (код 2)

```text
grep: src/SyncEngine.php: No such file or directory
```

## 3. Поиск комментария — BLOCKED

Команда

```bash
sed -n '/function timelineCommentExists/,/^    }/p' src/SyncEngine.php
```

Вывод (код 2)

```text
sed: can't read src/SyncEngine.php: No such file or directory
```

## 4. Журнал событий — BLOCKED

Команда

```bash
sed -n '/function logCommentEvent/,/^    }/p' src/SyncEngine.php
```

Вывод (код 2)

```text
sed: can't read src/SyncEngine.php: No such file or directory
```

## 5. Стабильность текста и сигнатура — BLOCKED

Команда

```bash
grep -n "pendingWrites\['invoices-'" src/SyncEngine.php
```

Вывод (код 2)

```text
grep: src/SyncEngine.php: No such file or directory
```

Команда

```bash
grep -n "attachInvoicePdf(" src/SyncEngine.php
```

Вывод (код 2)

```text
grep: src/SyncEngine.php: No such file or directory
```

## 6. Тест синхронизации — BLOCKED

Команда

```bash
php tests/test_sync.php
```

Вывод (код 1)

```text
Could not open input file: tests/test_sync.php
```

## 7. Проверка gate — BLOCKED

Команда

```bash
bash bin/check.sh
```

Вывод (код 127)

```text
bash: bin/check.sh: No such file or directory
```

Итог приёмки — BLOCKED. Проверки не получили доступ к входным файлам. Ошибка чтения в пункте 5 не подтверждает отсутствие совпадений.

PASSPORT: FAIL: BLOCKED — в рабочем каталоге отсутствуют src/SyncEngine.php, tests/test_sync.php и bin/check.sh.
