# Карта состояния трекера bd (аналитик, 29.11.2026, read-only)

## Источники истины
| Источник | Путь | Содержимое | Дата изм. |
|---|---|---|---|
| Ведущая БД dolt | `/root/workspaces/projects/.beads/dolt/dcfg/` | таблицы `issues`, `comments`, `dependencies`, `events` | 2026-11-29 17:34 |
| Экспорт-снапшот | `.beads/issues.jsonl` (4 226 153 б) | 1446 JSON-записей | 2026-11-29 17:34 |
| Маркер свежести | `.beads/export-state.json` | `last_dolt_commit`, `issues`, `last_dirty_ids` | 17:34 |
| Конфигурация | `config.yaml`, `PRIME.md`, `dolt-server-config.yaml` | настройки, эталон голосом владельца | 11-20 / 10-19 |
| Резервные копии | `.beads/backup/*.darc` | снапшоты dolt, `manifest`, `backup_state.json` | последний 17:34 |
| Кэш | `interactions.jsonl` (1 025 268 б) | история вызовов bd | 2026-09-25 (устарел) |
| Реликт | `beads.db` 0 б, `metadata.json`, `migration-2026-10-03-*` | мусор | 10-03 |

## Авторитетность по фактам
- статус → таблица `issues` в dolt: 522 open / 67 in_progress / 22 blocked / 205 deferred / 630 closed = 1446
- даты и причина → `created_at`, `updated_at`, `closed_reason` в dolt
- комментарии → `comments` (655 строк)
- связи → `dependencies`, `blocked_issues`, поля `dependency_count`/`dependent_count`
- метаданные → колонка `metadata` (JSON) в `issues`

## Расхождение источников (проверено)
- `wc -l issues.jsonl` → `1446`
- `bd list --status open,in_progress,blocked,deferred --limit 0 --json | jq length` → `816`
- 522+67+22+205 = 816; 816+630 = 1446 → расхождения нет, фильтр просто отсекает closed.

## Кэш и ведущий источник
- Ведущий — dolt (`dcfg`); `issues.jsonl` вторичен и синхронизируется по `export-state.json`.
- `beads.db` (0 б) — реликт; `interactions.jsonl` не обновлялся с 09-25.
- `export-state.json.last_dolt_commit = td62…`, HEAD dolt = `32am4s1jmdo7civ12ripl4tudb0j6vno`, `last_dirty_ids: ["dcfg-v9frt"]`; `dcfg-v9frt` в jsonl присутствует → экспорт соответствует HEAD.

## Риски
- Закрытие по `issues.jsonl` при сдвиге dolt теряет актуальный статус.
- Причина и комментарии первичны в dolt (`comments`, `closed_reason`). В `issues.jsonl` они частично присутствуют: 625 записей с непустым `close_reason` и 238 с непустым массивом `comments` (проверка ревьюера, 29.11). Считать jsonl полным источником причины нельзя.
- Свежесть снимка НЕ доказана: `last_dolt_commit` в `export-state.json` не равен HEAD dolt; совпадение числа строк этого не подтверждает.
- Порядок перед закрытием: `dolt status` → сверка `count(*)` с `wc -l` → статус каждого кандидата из `bd show <id>` → `bd backup`.

## Итог аудита
Ровно 197 не-закрытых атомов с `created_at < 2026-10-01`: 167 open + 20 blocked + 10 deferred.