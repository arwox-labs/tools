Изменены только два разрешённых файла:

- В [.githooks/pre-push](/root/workspaces/projects/.githooks/pre-push) добавлена проверка fast-forward; удаление ветки пропускается через `continue`. Блок gitleaks сохранён. Escape hatch описан комментарием.
- Создан исполняемый [.githooks/pre-push-test](/root/workspaces/projects/.githooks/pre-push-test). Он проверяет обычный push и блокировку force push после `git commit --amend`; временные каталоги удаляются через `safe-delete`.

Проверки:

```text
$ bash /root/workspaces/projects/.githooks/pre-push-test
9:45PM INF Unknown SCM platform. Use --platform to include links in findings. host=
9:45PM INF 1 commits scanned.
9:45PM INF scanned ~13 bytes (13 bytes) in 222ms
9:45PM INF no leaks found
To /tmp/pre-push-test.ebAQn0/remote.git
 * [new branch]      HEAD -> main
BLOCKED: non-fast-forward push refs/heads/main (this would rewrite history)
error: failed to push some refs to '/tmp/pre-push-test.ebAQn0/remote.git'
ALL TESTS PASSED
rc=0
```

```text
$ sh -n /root/workspaces/projects/.githooks/pre-push
(no output)
rc=0
```

```text
$ git -C /root/workspaces/projects status --porcelain
 M .githooks/pre-push
?? .githooks/pre-push-test
rc=0
```
