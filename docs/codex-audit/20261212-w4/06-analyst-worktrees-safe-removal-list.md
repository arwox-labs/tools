**Гипотеза подтверждена.** Все 16 деревьев с отметкой `C*` в таблице R2 соответствуют критериям SAFE. Суммарный размер — **367247360 байт**. UNSAFE — **0**. Код выхода — `0`.

### SAFE

Для каждого пути `git status --porcelain --ignored=matching` вернул 0 строк с учётом подмодулей и неотслеживаемых файлов. В выводе `git worktree list --porcelain` родителя найдена запись с точным путём и тем же HEAD, который независимо вернули `git rev-parse HEAD` и `git log -1`. Размер каждой строки измерен командой `du -xsB1`.

| Абсолютный путь | Байты | HEAD | Дата коммита | Строка из `branch -a --contains <HEAD>` | Коммитов сверх upstream |
|---|---:|---|---|---|---|
| `/root/workspaces/projects/arwox-v3-src/.worktrees/claude/dcfg-drillstate` | 65863680 | `d7240ea880997b106c5194a685247718fe557012` | 2026-10-15 | `remotes/origin/main` | нет upstream |
| `/root/workspaces/projects/arwox-v3-src/.worktrees/claude/dcfg-gured` | 65921024 | `c90105813ee2fc3afd014deedbded710c202bc16` | 2026-10-16 | `remotes/origin/main` | нет upstream |
| `/root/workspaces/projects/arwox-v3-src/.worktrees/claude/dcfg-nr5cz` | 65818624 | `f54302597627925d0432cb09b4df912de583985c` | 2026-10-16 | `remotes/origin/main` | 0 |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/dcfg-0mfpb-restore` | 11177984 | `0776c8d6854f06b29dd52859ed94efe57cfa4d59` | 2026-10-27 | `remotes/origin/main` | 0 |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/dcfg-allmat-r1` | 19746816 | `f45bcbb81cf9747eb0c98c9550bde2490dec7d05` | 2026-10-27 | `remotes/origin/main` | detached HEAD |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/dcfg-allmat-r2` | 19746816 | `f45bcbb81cf9747eb0c98c9550bde2490dec7d05` | 2026-10-27 | `remotes/origin/main` | detached HEAD |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/dcfg-allmat2` | 25980928 | `34ae1c3b9e2073914c567b3d6cf3b5794fdcbefb` | 2026-10-27 | `remotes/origin/main` | 0 |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/dcfg-kv8b5` | 10346496 | `e1a041e5b64c68b1cc913cd2b7696dd2e27523d1` | 2026-10-15 | `remotes/origin/main` | 0 |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/dcfg-kv8b5-t1` | 10346496 | `e1a041e5b64c68b1cc913cd2b7696dd2e27523d1` | 2026-10-15 | `remotes/origin/main` | 0 |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/dcfg-kv8b5-t3` | 10366976 | `e57b5352f229e2ed77475cf99a6ade1c3e60aad1` | 2026-10-27 | `remotes/origin/main` | 0 |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/eurosteklo-7ti` | 10342400 | `619f06405c899fe9d5c1fedd91572627afff5c0f` | 2026-10-15 | `remotes/origin/main` | нет upstream |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/eurosteklo-edm` | 10338304 | `90fcfa5af20c27496211abfb4cfd21d17f1987e5` | 2026-10-15 | `remotes/origin/main` | нет upstream |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/eurosteklo-ee2` | 10330112 | `2f41af0c0a4f326a899d04c36cc2ef6aadb1d4b3` | 2026-10-15 | `remotes/origin/main` | 0 |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/eurosteklo-rdy` | 10330112 | `5ff841b63804053c516a9aa91bbb9d1abbb9eab0` | 2026-10-15 | `remotes/origin/main` | 0 |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/eurosteklo-xeb` | 10260480 | `91f09f65654f3e3a14004e906fcd17cc82304f45` | 2026-10-15 | `remotes/origin/main` | 0 |
| `/root/workspaces/projects/clients/eurosteklo/.worktrees/claude/eurosteklo-y3w` | 10330112 | `c6bf675274d4175029a754a090c6c4b879201da4` | 2026-10-15 | `remotes/origin/main` | 0 |

У 10 деревьев диапазон `@{u}..HEAD` пуст. Для 4 веток без upstream и 2 деревьев с detached HEAD выполнено условие R2 о достижимости HEAD из ветки родителя. Проверка отражает локальное состояние ссылки `remotes/origin/main` на 12.12.2026.

**Сумма SAFE по строкам** — `197603328` байт для 3 деревьев `arwox-v3-src` + `169644032` байт для 13 деревьев `eurosteklo` = **367247360 байт**.

### UNSAFE

Список пуст. Проверено 16 из 16 путей. Ошибок инспекции — 0.
