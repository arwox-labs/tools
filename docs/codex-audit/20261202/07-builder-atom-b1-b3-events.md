Изменил только [FieldMapper.php](/root/workspaces/projects/.worktrees/codex/kint-b1/src/FieldMapper.php) и [SyncEngine.php](/root/workspaces/projects/.worktrees/codex/kint-b1/src/SyncEngine.php). Добавил форматирование событий, нормализацию номеров, дату отсечки и ключ `billing-event:<идентификатор>`.

Спека `docs/2026-12-02-billing-spec.md` в репозитории не найдена. Полный гейт **не прошёл**: phpstan сообщает об одной ошибке; в suite `sync` — 5 неудачных проверок, в том числе три связанные с комментариями PDF. Файлы тестов и остальные запрещённые файлы не менял. Вывод гейта не подтверждает приёмку атома.

Проверки:

```text
$ php -l src/FieldMapper.php
No syntax errors detected in src/FieldMapper.php

$ php -l src/SyncEngine.php
No syntax errors detected in src/SyncEngine.php

$ php -r 'require "autoload.php"; echo \KintB24\FieldMapper::paymentEventText(["Номер"=>"000000000020312","Дата"=>"2026-11-22","Сумма"=>15850,"Выставлено"=>52800,"Оплачено"=>15850]),"\n"; echo \KintB24\FieldMapper::normalizeDocNumber("000000000020312"),"\n";'
Платёж №20312 от 22.11.2026 · 15 850,00 ₽ | выставлено 52 800,00 ₽ · оплачено 15 850,00 ₽ · остаток 36 950,00 ₽
20312

$ bash bin/check.sh 2>&1 | tail -2
GATE: FAILED (2 check group(s) red)
```

✅ Тексты событий и отсечка добавлены — владелец может проверить примером `php -r` выше.

Доказательство: `php -r ...` → `Платёж №20312 ...`; гейт: `bash bin/check.sh 2>&1 | tail -2` → `GATE: FAILED (2 check group(s) red)`. ⚪ Полный гейт проверяет агент, потому что он требует запуска командной строки.
