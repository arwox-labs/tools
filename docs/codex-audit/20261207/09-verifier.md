# verify-tg-notify

## CHECK 1 — PASS

```bash
grep -n 'drill.mismatch\|drill:mismatch' /root/workspaces/system/services/gitmirror/code-archive.log | tail -4
```

Вывод (rc=0)

```text
451:2026-10-03T10:59:11+03:00 drill:mismatch refs-shrunk test-2026-re
456:2026-10-03T11:57:00+03:00 drill:mismatch head telegram-ai-bot
1497:2026-12-07T04:21:20+03:00 drill:mismatch incomplete agent-contour layer=gitlab 334 missing
1498:2026-12-07T04:22:27+03:00 drill:mismatch incomplete stroyremont layer=gitlab 1 missing
```

## CHECK 2 — PASS

```bash
grep 'stats=21228444245' /root/workspaces/tools/scripts/logs/server-backup.log | tail -2
```

Вывод (rc=0)

```text
[2026-12-06 03:37:54] SUMMARY docker_rc=0 images_rc=0 backup_rc=0 forget_rc=0 check_rc=0 stats=21228444245
```

## CHECK 3 — PASS

```bash
/root/workspaces/tools/bin/yc-savings-report --dry-run --json
```

Вывод (rc=0)

```text
{"start":"2026-11-29T21:00:00+03:00","end":"2026-12-06T20:59:59+03:00","currency":"RUB","total":82.29,"avg_per_day":11.76,"forecast_month":352.65,"baseline_per_day":26.22,"budget_per_day":6.6,"egress_total":22.02,"egress_per_day":3.15,"cold_total":15.78,"cold_per_day":2.25,"object_ops_total":79.18,"other_services_total":3.1,"over_budget_per_month":154.65,"top":[{"id":"storage.api.network.inet.egress","name":"Исходящий трафик из Object Storage","total":22.02,"per_day":3.15},{"id":"storage.bucket.used_space.cold","name":"Object Storage. Размещение данных в холодном хранилище","total":15.78,"per_day":2.25},{"id":"storage.api.get.cold","name":"Object Storage. Холодное хранилище, операции GET","total":14.93,"per_day":2.13},{"id":"storage.api.list.cold","name":"Object Storage. Холодное хранилище, операции LIST","total":14.49,"per_day":2.07},{"id":"storage.api.list.standard","name":"Object Storage. Стандартное хранилище, операции LIST","total":7.42,"per_day":1.06}]}
```

## CHECK 4 — PASS

```bash
grep -c 'Контрольная точка' /root/workspaces/tools/bin/cost-check-reminder
```

Вывод (rc=1)

```text
0
```

```bash
crontab -l | grep cost-check-reminder
```

Вывод (rc=0)

```text
# cost-check-reminder: еженедельная проверка расхода и кэша (владелец 06.12, без самоудаления)
15 10 * * 1 /root/workspaces/tools/bin/cost-check-reminder >> /root/workspaces/tools/state/cost-check-reminder.log 2>&1
```

PASSPORT: PASS
