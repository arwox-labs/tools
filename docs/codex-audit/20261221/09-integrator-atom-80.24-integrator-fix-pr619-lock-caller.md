**Что сделано.** В существующем PR #619 обновлён `src/SyncEngine.php`. Теперь `syncInvoices()` обрабатывает счета и отправляет накопленные пакеты внутри `withBillingLock()`. Предыдущий SHA — `025a824577ff2c8f0cef1ff7d4430dcff1458059`.

**Что это значит.** Сравнение с `main` (`96fe73bf982e2fb7bd7740f704953f801881fd06`) показывает ровно 1 изменённый файл — `src/SyncEngine.php`. CI подтвердил новый SHA. Запросов к KINT не выполнялось.

**Итог.** Стыки согласованы в объёме атома 80.24. PR #619 открыт.

`gh pr view 619 --json number,url,headRefOid,state`

```json
{"headRefOid":"4d7d7590152a864689bc088c404f96ac0cb9f11b","number":619,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/619"}
```

`gh pr checks 619`

```text
test	pass	25s	https://github.com/arwoxbx24/kint-b24/actions/runs/50768925361/job/156666476656	
```

PASS
