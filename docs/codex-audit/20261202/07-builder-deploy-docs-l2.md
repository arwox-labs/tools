Изменил только три заданных документа. Историческую строку про интеграционную ветку в `DEV-PROD-DEPLOY.md` оставил без изменений. `TIMELINE.md`, код, PM2 и симлинки не трогал.

Проверки:

```text
grep -rn 'projects/.releases\|projects/.worktrees/kint-runtime-dev' docs/ | wc -l
1
```

Оставшееся совпадение — старый путь в сохранённой дословно исторической строке `docs/DEV-PROD-DEPLOY.md`. Поэтому этот результат расходится с ожидаемым `0`.

```text
grep -c 'sanatory-avto/.deploy/kint-b24' docs/DEV-PROD-DEPLOY.md docs/2026-12-02-release-prod.md docs/2026-12-02-release-flow.md
docs/DEV-PROD-DEPLOY.md:2
docs/2026-12-02-release-prod.md:3
docs/2026-12-02-release-flow.md:2
```

```text
bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

✅ Пути окружений и релизов обновлены в трёх документах; сведения о переключении `current` добавлены — владелец может проверить их, открыв документы.

Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`; поиск старых путей → `1`, из-за сохранённой исторической строки.
