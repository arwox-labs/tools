**oc-D заблокирован.** Среда отклонила запись в [context.md](/root/workspaces/projects/docs/agent-rules/global/context.md). `grep -n` вернул `rc=1`, совпадений нет.

Добавлен [oc-fact-reuse-test](/root/workspaces/tools/bin/oc-fact-reuse-test). Основной прогон вернул `rc=0`. Тест подтвердил повторное использование ссылки после 1 чтения индекса и свежее наблюдение перед каждым действием. 4 негативных сценария вернули `rc=1`.

Точный вывод команд, `git diff --stat` и подготовленный абзац сохранены в [отчёте роли](/root/workspaces/tools/docs/codex-audit/20261215/30-builder-oc-D.md).

FAIL
