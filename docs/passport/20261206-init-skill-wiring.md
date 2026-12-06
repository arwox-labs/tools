# Паспорт: скилл инициализации подбирает скиллы (06.12.2026)

Проверяющий: `codex-role verifier`, модель `gpt-6.2-astra`, `RUNNER role=verifier model=gpt-6.2-astra sandbox=workspace-write rc=0`.

| # | Критерий | Команда | Дословный вывод | Итог |
|---|---|---|---|---|
| 1 | Скилл вызывает шлюз | `grep -c 'skill-add' …/project-init/SKILL.md` | `2` | пройдено |
| 2 | Шаг и критерий чеклиста есть | `grep -n 'Скиллы' …/project-init/SKILL.md` | строка 36: вердикт PASS, `sec=`, `sha=`, стоп при находке | пройдено |
| 3 | Скилл инициализации версионируется | `check-ignore -v` для `project-init` и `caveman` | project-init rc=1 (не игнорируется), caveman → `.gitignore:32` (игнорируется) | пройдено |
| 4 | Файлы скилла в индексе | `git ls-files .agents/skills/project-init | wc -l` | `3` | пройдено |
| 5 | Ворота `projects` | `git status --porcelain`, `git rev-list --left-right --count origin/main...HEAD` | `0`, `0	0` | пройдено |

Проверка 5 по `tools` дала `2` строки — файлы самого проверяющего, закоммичены этим же PR. Замер лидом после коммита: `tools: 0 / 0 0`.

Вердикт проверяющего по проверкам 1–4: `PASSPORT: PASS`.

PASSPORT: PASS