# Поиск доступа: почему агент не нашёл ключ и что сделано (06.12.2026)

## Причина провала (доказано в этой сессии)

1. Индекс с ответом существовал: `projects/docs/ENV-REGISTRY.yaml`, 12 148 строк, шапка «values never here», запись `tavily → TAVILY_API_KEY`.
2. Правила агентов о нём молчали: `grep -c 'ENV-REGISTRY'` → `0` в `~/.config/opencode/AGENTS.md` и `~/.codex/AGENTS.md`.
3. Обновление индекса `pm2 secrets-registry` — `disabled` по решению владельца 05.10 (100% CPU), индекс заморожен на 2026-10-25.
4. Прямой `grep` по `secrets/**` отбивается permission-слоем оболочки.
5. Итог: единственным рабочим путём был случайный `find`, его вывод обрезался. Три слоя (индекс, права, правила) не были связаны.

Корень: дефект конфигурации контура, не модели.

## Что внедрено

`tools/bin/cred-find <service|VAR|path>` — единственный штатный путь поиска. Источники: индекс и живой список имён `secrets/`. Печатает сервис, имена переменных, путь, дату индекса; значения не печатает.

Коды: `0` есть, `3` нет ни в одном источнике, `2` проверка неполная. Правило 20 в 2 глобальных файлах: вопрос владельцу только после `3` с цитатой `NOT-FOUND`.

Нормализация запроса: `tavily`, `TAVILY_API_KEY`, `tavily.env`, `mcp.tavily.com` дают одно попадание.

## Проверки

```
cred-find tavily            → HIT service=tavily vars=TAVILY_API_KEY file=/root/workspaces/secrets/services/tavily.env auth=unknown index=2026-10-25  (rc=0)
cred-find mcp.tavily.com    → та же строка + matched=tavily  (rc=0, 1 строка)
cred-find zz-none-zz        → NOT-FOUND query=zz-none-zz tried=none sources=registry,live index_age_hours=1014  (rc=3)
cred-find-test              → cred-find-test: 9/9 ok  (rc=0)
```

## Отклонено

1. Включить `pm2 secrets-registry`: владелец остановил его 05.10 из-за CPU; при давности индекса больше 14 дней решает живой список имён.
2. Пустой файл-пустышка под новый ключ: даёт ложное «есть»; вернуть отдельным решением с состоянием `empty`.
3. Второй индекс: дубль `ENV-REGISTRY.yaml`.

Открыто: дешёвое обновление индекса и учёт незаполненных заявок.

Паспорт: `tools/docs/passport/20261206-cred-find.md`.