Готово. Изменены только [AGENTS.md](/root/workspaces/projects/AGENTS.md) и новый [agent-runs-persistence.md](/root/workspaces/projects/docs/agent-rules/global/agent-runs-persistence.md).

Проверки: файл существует, 32 строки; `agent-runs-save` найден в `AGENTS.md`; `file -i` показывает UTF-8 для обоих файлов; `git diff --check` прошёл. `tools/bin/utf8-guard` отсутствует, поэтому использована предусмотренная запасная проверка `file -i`. В `AGENTS.md` добавлена одна строка, прежние строки сохранены. Коммитов не делал.
