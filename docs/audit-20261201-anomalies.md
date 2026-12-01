# Аудит инструментов и мультиагентной связки, 01.12.2026
Измерялись 10 последних сессий и окно 7 дней (182 сессии); источник — sqlite3 в режиме только чтения по `/root/.local/share/opencode/opencode.db`.

## Аномалии

| Класс | Случаев | Сессий | Вердикт | Доказательство одной строкой |
|---|---:|---:|---|---|
| Неисполненный запрет кода | php -r 560; python3 -c 157; bash -c 57; node -e 49 | — | Аномалия | Все четыре формы запрещены в §3, но завершились успешно за 7 дней. [Дайджест, строки 19–25](/tmp/opencode/atoms/digest-10-sessions.md:19) |
| Отказ без причины | 388 | 60 | Аномалия | Во всех случаях текст ровно `Permission denied: shell`, идентификатор правила не указан. [Дайджест, строки 14–16](/tmp/opencode/atoms/digest-10-sessions.md:14) |
| Конфликт обязательной snapshot-ветки | 7 повторов одного checkout в одной сессии; 86 попыток | 17 | Аномалия | Повторялся checkout snapshot-ветки, запрещённой шаблоном политики; точное сработавшее правило неизвестно. [Разбор, строки 32–34 и 53](/root/workspaces/tools/docs/codex-audit/20261201/06-analyst-a2-anomaly-classes.md:32) |
| Сканер составных команд | unterminated-quote 6; compound-command 1 | 6; 2 | Аномалия | Сканер отказал с этими двумя причинами в соответствующем числе сессий. [Дайджест, строки 19–25](/tmp/opencode/atoms/digest-10-sessions.md:19) |

## Не аномалии

- Переключение моделей: 186 событий в 21 сессии — ожидаемая лестница провайдеров; решение владельца от 27.11. [Разбор, раздел «By design, not an anomaly»](/root/workspaces/tools/docs/codex-audit/20261201/06-analyst-a2-anomaly-classes.md:47)
- Запреты на секреты и force-push — ожидаемые защитные контроли. [Разбор, раздел «By design, not an anomaly»](/root/workspaces/tools/docs/codex-audit/20261201/06-analyst-a2-anomaly-classes.md:47)
- Лимит бюджета субагента: превышение было в 2 сессиях, это подозрение по критерию владельца; enforcement заявленного лимита — ожидаемый контроль. [Дайджест, строки 20–25](/tmp/opencode/atoms/digest-10-sessions.md:20) [Разбор, раздел «By design, not an anomaly»](/root/workspaces/tools/docs/codex-audit/20261201/06-analyst-a2-anomaly-classes.md:47)

## Что НЕ подтвердилось

Во всех 19 файлах атомов было 0 байт кириллицы; ответы владельцу по-русски составили 42 из 45 текстовых блоков. [Дайджест, строки 32–34](/tmp/opencode/atoms/digest-10-sessions.md:32)

`git switch` вместо `git checkout` проходит там, где составная команда с `git checkout` отказана — это не подтверждается указанными источниками: `failures-7d.txt` содержит отказ для команды с `git switch` (`grep -c 'git switch' /tmp/opencode/evidence/failures-7d.txt` → 3), а успешные вызовы в нём не представлены. [Разбор, строка 53](/root/workspaces/tools/docs/codex-audit/20261201/06-analyst-a2-anomaly-classes.md:53); [свидетельство `git switch`, failures-7d.txt](/tmp/opencode/evidence/failures-7d.txt)

## /brainstorm

Вердикт критика: обязательный цикл из четырёх стадий не оправдан; критика вызывать для проверки конкретной гипотезы и принимать вывод по опровергаемому наблюдению. [Критик, раздел «Brainstorm verdict» и заключительная строка](/root/workspaces/tools/docs/codex-audit/20261201/03-critic-c1-brainstorm-critic.md:1)

`codex-role designer` и `codex-role reviewer` без файла атома возвращают rc=2; это следует из проверки файла в `codex-role`, строки 57–59. [Критик, строки 12–13](/root/workspaces/tools/docs/codex-audit/20261201/03-critic-c1-brainstorm-critic.md:12)

## Решения владельца

- Показывать в отказе идентификатор сработавшего правила.
- Согласовать шаблон обязательной snapshot-ветки с политикой веток.
- Включить в сканер четыре запрещённые формы кода.
- Роли не расширять: 12 достаточно, по вердикту критика. [Критик, раздел «Role model» и заключительная строка](/root/workspaces/tools/docs/codex-audit/20261201/03-critic-c1-brainstorm-critic.md:18)

## Как воспроизвести

```sh
sqlite3 -readonly /root/.local/share/opencode/opencode.db "SELECT COUNT(*) FROM session_part WHERE type='tool' AND json_extract(data,'$.state.status')='error' AND json_extract(data,'$.state.error.message')='Permission denied: shell' AND session_id IN (SELECT id FROM session_v2 WHERE time_created >= (strftime('%s','now','-7 days')*1000));"
```
Ожидаемо: 388.

```sh
sqlite3 -readonly /root/.local/share/opencode/opencode.db "SELECT COUNT(*) FROM session_part WHERE type='tool' AND json_extract(data,'$.state.status')='error' AND json_extract(data,'$.state.error.message') LIKE '%Portable shell scanner cannot analyze command: unterminated-quote%' AND session_id IN (SELECT id FROM session_v2 WHERE time_created >= (strftime('%s','now','-7 days')*1000));"
```
Ожидаемо: 6.

```sh
sqlite3 -readonly /root/.local/share/opencode/opencode.db "SELECT COUNT(*) FROM session_part WHERE type='tool' AND json_extract(data,'$.state.status')='error' AND json_extract(data,'$.state.error.message') LIKE '%Portable shell scanner cannot analyze command: compound-command%' AND session_id IN (SELECT id FROM session_v2 WHERE time_created >= (strftime('%s','now','-7 days')*1000));"
```
Ожидаемо: 1.

```sh
sqlite3 -readonly /root/.local/share/opencode/opencode.db "SELECT COUNT(*) FROM session_message WHERE type='model-switched' AND session_id IN (SELECT id FROM session_v2 WHERE time_created >= (strftime('%s','now','-7 days')*1000));"
```
Ожидаемо: 170.
