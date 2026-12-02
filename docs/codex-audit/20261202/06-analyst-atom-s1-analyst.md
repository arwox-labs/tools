## 1. Классификация 25 скриптов

**24 LIVE, 1 DUPLICATE, 0 STUB, 0 ZOMBIE.** Все 25 путей из исходного списка совпали со строками замера от 02.12.2026. В первых 25 строках каждого скрипта проверена отметка `closed (owner …)`. Такой отметки нет ни у одного. В реестре отдельные записи есть у трёх скриптов — `gdrive`, `jsonc-check` и `npm-dest-lint`. [Список 25](/tmp/opencode/failing25.txt) · [EVIDENCE.md](/root/workspaces/projects/.agent-work/scripts-audit-20261202/EVIDENCE.md) · [TOOLS-REGISTRY.md](/root/workspaces/tools/TOOLS-REGISTRY.md)

| Скрипт | Класс | Доказательство класса | Что делать |
|---|---|---|---|
| `alibaba-cost-check` | LIVE | 2 вызова из `bin/`, 33 упоминания | Вывести справку в stdout |
| `atom-run` | LIVE | 18 упоминаний, исполняет команду атома и проверяет diff | Добавить справку до валидации |
| `codex-atom` | LIVE | 69 упоминаний, поддерживает выбор модели и блокировку записи | Печатать первую строку usage |
| `codex-opencode` | DUPLICATE-дубль | 19 упоминаний, дублирует `codex-atom` в основной операции — передаёт файл атома в `codex exec` для проекта | Сохранить вход, добавить справку |
| `cost-check-reminder` | LIVE | 11 упоминаний | Обработать справку до `date` |
| `fail2ban-guard` | LIVE | 2 ссылки из systemd, 27 упоминаний | Обработать справку до `mkdir` |
| `fail2ban-hardening-install` | LIVE | 21 упоминание, есть установка и откат конфигурации | Добавить справку до проверок |
| `gdrive` | LIVE | 1 ссылка из PM2, 205 упоминаний | Перечислить шесть подкоманд |
| `jsonc-check` | LIVE | 22 упоминания, зарегистрирован как валидатор JSONC | Обработать справку до файлов |
| `kint-cert-retry` | LIVE | 15 упоминаний, в шапке «Запускается по расписанию» | Обработать справку до API |
| `le-connectivity-probe` | LIVE | 10 упоминаний, в шапке «один замер: доходят ли пакеты Let's Encrypt до :80» | Обработать справку до захвата |
| `npm-api` | LIVE | 1 вызов из `bin/`, 21 упоминание | Перечислить все восемь подкоманд |
| `npm-cert-restore` | LIVE | 11 упоминаний, восстанавливает материал существующего сертификата NPM | Обработать справку до `int()` |
| `npm-dest-lint` | LIVE | 53 упоминания, зарегистрирован как проверка адресов назначения NPM | Вывести справку до SQLite |
| `npm-dns01-reissue` | LIVE | 17 упоминаний, перевыпускает сертификат с перепривязкой использующих его хостов | Обработать справку до API |
| `npm-issue-cert` | LIVE | 22 упоминания, выпускает новый сертификат для заданных доменов | Обработать справку до валидации |
| `npm-panel-cert-retry` | LIVE | 9 упоминаний, шапка ставит задачу «включить хост 45, когда сертификат получен» | Обработать справку до `mkdir` |
| `observe` | LIVE | 4 ссылки из systemd, 460 упоминаний | Перечислить семь подкоманд |
| `pm2-inspect` | LIVE | 21 упоминание, три режима просмотра процессов PM2 | Обработать справку до `jq` |
| `s3-traffic-counter` | LIVE | 1 ссылка из PM2, 17 упоминаний | Указать оба режима счётчика |
| `safe-revert` | LIVE | 1 вызов из `bin/`, 34 упоминания | Обработать справку до Git |
| `session-janitor` | LIVE | 23 упоминания, в шапке `owner 2026-11-21` и задача очистки зависших сессий | Обработать справку до очистки |
| `session-reader` | LIVE | 16 упоминаний, шапка описывает чтение метаданных сессий OpenCode | Вывести справку до SQLite |
| `utf8-guard` | LIVE | 1 вызов из `bin/`, 51 упоминание | Исправить `Usage:` на `usage:` |
| `yc-sku-verify` | LIVE | 20 упоминаний, шапка `owner 2026-11-22` описывает ежедневную проверку расходов | Обработать справку до биллинга |

У пары `codex-opencode` / `codex-atom` дублируется запуск атома, но различаются рабочий каталог, написание флага чтения, строка `RUNNER` и обработка кода возврата. Поэтому в ТЗ оба входа сохраняются. У `npm-issue-cert` и `npm-dns01-reissue` разные результаты операции: первый принимает список доменов и опциональный хост, второй находит прежний сертификат и переносит все его привязки. [codex-opencode](/root/workspaces/tools/bin/codex-opencode:39) · [codex-atom](/root/workspaces/tools/bin/codex-atom:80) · [npm-issue-cert](/root/workspaces/tools/bin/npm-issue-cert) · [npm-dns01-reissue](/root/workspaces/tools/bin/npm-dns01-reissue)

## 2. Точные строки `--help` для 24 LIVE

Каждая строка ниже — полный ожидаемый stdout соответствующего скрипта с завершающим переводом строки.

