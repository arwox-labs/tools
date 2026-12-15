oc-verify-remote-1214 — вывод в порядке a–e. Коды выхода: a=1, b=1, c=1, d=0, e=0. В обеих попытках a–c вывод совпал. В b коды `gh`, `base64`, `grep` составили 1, 0, 1.
error connecting to api.github.com
check your internet connection or https://githubstatus.com
error connecting to api.github.com
check your internet connection or https://githubstatus.com
error connecting to api.github.com
check your internet connection or https://githubstatus.com
772:    "alibaba-token-plan": {
773-      "settings": {
774-        "timeout": 1800000
775-      },
776-      // 15.12 owner: The model is on the Alibaba Token Plan subscription and absent from its alibaba-token-plan entry in models.dev, so it is added locally.
777-      // Limits: models.dev catalog entry vercel/deepseek/deepseek-v4.1-flash-1214 (release 2026-12-14). Rollback: delete this models block when the catalog carries the id.
778-      "models": {
779-        "deepseek-v4.1-flash-1214": {
780-          "name": "DeepSeek V4.1 Flash 1214",
781-          "family": "deepseek-flash",
782-          "releaseDate": "2026-12-14",
783-          "attachment": true,
784-          "capabilities": {
785-            "tools": true,
786-            "input": ["text", "image"],
787-            "output": ["text"],
788-            "reasoning": { "supported": true, "toggle": true, "effort": ["low", "high", "max"] }
789-          },
790-          "limit": { "context": 1048576, "output": 262144 }
791-        }
792-      }
793-    },
794-    // 14.10 owner: hard split — OpenCode/OpenCode Go never run Claude models (Claude = Claude agents + Agent SDK only). blacklist: opencode.ai/docs/providers. Rollback: opencode.jsonc.bak-2026-10-14-no-claude.
0	0
RESULT: remote-ok=no local-ok=yes divergence=0 0
Заявленный SHA доставки `bf21616dbdcc5fde1b550199214711b6bae03832` на удалённой `main` не подтверждён.
FAIL
PASSPORT: FAIL: GitHub API недоступен, проверки a–c не подтвердили SHA, строку модели и состав изменений на удалённой main.
