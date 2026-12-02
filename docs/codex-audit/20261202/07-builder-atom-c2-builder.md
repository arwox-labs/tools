Исправлены оба дефекта в [detect.js](/root/workspaces/tools/opencode-plugins/no-tails/detect.js); добавлены проверки в [detect.test.js](/root/workspaces/tools/opencode-plugins/no-tails/detect.test.js).

- `classify(text)` разделяет блокировки и заметки с префиксом `NOTE:`; `detectTails(text)` возвращает только блокировки.
- «Контрольная точка: владелец выдаёт токен» возвращает `rc=0`; контрольная точка про удаление карантина агентом — `rc=1` с `CHECKPOINT-OWNER`.
- Тесты: 21/21 проходят. Корпус: `flagged=4/30`; оба обязательных файла в списке. `git diff --check` ошибок не выявил.

Ограничение: требование `notes=M` не выполнено. Разрешённый `bin/tail-guard` импортирует только `detectTails` и не выводит заметки или их счётчик. Так как его менять запрещено, корпусная команда сейчас показывает только `flagged=4/30`.
