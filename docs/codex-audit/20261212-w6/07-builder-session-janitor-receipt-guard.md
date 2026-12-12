**Реализовано.** Изменён только [bin/session-janitor](/root/workspaces/tools/bin/session-janitor:60).

Перед `DELETE /api/session/$id` janitor проверяет полный ID в дневном `.agent-work/agent-runs/<дата>/manifest.json`. Манифест и все указанные части транскрипта должны быть новее последней активности сессии, а SHA-256 частей должен совпадать с манифестом. При отсутствии такого подтверждения janitor пишет `skip no-receipt <id>`. Порог простоя `>15` мин или возраста `>90` мин сохранён.

- `bash -n` → `0`, `git diff --check` → `0`. В патче `+36 / −4` строки.
- `--dry-run` → `27` пропусков без подтверждения, `0` решений об удалении, `0` удалений.
- Проверка на тестовых данных пропустила `4` сессии с отсутствующим, устаревшим, равным по времени или повреждённым подтверждением. Для `2` сессий со свежим подтверждением вывела `would-remove`.
- `pm2 jlist` вернул `[]` для `session-janitor`. Перезапуск не выполнялся.

Строки защиты из diff:

```diff
+  if ! has_receipt "$directory" "$id" "$created" "$activity"; then
+    log "skip no-receipt $id"
+    skipped=$((skipped + 1))
+    continue
+  fi
```

Команда отката из `/root/workspaces`:

```bash
git checkout -- tools/bin/session-janitor
```
