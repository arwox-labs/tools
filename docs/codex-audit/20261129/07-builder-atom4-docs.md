Создан [документ о реквизитах компании](</root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/reviews/2026-11-29-company-requisites.md>) и добавлена одна строка в [TIMELINE.md](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/TIMELINE.md). Изменены только эти два файла.

Проверки:

```text
$ head -3 docs/reviews/2026-11-29-company-requisites.md
Дата: 2026-11-29
Источник: живые запросы к B24-вебхуку и к API КИНТ 2026-11-29
Связи: src/SyncEngine.php, src/FieldMapper.php, tests/test_sync.php
```

```text
$ /root/workspaces/tools/bin/utf8-guard docs/reviews/2026-11-29-company-requisites.md docs/TIMELINE.md
utf8-guard: OK 2 files
```

```text
$ grep -c "2026-11-29-company-requisites" docs/TIMELINE.md
1
```
