KINT не затрагивал.

### Что сделано

Добавлены 2 строки в конец `docs/b24-methods.txt`; BOM сохранён. Другие файлы я не редактировал.

### Проверки

```text
grep -n "crm.deal.delete\|crm.contact.delete" docs/b24-methods.txt
33:crm.deal.delete rest #smoke
34:crm.contact.delete rest #smoke
38:crm.deal.delete http #pilot
60:crm.deal.delete rest #sync
61:crm.contact.delete rest #sync
```

```text
bash bin/check.sh 2>&1 | tail -8
  OK   demo: ALL GREEN
  OK   test suite fixed, no clone markers
  OK   no duplicated assertion labels
  OK   test suite size 8999 lines (budget 9000)
  OK   on branch codex/no-phone-guard-cleanup (not main/master)
  OK   no .env in the index

GATE: PASS
```

```text
git diff --stat
 docs/TIMELINE.md     |  1 +
 docs/b24-methods.txt |  2 ++
 src/FieldMapper.php  |  3 ++-
 src/SyncEngine.php   | 29 ++++++++++++++++-------------
 tests/test_sync.php  | 45 ++++++++++++++++++++++-----------------------
 5 files changed, 43 insertions(+), 37 deletions(-)
```

Рабочее дерево также содержит `bin/cleanup-no-phone.php` и `docs/2026-12-06-no-phone-rule.md` как неотслеживаемые файлы. Их происхождение по доступным данным установить нельзя, поэтому условие «затронут только `docs/b24-methods.txt`» не подтверждено.

### Итог

**Заблокировано:** записи внесены, гейт прошёл, но `git diff --stat` показывает изменения в других файлах, поэтому критерий приёмки по объёму не выполнен.

✅ 2 строки добавлены — проверить можно открыв `docs/b24-methods.txt`  
Доказательство: `grep -n "crm.deal.delete\|crm.contact.delete" docs/b24-methods.txt` → строки `60` и `61`  
⚪ Проверяет агент: чистоту изменений в остальных файлах, потому что рабочее дерево содержит дополнительные изменения.
