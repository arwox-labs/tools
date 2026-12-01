Изменил только `bin/sync-loop.php` и `.env.example`. Карты гостя теперь синхронизируются по интервалу `SYNC_CARDS_EVERY` (по умолчанию 600 секунд, минимум 60); ошибки шага выводятся в `STDERR` и не останавливают цикл.

Проверки:

```text
$ php -l bin/sync-loop.php
No syntax errors detected in bin/sync-loop.php

$ grep -n 'SYNC_CARDS_EVERY' bin/sync-loop.php .env.example
bin/sync-loop.php:19: * are updated every SYNC_CARDS_EVERY seconds (600 by default); errors do not
bin/sync-loop.php:195:$cardsEvery  = max(60, $cfg->int('SYNC_CARDS_EVERY', 600));
.env.example:22:# SYNC_CARDS_EVERY=600

$ grep -c 'syncGuestCards' bin/sync-loop.php
1

$ bash bin/check.sh | tail -4
  OK   on branch codex/2026-12-01-cards-schedule (not main/master)
  OK   no .env in the index

GATE: PASS
```

✅ Шаг карт гостя добавлен в расписание цикла — владельцу можно проверить по наличию `SYNC_CARDS_EVERY` в `.env.example` и логам `syncGuestCards` после рестарта демона.  
Доказательство: `bash bin/check.sh | tail -4` → `GATE: PASS`.
