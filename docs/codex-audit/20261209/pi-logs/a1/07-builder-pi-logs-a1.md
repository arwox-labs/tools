Что сделано

- В [project-init-log](/root/workspaces/tools/bin/project-init-log) добавил для HYPOTHESIS секции `## Goal` и `## Findings`; FACT описание оставил прежним.
- Ошибка `bd create` теперь возвращает `E_BEADS`, `rc=5` и до 400 символов stderr в `detail`. `E_DEDUPE_UNAVAILABLE` остаётся для ошибок `bd list`.
- В [project-init-log-test](/root/workspaces/tools/bin/project-init-log-test) добавил проверку приёма spike с нужными секциями и проверку текста ошибки создания.

Что это значит

Критерии выполнены: receipt и дедупликация не менялись; тесты работают с поддельным `bd` и не пишут в реальную очередь.

Итог

**Реализовано.** `bash -n` завершился с кодом 0; тесты: 53 passed, 0 failed; `grep` нашёл `E_BEADS` и `## Findings`.

Дальнейшие шаги

- Следующий шаг — лид фиксирует результат атома; выбор владельца не требуется.
