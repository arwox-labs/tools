## Что сделано

Изменены только 2 файла:

- В [opencode.jsonc](/root/.config/opencode/opencode.jsonc) добавлено разрешение shell с 6 узкими запретами в конце массива `permissions`.
- В [codex-role](/root/workspaces/tools/bin/codex-role:194) для запуска Codex установлен `-s danger-full-access`.

## Проверки

```text
cd /root/workspaces/projects && timeout 60 opencode plugin list 2>&1 | grep -c local
8

cd /root/workspaces/tools && grep -c 'danger-full-access' bin/codex-role
1

cd /root && git --git-dir=/root/workspaces/system/contour-config.git --work-tree=/root status --porcelain .config/opencode/opencode.jsonc | head -2
 M .config/opencode/opencode.jsonc
```

## Итог

**Реализовано.** Конфигурация загружается; защита секретов и заданные запреты сохранены. Коммитов не делал.

### Дальнейшие шаги

- Дополнительных действий не требуется.
- Выбор владельца не требуется.
