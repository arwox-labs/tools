# Паспорт сдачи — 2026-12-06, атом agent-hygiene

Проверяющий: Codex `verifier` (gpt-6.2-astra, read-only), артефакт: `docs/codex-audit/20261206/09-verifier-atom-verify3.md`.

K1. Гейт блокирует маркер ✅ — `printf 'Готово. ✅\n' > /tmp/opencode/v1.txt; bash bin/tail-guard /tmp/opencode/v1.txt` → `GREEN-MARKER: маркер без доказательства`, `rc=1`. Пройдено.
K2. Паспорт годен только при вердикте в последней строке — с `PASSPORT: PASS` в конце `rc1=0`, после дописки `K12: тест` → `NO-PASSPORT`, `rc2=1`. Пройдено.
K3. Справочник ролей = 13 и содержит `log-auditor` — `grep -c` даёт обе величины ≥1. Пройдено.
K4. Конфиг без «12 ролей» — `0` и `2`. Пройдено.
K5. Снимок Beads и запрет `/tmp` — `bd-open.json` 957952 байта с `"id"`, роль read-only получает снимок; `--out /tmp/...` → отказ по правилу владельца. Пройдено.

Правки: `bin/tail-guard`, `bin/codex-role` (tools, PR #681), `.config/opencode/ROLE-MODELS.md` и `opencode.jsonc` (contour-config, 86d27ee).

Закрепление модели закрыто: штатный путь `opencode api` авторизован, `opencode api get /api/session/<id>` вернул `model.id=deepseek-v4.1-flash-1017`; сырой `curl` без токена даёт 401 и дефектом не является. Атом dcfg-g64c6 закрыт 06.12.

PASSPORT: PASS