GitHub `main` указывает на требуемый SHA `f0961bdfd10b5ed4150b316f3bf5e50b1cd1ab20`. Каталог `/tmp/opencode/kint-fresh/.git` смонтирован только для чтения, поэтому `git fetch` и `git reset` не выполнены.

| Проверка | Локальный результат |
|---|---|
| `git rev-parse HEAD` | `20daafaa2e14486fd736c0399b96a11d3411b22e` |
| `git status --porcelain` | ` M src/SyncEngine.php` |
| `wc -l src/SyncEngine.php` | `6317 src/SyncEngine.php` |
| `git log -1 --oneline` | `20daafa Merge pull request #628 from arwoxbx24/codex/80-policy-transfer` |
| 80.81 | Ожидаемые 4 добавленные строки присутствуют в локальном diff. `booking[$kintId] has` — строка `1531` в добавленном блоке. |

FAIL