```text
usage: alibaba-cost-check [--self-test] [--json]
usage: atom-run <atom-file> --project <dir>
usage: codex-atom <atom-file> [--project DIR] [--model M] [--read-only] [--dry-run]
usage: cost-check-reminder [--date YYYY-MM-DD] [--dry-run] [--force]
usage: fail2ban-guard [--test]
usage: fail2ban-hardening-install [--rollback <backup-dir>]
usage: gdrive {list [N] | search <query> [N] | meta <fileId> | download <fileId> [dir] | trash <fileId> | call <tool> '<json>'}
usage: jsonc-check <file.jsonc> [...]
usage: kint-cert-retry
usage: le-connectivity-probe
usage: npm-api {keys | token-probe | certs | issue-le <domain> | attach-cert <host_id> <cert_id> | ssl-force <host_id> <0|1> | hsts-off <host_id> | detach-cert <host_id>}
usage: npm-cert-restore [<certificate-id>]
usage: npm-dest-lint [--quiet]
usage: npm-dns01-reissue <certificate-id|domain> [--dry-run]
usage: npm-issue-cert <domain>[,<domain2>...] [--host <proxy-host-id>] [--dry-run]
usage: npm-panel-cert-retry
usage: observe {ps | health <container> | logs <container> [--tail N] | pm2 | journal <unit> [-n N] | ports | http <local-http-url>}
usage: pm2-inspect {ls | json | describe <name>}
usage: s3-traffic-counter [sample|report]
usage: safe-revert <repo-path> <merge-sha>
usage: session-janitor [--dry-run]
usage: session-reader {sessions [N] | session <id>}
usage: utf8-guard [--staged] [--fix] [--] [<file>...]
usage: yc-sku-verify
```

## 3. ZOMBIE и решение об удалении

**Список пуст. К удалению через `safe-delete` — 0 файлов.** Единственный скрипт ниже порога в 10 упоминаний — `npm-panel-cert-retry`: 9 упоминаний и по 0 в колонках PM2, systemd и `bin/`. Его шапка описывает конкретную операцию для хоста 45, а код проверяет наличие сертификата при повторном запуске. Ни один из входных источников не подтверждает вывод этой инфраструктуры из эксплуатации. Решение — оставить скрипт и добавить ранний `--help`. [EVIDENCE.md](/root/workspaces/projects/.agent-work/scripts-audit-20261202/EVIDENCE.md) · [npm-panel-cert-retry](/root/workspaces/tools/bin/npm-panel-cert-retry:2)

## 4. ТЗ на исполнение и приёмку

В каждом файле обработать одиночный `--help` до первого рабочего действия, включая создание каталога, чтение учётных данных, обращение к API и запуск дочерней команды. Сохранить поведение рабочих вызовов и коды ошибок неверного ввода. Для `codex-opencode` точный stdout — `usage: codex-opencode <atom-file> --project <dir> [--readonly]`.

**Приёмка каждого батча.** Для каждого изменённого файла выполнить `bin/<имя> --help`: `rc=0`, stdout в точности равен указанной строке с префиксом `usage:` и переводом строки. Затем из корня `tools` выполнить `python3 tests/test_agent_tools.py`. Число `failures` должно уменьшиться на размер батча, из списка проваленных подтестов должны исчезнуть именно его файлы, остальные тесты — без новых падений и ошибок. Сам `ToolHelpContractTest` проверяет `rc=0`, вхождение строчного `usage:` в stdout, пустой журнал внешних команд и тайм-аут 10 секунд. Точное однострочное совпадение проверяется отдельно. [ToolHelpContractTest](/root/workspaces/tools/tests/test_agent_tools.py:113)

Полный тест запускает `--help` и у ещё не исправленных скриптов. Поэтому базовый и промежуточные прогоны выполнять в изолированной копии с Git-индексом, без доступа к рабочим сервисам, секретам и каталогам состояния. Иначе, например, `le-connectivity-probe` успевает открыть файл захвата и запустить `tcpdump`, а `session-janitor` — создать каталог журнала до первого вызова заглушки. [le-connectivity-probe](/root/workspaces/tools/bin/le-connectivity-probe:12) · [session-janitor](/root/workspaces/tools/bin/session-janitor:15)

| Порядок | Файлы в `bin/` | Приёмка по `failures` при базе 25 |
|---|---|---|
| 1 | `le-connectivity-probe`, `kint-cert-retry`, `npm-panel-cert-retry` | 25 → 22 |
| 2 | `session-janitor`, `yc-sku-verify`, `fail2ban-guard` | 22 → 19 |
| 3 | `npm-api`, `npm-dns01-reissue`, `npm-issue-cert` | 19 → 16 |
| 4 | `npm-cert-restore`, `fail2ban-hardening-install`, `safe-revert` | 16 → 13 |
| 5 | `atom-run`, `codex-atom`, `codex-opencode` | 13 → 10 |
| 6 | `gdrive`, `jsonc-check`, `npm-dest-lint` | 10 → 7 |
| 7 | `observe`, `pm2-inspect`, `s3-traffic-counter` | 7 → 4 |
| 8 | `alibaba-cost-check`, `cost-check-reminder`, `session-reader` | 4 → 1 |
| 9 | `utf8-guard` | 1 → 0, итог `OK` |

Числа в последней колонке — критерии будущей приёмки по предоставленному списку от 02.12.2026. Аудит выполнен чтением исходников. Скрипты и тесты не запускались, файлы не изменялись.
