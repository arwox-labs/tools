# oc-history-copy2

Вердикт — заблокировано.

FAIL

`/root/workspaces/tools/bin/oc-history-export` отбирает части по `data.id`, ожидает `20` частей в `7` сессиях и заменяет Markdown после сканирования. Синтаксис проверен. Предыдущий временный каталог перемещён в `/tmp/opencode/oc-recover-copy2-prior`.

В копии `/tmp/opencode/oc-recover/data/opencode/opencode.db` исправлено `20` частей. `quick_check` вернул `ok` до и после экспорта.

```sql
-- sqlite3 -readonly /root/.local/share/opencode/opencode.db
select count(*) from session_part where json_extract(data,'$.id') like 'call\_capture\_%' escape '\';
-- 20 до и после запуска
```

```text
ses_d8727f17effeyoQMoGqAyqV1ck export_rc=0
ses_d872dddcbffe7jqD0F7oAGmZpU export_rc=0
ses_d873006f8ffef00qHzKsMbeIDw export_rc=0
ses_d8730f9c8ffeDK4QhHUs2jwcVW export_rc=0
ses_d87319143ffesoAl7uQI66hJCr export_rc=0
ses_d8a7a7216ffecG6nHmMYpU73hZ export_rc=0
ses_d8b3a7a6affeV5LAZWBUPV0U4J export_rc=0
```

`oc-history-export: Gitleaks findings for ses_d8a7a7216ffecG6nHmMYpU73hZ.json (rc=23)`. Экспортёр завершился с кодом `1` до записи Markdown.

`ls -1 docs/recovery/20261215-opencode-sessions` вернул `6` файлов:

```text
ses_d8727f17effeyoQMoGqAyqV1ck.md
ses_d872dddcbffe7jqD0F7oAGmZpU.md
ses_d873006f8ffef00qHzKsMbeIDw.md
ses_d8730f9c8ffeDK4QhHUs2jwcVW.md
ses_d87319143ffesoAl7uQI66hJCr.md
ses_d8b3a7a6affeV5LAZWBUPV0U4J.md
```
