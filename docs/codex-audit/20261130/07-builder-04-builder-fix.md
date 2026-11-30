Изменил только [demo/index.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/demo/index.php): статусы известных заявок берутся из `Store::listBookings()`, выборка `crm.deal.list` кэшируется на 30 секунд. Для отсутствующих в реестре заявок сохранён живой запрос КИНТ, максимум на 5 ref за запрос; ошибки КИНТ не кэшируются. KINT остаётся read-only.

Проверки кода:

```text
$ php -l demo/index.php
No syntax errors detected in demo/index.php
```

```text
$ bash bin/check.sh 2>&1 | tail -3
  OK   no .env in the index

GATE: PASS
```

`git diff --check` вывода не дал.

Живой список на `https://kint.b244.ru` вернул HTTP 200, `total=4`, все 4 статуса непустые. Но заданные лимиты времени не достигнуты:

```text
request=1 http=200 total=3.355880
total=4 statuses_nonempty=0 rows=4
request=2 http=200 total=1.639538
total=4 statuses_nonempty=4 rows=4
```

Первый подсчёт статусов использовал ключ `Status`, тогда как JSON содержит `status` в нижнем регистре; повторный подсчёт подтверждает 4 непустых статуса. Публичная служба не подхватывает локальный diff, поэтому эти времена не измеряют изменённый код. Локальных PHP-воркеров для `strace` в окружении нет; проверку подключения к КИНТ после изменения выполнить не удалось. Изменения не доставлялись на сервер.

⚪ Проверяет агент: число соединений к КИНТ на воркерах после применения diff — воркеров в текущем окружении нет.

✅ Локальный файл изменён и проходит синтаксическую проверку и gate — владелец может проверить командами выше.  
Доказательство: `php -l demo/index.php` → `No syntax errors detected`; `bash bin/check.sh 2>&1 | tail -3` → `GATE: PASS`
