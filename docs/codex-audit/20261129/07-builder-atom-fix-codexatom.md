В [codex-atom](/root/workspaces/tools/bin/codex-atom) добавлен `--ignore-user-config` сразу после `codex exec`. `bash -n` и проверка единственного вхождения флага прошли.

Тестовый атом не выполнился: Codex сообщил, что `--trust` нельзя использовать вместе с `--ignore-user-config`. Я не менял другие аргументы, поэтому `/tmp/opencode/atomtest/ok.txt` не создан. Исходная папка проекта отсутствовала; я создал её для запуска.
