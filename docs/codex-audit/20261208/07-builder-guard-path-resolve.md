## Что сделано

Изменены только [index.ts](/root/.opencode/plugins/guard/index.ts) и [policy.test.js](/root/.opencode/plugins/guard/policy.test.js). Добавлена экспортируемая `isConfigPath`: она разрешает и нормализует путь, проверяет 3 заданных префикса и при ошибке возвращает `false`. Проверка файловых инструментов использует её; shell-проверка оставлена без изменений.

## Проверки

```text
$ cd /root/.opencode/plugins/guard && node policy.test.js | tail -1
guard-policy-test: 9 passed, 0 failed

$ grep -c 'path.resolve' /root/.opencode/plugins/guard/index.ts
1

$ cd /root/workspaces/projects && timeout 60 opencode plugin list 2>&1 | grep -c local
8
```

## Что это значит

Путь с `..` проходит нормализацию перед сравнением с защищёнными каталогами. Оба новых случая включены в результат `9 passed, 0 failed`.

## Итог

**Реализовано.**

### Дальнейшие шаги

- Дальнейших действий по этому атому не требуется.
- Выбор владельца не требуется.
