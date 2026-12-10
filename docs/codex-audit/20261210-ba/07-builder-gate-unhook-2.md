Реализовано: в [git-hooks/dispatch](/root/workspaces/tools/git-hooks/dispatch:23) удалена только указанная строка. Остальные вызовы сохранены. Коммит и push не выполнялись.

Вывод 3 проверок:

```text
$ grep -c 'delegation-gate' /root/workspaces/tools/git-hooks/dispatch
0

$ bash -n /root/workspaces/tools/git-hooks/dispatch; echo rc=$?
rc=0

$ sed -n '20,25p' /root/workspaces/tools/git-hooks/dispatch
  fi
  [ -x "$CG" ] && { "$CG" pre-commit || exit $?; }
  [ -x /root/workspaces/tools/bin/todo-gate ] && { /root/workspaces/tools/bin/todo-gate || exit $?; }
  if ! "$SG" check --staged; then
    warn "secret-gate check --staged"
  fi
```

`atom-gate` сохранён выше указанного диапазона. Diff содержит ровно 1 удалённую строку.

Дальнейшие шаги:
- Лиду принять патч; выбор владельца не требуется.
