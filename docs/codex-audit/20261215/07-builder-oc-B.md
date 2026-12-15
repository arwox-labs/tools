**oc-B — реализовано.** LAW требует сверять каждое сообщение владельца с последним принятым списком и отправлять полный список через нативный `todowrite` до следующего действия. Изменение в плагине ограничено текстом LAW. [todo-gate/index.js](/root/workspaces/tools/opencode-plugins/todo-gate/index.js:29)

Изолированный тест проверил 3 сообщения, включая прерывание до вызова `todowrite`. Он сопоставил ID сообщений с принятыми вызовами и полными снимками списка. Порядок действий проверяется в тестовом сценарии через существующие хуки todo-gate. [oc-owner-turn-test](/root/workspaces/tools/bin/oc-owner-turn-test)

```text
PASS: msg-1/call-1, msg-2/call-2, msg-3/call-3; 3 full snapshots; existing IDs preserved; no duplicates
PASS: interrupted msg-2 and status msg-3 stayed open until accepted; premature action detected
rc=0
```

`grep -Fc` вернул `1`. Полный `git diff --stat` с 2 ранее изменёнными файлами и отдельная статистика нового теста записаны в [отчёте builder](/root/workspaces/tools/docs/codex-audit/20261215/27-builder-oc-B.md).

PASS
