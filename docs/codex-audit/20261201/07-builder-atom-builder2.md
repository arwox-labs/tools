✅ Схема заменена в [HTML-документе](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/ppo/2026-12-01-kint-bitrix24-mvp.html). Текстовые строки укладываются в фигуры по оценке `длина × 7,2 px`; переполнений нет. Вне SVG документ не менял.

Доказательство: проверка схемы → `ellipse=2, polygon=2, rect=12, да=2, нет=2, chars=4963`; `overflow: none`.

✅ Гейт пройден — результат можно проверить командой `bash bin/check.sh | tail -3`.

Доказательство: `bash bin/check.sh | tail -3` →

```text
  OK   no .env in the index

GATE: PASS
```
