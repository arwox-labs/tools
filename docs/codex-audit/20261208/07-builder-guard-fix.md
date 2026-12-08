### Что сделано

Изменены только [index.ts](/root/.opencode/plugins/guard/index.ts) и [policy.test.js](/root/.opencode/plugins/guard/policy.test.js). Команды закрытия для `shell`/`bash` теперь обходят учёт бюджета; отказ предлагает завершить шаг, показать доказательства и закрыть дорожную карту, без требования коммита. Лимиты 1500/400 и перехват родителя сохранены.

### Проверки

```text
node policy.test.js | tail -1
guard-policy-test: 4 passed, 0 failed

timeout 60 opencode plugin list 2>&1 | grep -c local
8

grep -c 'setTimeout\|await ctx.session.get' /root/.opencode/plugins/guard/index.ts
1
```

### Итог

**Реализовано.**

### Дальнейшие шаги

- Дополнительных действий не требуется.
- Выбор владельца не требуется.
