Открыт [PR #619](https://github.com/arwoxbx24/kint-b24/pull/619) из `codex/80-billing-lock` в `main`. PR открыт, CI в ожидании.

Базовый SHA `main` — `96fe73bf982e2fb7bd7740f704953f801881fd06`. В `src/Store.php` на строке 15 подтверждено `public readonly string $path;`. Сравнение с базовым SHA показало ровно 1 изменённый файл, `src/SyncEngine.php`. Опубликованный файл побайтно совпадает с локальным, `php -l` прошёл. Тело PUT передано через stdin из-за размера файла.

`gh pr view 619 --json number,url,headRefOid,state`

```text
{"headRefOid":"025a824577ff2c8f0cef1ff7d4430dcff1458059","number":619,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/619"}
```

`gh pr checks 619`

```text
test	pending	0	https://github.com/arwoxbx24/kint-b24/actions/runs/50768275950/job/156664317687	
```

PASS
