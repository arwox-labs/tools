| id | вердикт | команда | дословный вывод | основание |
|---|---|---|---|---|
| dcfg-6xbnt | KEEP | Проверить нельзя: доступные входные TSV не содержат актуального HTTP-запроса к поиску, версии и истории upstream-репозитория | — | Актуальная работоспособность поиска не установлена |
| dcfg-cfq9 | KEEP | Проверить нельзя: для проверки ahead/behind нужен запрещённый `git` | — | Расхождение локальных веток с origin не проверено |
| dcfg-gxqnf | KEEP | Проверить нельзя: для проверки истории слияния нужен запрещённый `git` | — | Состояние истории веток и stash не проверено |
| dcfg-qal8o | KEEP | `ls -l /root/.codex/config.toml /root/workspaces/system/contour-config.git` | `-rw------- 1 root root 24271 Nov 21 10:40 /root/.codex/config.toml`<br>`/root/workspaces/system/contour-config.git:` (содержимое каталога выведено, включая `HEAD` и объекты репозитория) | Дрейф и расхождение веток требуют git-сравнения; запрещённое чтение не выполнялось |
| dcfg-qbnhr | KEEP | `test -e /root/workspaces/projects/.claude/workflows/code-atom.js` | `EXISTS` (проверка `test -e`, сам файл прочитан через `sed`) | Шаблон существует; наличие файла не подтверждает все три требуемые правки |
| dcfg-d20zv | KEEP | `grep` по `/root/workspaces/projects/.claude/skills/csb/references/routing.md` и `autopilot.md` | Оба файла существуют; `routing.md` содержит таблицу навыков, `autopilot.md` существует. Точного подтверждения покрытия `no-yandex-stt` и `dataviz` не установлено | Утверждение о неполном покрытии не опровергнуто |
| dcfg-ez8sl | KEEP | Проверить нельзя: в атоме нет пути к файлу с измерениями или исходному JSONL | — | Точность grep-счёта и требуемого jq-фильтра не проверена |
| dcfg-ml3de | KEEP | Проверить нельзя: для проверки состава коммита нужен запрещённый `git` | — | Состав коммита `06c902a` не проверен |
| dcfg-nzcwl | KEEP | Проверить нельзя: атом описывает кандидатную цель, а не проверяемый текущий дефект; конкретный критерий не задан | — | Нельзя установить, выполнена ли цель или покрыта ли она заменой |
| dcfg-wl57a | KEEP | `readlink -f /root/.claude/skills/csb` | `/root/workspaces/projects/.claude/skills/csb` | Симлинк ведёт в projects, но активную ветку checkout без запрещённой git-команды установить нельзя |
| dcfg-6p5k7 | KEEP | `ls -la /root/workspaces/projects/.platform-core; test -e /root/workspaces/projects/.platform-core/skill-registry.yaml` | Каталог содержит `skill-registry.yaml`; файл существует | Статус `blocked` и наличие соответствующего `SKILL.md` не проверены |
| dcfg-8jt2g.2 | KEEP | `ls -l /root/.codex/config.toml` | `-rw------- 1 root root 24271 Nov 21 10:40 /root/.codex/config.toml` | Файл конфигурации найден, но политику разрешённых pnpm-команд нельзя подтвердить этой проверкой |
| dcfg-8jt2g.7 | KEEP | `find /root/workspaces/projects /root/workspaces/tools -path '*/package.json'` | Найдены package.json в проектах, но конкретный TanStack Start trial/dist и HTML без JS среди вывода не установлены | Критерии сборки и HTML не проверены |
| dcfg-8jt2g.8 | KEEP | `test -e /root/.claude/skills/frontend-design` | В проверке `ls -la /root/.claude/skills/csb` отображён только симлинк `csb`; наличие `frontend-design` не установлено | Требуемый симлинк не подтверждён |
| dcfg-67k1n | KEEP | `test -e /root/workspaces/secrets/projects/openrouter.env` | `MISSING /root/workspaces/secrets/projects/openrouter.env` | Путь из описания отсутствует, но по запрету секреты не проверял на альтернативное расположение; наличие ключа нельзя выводить из отсутствия файла |
| dcfg-jm1nw | KEEP | `test -e /root/workspaces/projects/.claude/skills/ui-ux-pro-max/SKILL.md` | `MISSING /root/workspaces/projects/.claude/skills/ui-ux-pro-max/SKILL.md` | Критерий наличия навыка не выполнен; остальные критерии демо также не подтверждены |
| dcfg-w6qdy | KEEP | `ls -ld /root/workspaces/projects/clients/eurosteklo /root/workspaces/projects/.beads` | `clients/eurosteklo` и `.beads` существуют | Наличие каталогов не показывает, исправлен ли Codex-гейт; нельзя безопасно проверить без запуска bd/гейта |
| dcfg-jm1nw.23 | KEEP | Проверить нельзя: в строке TSV нет описания проверяемого утверждения и конкретного пути/команды | — | Недостаточно данных для проверки заявленных E35–E38 условий |
| dcfg-nlnn | KEEP | `ls -l /root/.codex/hooks.json /root/.codex/.probe-cx` | `hooks.json` существует; `.probe-cx` отсутствует | Требуемая интеграция session-id и её цикл bd не подтверждены; сами хуки и bd не запускались |

ИТОГО CLOSE=0 KEEP=18

В `repo-inventory.tsv` перечислены репозитории и даты инвентаризации; он не подтверждает состояние утверждений этих атомов.
