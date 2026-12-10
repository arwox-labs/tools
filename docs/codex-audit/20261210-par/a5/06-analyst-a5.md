# Хранение истории Codex

**Правило хранения:** сохранять активные и закреплённые треды бессрочно. Архивный незакреплённый тред включать в список на пересмотр через 90 суток после наиболее поздней из 3 дат — архивации, обновления и последней активности. Это предлагаемый срок. На 2026-12-10 проверочная команда ниже вернула **0 кандидатов**.

### Что хранится в базе

`/root/.codex/thread_history_1.sqlite` занимает 391053312 байт. В ней есть содержимое переписки и действий агента. Таблица `thread_turns` хранит статусы и границы ходов, `thread_items` — тип, порядок и JSON каждого элемента, `thread_history_projection_state` — позицию обработки rollout-файла, `thread_realtime_items` — элементы realtime-сессий. Источники — `stat -c '%s' /root/.codex/thread_history_1.sqlite` → `391053312` и `SELECT sql FROM sqlite_schema` в этой базе.

На момент чтения база содержала 6057 ходов и 100884 элемента, в том числе 5922 сообщения пользователя, 13438 сообщений агента и 37499 записей о выполнении команд. Источники — `SELECT count(*) FROM thread_turns` → `6057`, `SELECT count(*) FROM thread_items` → `100884` и `SELECT item_type,count(*) FROM thread_items GROUP BY item_type` → `userMessage|5922`, `agentMessage|13438`, `commandExecution|37499`.

### Последствия очистки

- При удалении строк треда из `thread_items` запросы к этой таблице перестанут возвращать его сообщения и действия. Запись треда в списке при этом может сохраниться отдельно. Источник — `PRAGMA table_info(thread_items)` в `thread_history_1.sqlite` → `thread_id`, `turn_id`, `item_json`, а `PRAGMA table_info(threads)` в `state_5.sqlite` → `id`, `title`, `rollout_path`, `archived`.
- Удаление позиции обработки тоже затрагивает данные. Триггер `thread_realtime_items_projection_cleanup` при удалении строки из `thread_history_projection_state` удаляет realtime-элементы того же треда. Источник — `SELECT sql FROM sqlite_schema WHERE name='thread_realtime_items_projection_cleanup'`.
- Автоматическое восстановление истории и работа `resume` после очистки **не подтверждены**. Из 3060 путей, полученных запросом `SELECT rollout_path FROM threads`, проверка `Path(p).is_file()` подтвердила наличие файла для 2451. Для остальных 609 наличие файла по зарегистрированному пути не подтверждено. Даже для существующих файлов полнота восстановления не проверялась.

### Как применять правило

Команда только перечисляет кандидатов. При неизвестной дате архивации или обновления тред остаётся на хранении. Результат проверки — код выхода `0`, вывод пуст.

```bash
sqlite3 -readonly /root/.codex/state_5.sqlite <<'SQL'
SELECT id FROM threads
WHERE archived = 1 AND is_pinned = 0
  AND max(archived_at, updated_at, coalesce(recency_at, updated_at))
      < unixepoch('now', '-90 days');
SQL
```

Для каждого будущего кандидата сохранять историю и rollout до проверки, что из резервной копии можно открыть тред и прочитать его сообщения. Базы целей, очереди, памяти и журналов исключить из этого правила. У них отдельное назначение, видимое в выводе `SELECT name FROM sqlite_schema WHERE type='table'` по соответствующим базам — `goals_1.sqlite` → `thread_goals`, `queue_1.sqlite` → `queued_items`, `memories_1.sqlite` и `memories_v2_1.sqlite` → `stage1_outputs`, `logs_2.sqlite` → `logs`.

**Вердикт:** гипотеза о хранении содержимого тредов подтверждена. Для гипотезы о безопасном автоматическом восстановлении после очистки данных недостаточно.

PASS: содержимое и последствия установлены по локальным данным, команда отбора проверена в режиме чтения, ничего не удалено.
