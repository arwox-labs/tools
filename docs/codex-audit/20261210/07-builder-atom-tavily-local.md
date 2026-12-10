Реализовано. Изменён только блок `tavily` в [opencode.jsonc](/root/.config/opencode/opencode.jsonc). Остальное содержимое сохранено.

Проверки: валидатор OpenCode — `0`; команда `tavily-mcp` — `1` совпадение; прежний URL — `0` совпадений.

```jsonc
    // 10.12 (владелец: Tavily отваливался на 30-секундных таймаутах удалённого стрима):
    // локальный stdio-сервер вместо remote HTTP. Откат — вернуть прежний блок.
    "tavily": {
      "type": "local",
      "command": ["tavily-mcp"],
      "environment": { "TAVILY_API_KEY": "{env:TAVILY_API_KEY}" },
      "enabled": true
    },
```

Перезапуск, commit и push не выполнялись. Значения секретов не выводились.

Дальнейшие шаги:
- Передать результат лиду; выбор владельца не требуется.
