# Аудит 23–24 · 2026-12-12

Контракт аудита **FAIL (1)**. Реестр отказов сверён. Локальный запрет push подтверждён для обеих копий исходя из конфигурации и кода хука. Ответы GitHub о защите веток и PID 7 прямых запусков отсутствуют в доступных результатах.

## R1 · Отказы safe-delete

Единица учёта — физическая строка из `grep -n 'refuse' /root/workspaces/tools/bin/safe-delete`. Строки 28 и 474 входят в вывод grep как объявление функции и вывод диагностики `refused:`. Остальные 101 строки содержат вызов. Для совпадений с несколькими причинами назначена 1 категория по контексту. Специальные проверки клиентских путей и хранилища учтены в своих категориях.

| Категория | Строк | Причины | Номера строк | Вердикт |
|---|---:|---|---|---|
| path | 30 | Отсутствие пути, границы корней, защищённые имена и типы файлов, проверки ссылок | 95, 114, 120, 126, 147, 148, 150, 153, 286, 453, 483, 526, 539, 554, 555, 567, 585, 595, 608, 643, 644, 651, 653, 657, 664, 668, 725, 727, 729, 798 | PASS |
| segment | 4 | Защищённые сегменты Git, служебных каталогов и каталогов конфигурации | 116, 131, 145, 155 | PASS |
| client | 7 | Защита клиентских путей, проверка закреплённого пути и параметры клиентского Git-исключения | 137, 157, 501, 503, 504, 523, 524 | PASS |
| tracked | 12 | Изменение отслеживаемых данных, кэш под Git, статус worktree, история и наличие ветки на origin | 336, 544, 596, 611, 612, 613, 615, 616, 808, 817, 822, 858 | PASS |
| store | 21 | Защита хранилища, журнал, восстановление, проверка копии и архив перед отказом от ветки | 146, 679, 680, 693, 694, 700, 705, 707, 711, 716, 719, 730, 731, 736, 741, 745, 749, 750, 758, 847, 874 | PASS |
| other | 29 | Аргументы и режимы, зависимости, живые процессы, правила веток и PR. Строки 28 и 474 — служебные совпадения | 28, 413, 443, 444, 452, 467, 474, 482, 488, 497, 509, 537, 543, 551, 598, 642, 678, 723, 771, 773, 774, 775, 776, 783, 792, 795, 800, 812, 891 | PASS |

Сверка с выводом grep дала 103 строки без пропусков, повторов и лишних номеров. SHA-256 исходника из `sha256sum bin/safe-delete` — `24f1e4760e7623cc44d420c14652f13a00eecb4265048837e922de5e5274e28b`.

## R2 · Прямой push в main

| Репозиторий | Ответ `gh api repos/<repo>/branches/main/protection` | `git -C <копия> config --show-origin --get core.hooksPath` | Вердикт |
|---|---|---|---|
| arwox-labs/tools | Код 1, `error connecting to api.github.com`, ответ о защите отсутствует | Код 0, `file:.git/config` → `/root/workspaces/tools/git-hooks` | PASS для локального правила. FAIL для проверки GitHub |
| arwox-labs/projects | Код 1, `error connecting to api.github.com`, ответ о защите отсутствует | Код 0, `file:/root/workspaces/git-dirs/agent-contour.git/config` → `/root/workspaces/tools/git-hooks` | PASS для локального правила. FAIL для проверки GitHub |

