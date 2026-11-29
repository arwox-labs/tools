| Проверка | Команда | Вывод |
|---|---|---|
| Распределение sync_map | `sqlite3 -readonly /var/lib/kint-b24/sync.db "select entity,count(*) from sync_map group by entity;"` | `contact\|60`<br>`deal\|39`<br>`invoice\|35`<br>`payment\|55` |
| Журнал синхронизации по дням | `sqlite3 -readonly /var/lib/kint-b24/sync.db "select substr(ts,1,10),count(*),sum(case when level='error' then 1 else 0 end) from sync_log group by 1;"` | `2026-11-27\|2297\|0`<br>`2026-11-28\|4310\|0`<br>`2026-11-29\|3851\|0` |
| Сделки B24, контакты, выборка КИНТ, reconcile, сверка 10 сделок | Команды `php -r` и `php bin/reconcile-kint-b24.php --limit=10` из задания | **Не выполнены:** запуск из указанного рабочего каталога завершился `Could not open input file: bin/reconcile-kint-b24.php`. Скрипты найдены в `/root/workspaces/projects/clients/sanatory-avto/kint-b24/`, вне разрешённой для записи области. |

## Вывод

а) В журнале есть записи за 27–29 ноября 2026; во все три дня число ошибок — 0. Более раннюю дату начала по этим данным подтвердить нельзя.

б) Нельзя подтвердить, что все заявки с телефоном созданы в B24: запрошенные сравнения КИНТ и B24 не выполнены.

в) Наличие или отсутствие расхождений не установлено: reconcile и проверка 10 соответствий не запускались. `bd list` также не сработал: база Beads недоступна для чтения из-за ошибки доступа к lock-файлу.
