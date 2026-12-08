**Что сделано**

В [REPORT-FORMAT.md](/root/.config/opencode/REPORT-FORMAT.md:15) добавлен дословно указанный абзац. Других файлов не менял.

**Проверки**

- `grep -c 'служебные строки' /root/.config/opencode/REPORT-FORMAT.md` → `1`
- `grep -c 'RUNNER role=' /root/.config/opencode/REPORT-FORMAT.md` → `1`

**Итог**

Реализовано. Попытка `git diff --check` не выполнилась: `/root` не является git-репозиторием. Git-изменений не делал.

**Дальнейшие шаги**

- Дальнейших действий не требуется; выбор владельца не нужен.
