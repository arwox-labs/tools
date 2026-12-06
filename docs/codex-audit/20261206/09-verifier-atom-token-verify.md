| Проверка | Дословный вывод | PASS или FAIL |
|---|---|---|
| 1. SQLite — число сообщений, cache read, input | `2076\|263713783\|4629673` | PASS |
| 2. `alibaba-cost-check --json` — наличие 4 полей | `{"day":"2026-12-06","input":3788812,"cache_read":236464375,"hit":"98.4","verdict":"WARN","input_status":"WARN","cache_status":"PASS","hit_warm":98.9,"input_warm":2705690,"cache_warm_status":"PASS"}` | PASS по наличию полей. Вердикт утилиты `WARN`, код выхода `1`. |
| 3. Настройка сжатия OpenCode | `69:  "compaction": {`<br>`70-    "auto": true,`<br>`71-    "keep": {`<br>`72-      "tokens": 15000`<br>`73-    }`<br>`--`<br>`396:    "compaction": {`<br>`397-      // 19.11: сервисные роли → GLM Flash (дёшево, короткие ответы).` | PASS |
| 4. Контекст и цены за 1M входных токенов. [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) | `CONTEXT LENGTH  \| 1M`<br>`(CACHE HIT)  \| OFF-PEAK  \| $0.003  \| $0.022`<br>`PEAK  \| $0.006  \| $0.044`<br>`(CACHE MISS)  \| OFF-PEAK  \| $0.15  \| $0.66`<br>`PEAK  \| $0.3  \| $1.32` | PASS |
| 5. Момент сжатия и объём сохраняемого контекста по умолчанию. [OpenCode](https://opencode.ai/docs/compaction) | “When a session approaches the model’s context limit, OpenCode summarizes the entire current conversation.”<br>“about 15,000 tokens by default” | PASS |

PASSPORT: PASS
