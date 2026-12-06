# Паспорт: скиллы под проект и сжатие на 30% (06.12.2026)

Проверяющий: `codex-role verifier`, модель `gpt-6.2-astra`, `RUNNER role=verifier model=gpt-6.2-astra sandbox=workspace-write rc=0`.

| # | Критерий | Команда | Дословный вывод | Итог |
|---|---|---|---|---|
| 1 | Сжатие стартует при 30% | разбор `opencode.jsonc` | `{"auto": true, "buffer": "70%", "keep": {"tokens": 15000}}` | пройдено |
| 2 | Поле поддержано установленной версией | `grep -a -c 'Compaction.Percent' /root/.opencode/bin/opencode` | `2` | пройдено |
| 3 | Блок скиллов в контракте | `grep -n 'Скиллы' …/2026-12-06-init-contract.md` | строка 28 (блок 7) и строка 45 (раздел 6) | пройдено |
| 4 | Шлюз описан | `grep -c 'securityScore' …/2026-12-06-init-contract.md` | `3` | пройдено |
| 5 | Ворота `projects` | `git status --porcelain`, `git rev-list --left-right --count origin/main...HEAD` | `0`, `0	0` | пройдено |

Проверка 5 по `/root/workspaces/tools` в прогоне дала `3` строки: это три файла самого проверяющего (`*.md`, `*.err`, `*.transcript.jsonl`), они закоммичены этим же PR. Повторный замер лидом после коммита: `tools: 0 / 0 0`.

Вердикт проверяющего по проверкам 1–4: `PASSPORT: PASS`.

PASSPORT: PASS