Изменён только [целевой HTML-файл](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/ppo/2026-12-01-kint-bitrix24-mvp.html): строка «КартыГостя» обновлена с датой проверки `01.12.2026`, а карта гостя удалена из перечня заблокированного ответом КИНТ. Счётчики и легенду не менял.

Проверки:

```text
$ grep -c 'карта гостя недоступна' docs/ppo/2026-12-01-kint-bitrix24-mvp.html
0

$ grep -o 'стрРеквизиты[^<]\{0,40\}' docs/ppo/2026-12-01-kint-bitrix24-mvp.html
стрРеквизиты

$ bash bin/check.sh | tail -3
  OK   no .env in the index

GATE: PASS
```

Первая проверка и гейт успешны; grep для `стрРеквизиты` показывает одно вхождение, обрезанное на HTML-теге `<code>`.

✅ Исправлены сведения о карте гостя — проверить в браузере, открыв раздел «Ограничения КИНТ».  
Доказательство: `grep -c 'карта гостя недоступна' docs/ppo/2026-12-01-kint-bitrix24-mvp.html` → `0`; `bash bin/check.sh | tail -3` → `GATE: PASS`.
