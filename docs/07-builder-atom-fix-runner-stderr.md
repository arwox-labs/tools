Правка внесена только в [bin/codex-role](/root/workspaces/tools/bin/codex-role:163). Если stdout пуст, а stderr содержит текст помимо служебных строк `tokens used` и `---`, stderr копируется в артефакт с пометкой `from=stderr`; оригинальный `.err` сохраняется. Проверка пустого ответа остаётся после этого шага.

- C1 `bash -n /root/workspaces/tools/bin/codex-role` → rc=0
- C2 `grep -n 'from=stderr' /root/workspaces/tools/bin/codex-role` → строки есть (178, 198)
- C3 `codex-role verifier docs/07-builder-atom-observe.md` → **не пройдена**: оба запуска завершились `rc=1`, артефакт непустой (`bytes=529`, `from=stderr`). В `.err` указана ошибка инициализации Codex: `failed to initialize in-process app-server client: Read-only file system`.
- C4 повторный запуск того же атома дал тот же результат: `rc=1`, `bytes=529`, `from=stderr`.

Поэтому C3 и проверку прежнего поведения при пустом `.err` подтвердить не удалось. «Текстовый отказ без правок» тут неприменим: правка сделана, но успешный прогон ограничен ошибкой среды.
