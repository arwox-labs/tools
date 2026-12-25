PASS

Атом 80.42. PR #624 открыт из `codex/80-cli-filter` в `main`.

- В `main` на SHA `db554ed1aae133ab72b62703d541953ff10f9b8f` подтверждён вызов `withBillingLock` на строке 446. GitHub подтвердил слияние PR #621.
- Сравнение показало ровно 1 файл, `bin/sync.php`, с 4 добавленными и 0 удалёнными строками. `batch()` исключает команды `invoices-*`, параметры которых изменил `filterPortalFields`. `php -l` прошёл.
- Проверка CI на момент запроса ожидала выполнения.

`gh pr view 624 --json number,url,headRefOid,state`

```json
{"headRefOid":"49fa15846c260a0f2fd7ce56c95bed696395edf9","number":624,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/624"}
```

`gh pr checks 624`

```text
test	pending	0	https://github.com/arwoxbx24/kint-b24/actions/runs/50772244825/job/156677552411	
```
