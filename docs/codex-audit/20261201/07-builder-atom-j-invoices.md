Изменения внесены в три заданных файла. Маппер преобразует детализацию, отбрасывает записи без ID и сумм, удаляет дубли по ID и сортирует документы. При недоступном PDF синхронизация ставит комментарий без файла и сохраняет состояние `attached`; проверка дубля по номеру работает и для таких комментариев. Старые проверки не удалялись.

Проверки:

```text
php -l src/FieldMapper.php src/SyncEngine.php
No syntax errors detected in src/FieldMapper.php
No syntax errors detected in src/SyncEngine.php
```

```text
php tests/test_sync.php | tail -3
[sync] invoice[invoice-pdf-failure] PDF attachment failed: RuntimeException

=== Results: 369 passed, 0 failed ===
ALL GREEN
```

```text
bash bin/check.sh | tail -4
  OK   on branch codex/2026-12-01-invoices-all (not main/master)
  OK   no .env in the index

GATE: PASS
```

```text
grep -n 'invoicesFromDetail' src/FieldMapper.php src/SyncEngine.php | head -4
src/FieldMapper.php:462:    public static function invoicesFromDetail(array $payload): array
src/SyncEngine.php:1715:        $invoices = FieldMapper::invoicesFromDetail(is_array($detail) ? $detail : []);
```

`git status` показывает изменения только в трёх заданных файлах и отдельный неотслеживаемый `.agent-work/codex-role.lock`; его не трогал. Codebase Memory MCP в сессии недоступен, поэтому для поиска использовал резервный поиск по исходникам.

✅ Счета обрабатываются из детализации с резервным источником и комментарием при ошибке PDF — результат можно проверить по изменениям в трёх файлах.

Доказательство: `bash bin/check.sh | tail -4` → `GATE: PASS`  
⚪ Проверяет агент: выполнение проверок требует терминала.
