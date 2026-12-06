KINT не затрагивал; живые вызовы не выполнял. Изменены только разрешённые файлы:

- Добавлен [план переезда](</root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/2026-12-06-new-portal-run-plan.md>).
- В [TIMELINE.md](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md) добавлена одна строка.
- В [.env.example](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.env.example) добавлены ключи профилей без значений; остальные настройки сохранены.

Проверки:

```text
ls -1 docs/2026-12-06-new-portal-run-plan.md
docs/2026-12-06-new-portal-run-plan.md
grep -c 'sync-new.db\|2026-11-30' docs/2026-12-06-new-portal-run-plan.md
3
grep -c '2026-12-06-new-portal-run-plan' docs/TIMELINE.md
1
bash bin/check.sh
GATE: PASS
```

✅ Реализовано — проверить без терминала можно по плану переезда и обновлённому `.env.example`.

Доказательство: `bash bin/check.sh` → `GATE: PASS`
