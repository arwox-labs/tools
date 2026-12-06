**реализовано**

Изменены только [ROLE-MODELS.md](/root/.config/opencode/ROLE-MODELS.md) и [opencode.jsonc](/root/.config/opencode/opencode.jsonc). В справочник добавлена таблица 13 ролей, в конфиге обе строки с числом обновлены до 13.

Проверки:

- `grep -c '^| \`[a-z-]*\` *|' ...` → `13`
- Строка `| \`log-auditor\` | gpt-6-luna | low | read-only |` присутствует.
- `grep -c '12 ролей' ...` → `0`; `grep -c '13 ролей' ...` → `2`.
- `diff <(sed -n '/log-auditor/p' ...) /dev/null` вывел строку роли.
- `codex-role --list | wc -l` → `13`.
