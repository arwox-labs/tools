Открыт [PR №614](https://github.com/arwoxbx24/kint-b24/pull/614) из `codex/80-billing-totals` в `main`. PR открыт, CI в статусе `pending`.

- `main` до и после открытия PR — `dfb9fc0b1e0e9afb8e72dbee27f64572623b9fc7`.
- `SyncEngine.php` на этом SHA вызывает `SearchText::normalize`, SHA файла `SearchText.php` — `c0152adfd22f4e302d12235d370fbafa3a7e2b56`.
- Сравнение с `main` выводит ровно `src/FieldMapper.php`. Файл в PR побайтово совпадает с локальным, `php -l` прошёл.

`gh pr view`:

```text
{"headRefOid":"7f872be8a5fa3c394cbfab12b1b0772511c9e1cf","number":614,"state":"OPEN","url":"https://github.com/arwoxbx24/kint-b24/pull/614"}
```

`gh pr checks`:

```text
test	pending	0	https://github.com/arwoxbx24/kint-b24/actions/runs/50764113752/job/156650476587	
```

PASS
