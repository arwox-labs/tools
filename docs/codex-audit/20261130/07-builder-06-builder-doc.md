Созданы обзор и строка хронологии. Другие файлы не менял; `bash bin/check.sh` в этой сессии не запускал.

✅ Разбор задержки и результат правки записаны — проверить можно, открыв `docs/reviews/2026-11-30-demo-list-latency.md`.

Доказательство:

```text
grep -c '213.177.115.50:4436' docs/reviews/2026-11-30-demo-list-latency.md
1
grep -c 'demo-list-latency' docs/TIMELINE.md
1
/root/workspaces/tools/bin/utf8-guard docs/reviews/2026-11-30-demo-list-latency.md docs/TIMELINE.md
utf8-guard: OK 2 files
```
