### Что сделано

Сократил только [AUTO-GITHUB-LAW.md](/root/.config/opencode/AUTO-GITHUB-LAW.md) и [GITHUB-CLEAN-LAW.md](/root/.config/opencode/GITHUB-CLEAN-LAW.md). В обоих сохранил правила доставки, запретов, чистоты репозитория и ответственности родительской сессии.

### Что это значит

Проверки выдали:

```text
wc -m:
1382 /root/.config/opencode/AUTO-GITHUB-LAW.md
1436 /root/.config/opencode/GITHUB-CLEAN-LAW.md
2818 total

grep -c 'gh pr merge' AUTO-GITHUB-LAW.md:
2

grep -c '0	0\|0 0' GITHUB-CLEAN-LAW.md:
1
```

### Итог

**Реализовано** по заданным проверкам. Другие файлы не менял; Git-команды не запускал.

### Дальнейшие шаги

- Лиду — принять патч и вести атом по своему процессу; выбор владельца не требуется.