`test -x git-hooks/pre-push` вернул 0. Для обычного push в удалённый `refs/heads/main` хук завершает работу с кодом 1. В [git-hooks/pre-push](../../../git-hooks/pre-push#L85) записано `pre-push: direct push to $b refused; push a topic branch and open a PR`. Это наблюдение конфигурации и исходника. Пробный push не выполнялся. Проверка 2 точных URL через web также вернула `URL … is not accessible via this tool`. Правила на сервере и возможность прямой записи другим клиентом остаются неизвестными.

## R3 · Запуски 12.12

### 7 прямых запусков из W8

Во всех заголовках указаны Codex `0.177.3`, `gpt-6.2-sol`, `medium`, `workspace-write`. В нативных JSONL для всех 7 сессий `source=exec`. Строка 4 содержит блок инструкций разработчика с каталогом навыков, строка 8 — `# AGENTS.md instructions for /root/workspaces/tools`, строка 16 — карточку атома. Приведённые команды чтения LFG в каждом логе опровергают подавление этого навыка. `source=exec` также встречается у запуска через роль. Выделение прямой группы опирается на совпадение 7 журналов с JSONL и видимые блоки инструкций. Точный родительский argv отсутствует.

| Лог | Атом | Session ID из строки 11 | PID | Строка чтения LFG в логе | Вердикт |
|---|---|---|---|---:|---|
| a1.out | attempts-reserve | 01a26b31-54da-7050-b158-f77e98429176 | Не установлен | 67 | PASS для сессии и навыка, FAIL для PID |
| a2.out | role-bounded-exits | 01a26b31-55e2-7fe1-900f-9d3cfd0c2e14 | Не установлен | 73 | PASS для сессии и навыка, FAIL для PID |
| a3.out | swarm-deadline | 01a26b31-550d-7dc3-a660-95f791135ee0 | Не установлен | 70 | PASS для сессии и навыка, FAIL для PID |
| a4.out | atom-rc-preserve | 01a26b31-5594-7a42-a64f-e7c6d4689b2f | Не установлен | 67 | PASS для сессии и навыка, FAIL для PID |
| a5.out | wrappers-timeout | 01a26b31-54ed-7362-b2d0-c3268bbbc064 | Не установлен | 69 | PASS для сессии и навыка, FAIL для PID |
| a6.out | janitor-exits | 01a26b31-5578-71b3-accb-97c6ae51a5cc | Не установлен | 73 | PASS для сессии и навыка, FAIL для PID |
| a7.out | disk-rotate-timeout | 01a26b31-557e-76b0-8baf-58d30ebb9f19 | Не установлен | 67 | PASS для сессии и навыка, FAIL для PID |

`a2.out:73` содержит команду `sed -n '1,205p' /root/.codex/plugins/cache/compound-engineering-plugin/compound-engineering/3.40.0/skills/lfg/SKILL.md`. Команды в указанных строках остальных логов читают тот же файл. Поиск `rg -n -i 'pid[ =:]+[0-9]|(^| )codex[[:space:]]+exec.*a[1-7]\.out|^RUNNER role=' …/a*.out` не дал строк с PID этих запусков. В полях `session_meta` соответствующих JSONL поля PID нет.

### Запуски через codex-role

Команда `find docs/codex-audit -maxdepth 2 -path '*/20261212*/*' -name '*.transcript.jsonl' | wc -l` дала 16. Все 16 записей датированы 12.12 по `session_meta.timestamp` (UTC). В каждой записи строка 12 содержит карточку роли, инструкции из секции роли, блок `Книговодство ведёт лид` и точную строку **«Навыки и плагины не подключай: работай только по тексту этого задания.»**. Строка 4 содержит каталог навыков, включая `## Skills` и `### Available skills` в журнале tester. Строка 8 содержит блок `AGENTS.md`. Таким образом, **PASS** для запрета на уровне промпта и **FAIL** для утверждения, что Codex убрал каталог навыков. Техническое отключение каждого плагина не подтверждено. Код [bin/codex-role](../../../bin/codex-role#L159) формирует этот текст, строка 307 передаёт `--ignore-user-config`. Этот флаг сам по себе не доказывает подавление навыков.

| Профиль | Модель из `turn_context.model` | Применённый блок | Использование навыков |
|---|---|---|---|
| analyst | gpt-6.2-astra | `analyst`, преамбула `SANDBOX: read-only.` присутствует | PASS для запрета в промпте, FAIL для удаления каталога |
| builder | gpt-6.2-sol | `builder`, преамбула read-only отсутствует | PASS для запрета в промпте, FAIL для удаления каталога |
| verifier | gpt-6.2-sol | `verifier`, преамбула read-only отсутствует в наблюдаемом запуске | PASS для запрета в промпте, FAIL для удаления каталога |
| tester | gpt-6.2-sol | `tester`, преамбула read-only отсутствует | PASS для запрета в промпте, FAIL для удаления каталога |

Имена ниже относятся к файлам `docs/codex-audit/<каталог>/<имя>.transcript.jsonl`. Строки 1 и 12 и запись `turn_context` дают наблюдаемую привязку к роли. Этот реестр охватывает найденные архивы. Исчерпывающий список запусков без сохранённых JSONL подтвердить нельзя.

| Каталог | Имя JSONL без суффикса | Session ID | Роль |
|---|---|---|---|
| 20261212 | 06-analyst-disk-audit-candidates | 01a269fc-f9a5-74b2-8fca-775717b3c2ab | analyst |
| 20261212-w3 | 07-builder-archive-tmp-opencode-v4 | 01a26a2f-cdc1-7b21-ad23-9020fe1cfdf0 | builder |
| 20261212-w3 | 07-builder-archive-trash-and-tmp-v2 | 01a26a24-57ae-7b02-82ba-c53e0c198151 | builder |
| 20261212-w3 | 07-builder-archive-trash-and-tmp | 01a26a23-3b65-7022-b0b7-7eeda6d6897d | builder |
| 20261212-w3 | 07-builder-remove-eurosteklo-worktrees | 01a26a50-35a0-7f02-9319-4e4ac6e4396f | builder |
| 20261212-w3 | 07-builder-remove-safe-worktrees | 01a26a48-029e-7190-a1f7-9f9e7c3948e5 | builder |
| 20261212-w3 | 07-builder-safe-delete-trash-v4 | 01a26a44-33ad-7401-b9d6-6ec62454f2f3 | builder |
| 20261212-w3 | 07-builder-safe-delete-trash-v5 | 01a26a45-5595-7a23-85ff-6ee9b59a3ad2 | builder |
| 20261212-w3 | 07-builder-safe-delete-trash-v6 | 01a26a46-ef3d-7f72-8c90-e6fca0a0a463 | builder |
| 20261212-w3 | 07-builder-safe-delete-trees | 01a26a3f-65d5-75e0-a852-0cfc7abbf4ed | builder |
| 20261212-w6 | 07-builder-db-copy-s3-receipt | 01a26a69-7521-7703-9f75-26c935b0aebd | builder |
| 20261212-w6 | 07-builder-upload-db-archive-v2 | 01a26a6e-fc8a-7852-80da-65f981c8039a | builder |
| 20261212-w6 | 07-builder-upload-db-archive | 01a26a6d-3970-7e62-86c8-3a4f4768cc3a | builder |
| 20261212-w7 | 07-builder-move-ideation-into-audit | 01a26ae3-595d-7291-a109-e4342ba235c3 | builder |
| 20261212-w7 | 09-verifier-verify-architect-artifacts | 01a26ae5-cf25-73c1-8eca-5ca82343c0fc | verifier |
| 20261212-w8 | 08-tester-launch-contract-test | 01a26b23-8a29-70f0-89ed-fe72fe3ceb02 | tester |

| Критерий R4 | Вердикт |
|---|---|
| Каждая строка grep учтена ровно 1 раз | PASS |
| Оба репозитория дали наблюдаемый ответ о защите main | FAIL |
| Запрет навыков или их доступность подкреплены цитатами и разделены по профилям | PASS |
| Установлены 7 PID и подтверждена полнота списка запусков через codex-role | FAIL |
