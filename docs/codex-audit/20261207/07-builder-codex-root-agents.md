Изменён только [bin/codex-role](/root/workspaces/tools/bin/codex-role:106): `/root/.agents` добавлен рядом с `/root/.config/opencode`.

Проверки:

1. `grep -c '/root/.agents' bin/codex-role` → `1`
2. `bash -n bin/codex-role && echo syntax-ok` → `syntax-ok`
3. Заданный `grep ... | head -1` показывает `writable_roots=[\"$out\"]` — это первый массив в файле, изолированный режим; `/root/.agents` находится во втором массиве, для обычного workspace-write.

Вердикт: **реализовано**. Проверка 3 в указанном виде выбирает другой массив.
