## Причина размера

Git dir занимает **943M** и содержит **76 133 объекта**. Среди крупнейших reachable blobs — файлы из виртуального окружения, данные БД и архивы/фрагменты:

```text
SIZE_BYTES SHA                                      PATH
258824368  cdc8c58fca820151e36f29960bf083177cd060d8 (no-path; Git не вывел путь)
143260920  3a7dfb3b980403e5ff0db0b375464047f33d812d goal-sandbox/.tools/bd
121158216  0e3e3656bccb0a4e5624b5480d0ca8206016506d tools/llm-providers/.venv-aider/lib/python3.12/site-packages/playwright/driver/node
100663296  a91d2c5ce01288fe7a95dfaf34bb075edfdcfc8d claude-hiddify-manager/docker-data/mariadb_data/ib_logfile0
 99139584  bfff846010bf2eb34946d93387c00cf1d96ca685 data/screening.db.bak-20260811
 50150507  7aa8d83a819611a5058f4ab23b96d68d046e860e clients/asense.store/output/screenshot2.png
 35123345  c5dd7ead5ad9922c088cc1c991aa7b108a20f0d1 tools/llm-providers/.venv-aider/lib/python3.12/site-packages/numpy.libs/libopenblas64_p-r0-0cf96a72.3.23.dev.so
 29260051  a68e218c01272f8924658f3b2c94dbbe2fccb685 data/01KP2KCC2PTTNSCE3VAGSMV0VZ/chunks/000001
 26468748  a273b6b52b76ae489bf1b6f199fcf91f21719204 data/01KP8CRQK83AE6B48ST66PDXHJ/chunks/000001
 23577689  72d875044efb089c662066a405ee1d6b8723ab24 data/01KNWSZR4SVVEYH2RKZA27BSFF/chunks/000001
```

Первая запись — blob без пути в выводе `git rev-list --objects --all`; для него проверки пути, даты и ignore неприменимы. У остальных девяти записей пути найдены.

## Размер reachable blobs по верхним каталогам

| Каталог | MB |
|---|---:|
| tools | 692.42 |
| data | 593.05 |
| bitrix | 342.64 |
| server-recovery | 342.42 |
| (root) | 257.29 |
| claude-hiddify-manager | 154.85 |
| goal-sandbox | 137.00 |
| clients | 102.08 |
| arwox-landing | 77.39 |
| scripts | 62.39 |
| b24-sites | 55.16 |
| docs | 44.59 |
| .scratch | 21.24 |
| b24-tz-sign | 17.71 |
| lib | 16.20 |

Суммы по путям могут превышать размер git dir: таблица считает размеры reachable blob-объектов, а `du` измеряет фактическое место на диске.

## Топ-10 путей: HEAD и ignore

| Путь | Последний коммит по пути | В HEAD | Ignore |
|---|---|---|---|
| `goal-sandbox/.tools/bd` | 2026-08-17 `21e2ad880` | GONE | IGNORED: `.gitignore:217` |
| `tools/llm-providers/.venv-aider/lib/python3.12/site-packages/playwright/driver/node` | 2026-08-23 `5984138f0` | GONE | IGNORED: `.gitignore:60` |
| `claude-hiddify-manager/docker-data/mariadb_data/ib_logfile0` | 2026-06-27 `59dde44ce` | GONE | NOT_IGNORED |
| `data/screening.db.bak-20260811` | 2026-08-12 `18676ffc1` | GONE | IGNORED: `.gitignore:147` |
| `clients/asense.store/output/screenshot2.png` | 2026-06-27 `59dde44ce` | GONE | IGNORED: `.gitignore:280` |
| `tools/llm-providers/.venv-aider/lib/python3.12/site-packages/numpy.libs/libopenblas64_p-r0-0cf96a72.3.23.dev.so` | 2026-08-18 `cf955a9ac` | GONE | IGNORED: `.gitignore:60` |
| `data/01KP2KCC2PTTNSCE3VAGSMV0VZ/chunks/000001` | 2026-06-27 `59dde44ce` | GONE | IGNORED: `.gitignore:147` |
| `data/01KP8CRQK83AE6B48ST66PDXHJ/chunks/000001` | 2026-06-27 `59dde44ce` | GONE | IGNORED: `.gitignore:147` |
| `data/01KNWSZR4SVVEYH2RKZA27BSFF/chunks/000001` | 2026-06-27 `59dde44ce` | GONE | IGNORED: `.gitignore:147` |
| `tools/llm-providers/.venv-aider/lib/python3.12/site-packages/scipy.libs/libscipy_openblas-68440149.so` | 2026-08-18 `cf955a9ac` | GONE | IGNORED: `.gitignore:60` |

Все десять путей из топ-листа отсутствуют в HEAD, а девять из десяти соответствующих путей сейчас покрыты ignore-правилами. Первая строка без пути не включена в path-based проверки.

**Состояние репозитория:** `git branch -r` показал 275 remote branches; `.git` в worktree — файл-указатель на `/root/workspaces/git-dirs/agent-contour.git`. Изменений и команд, меняющих состояние репозитория, не выполнялось.
