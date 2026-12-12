# Проверка 2 сессий Codex за 2026-11-28 и 2026-11-29

**Код по контракту — 0.** В списках 5 снимков S3, показанных в STEP2, точных совпадений по обоим файлам — 0. Восстановление и удаление не выполнялись.

| Дата сессии | Файл | Исходный путь | Локальный архив | Вердикт по 5 проверенным снимкам S3 |
|---|---|---|---|---|
| 2026-11-28 | `rollout-2026-11-28T19-11-42-01a222ed-3cd9-74a3-9ac3-b8ecb3663b3f.jsonl` | `ABSENT` | `ABSENT` | `ABSENT` — 0 точных совпадений в каждом из 5 снимков |
| 2026-11-29 | `rollout-2026-11-29T21-13-00-01a22882-a618-7411-8984-8c41895dde8b.jsonl` | `ABSENT` | `ABSENT` | `ABSENT` — 0 точных совпадений в каждом из 5 снимков |

## Вывод проверки 2026-12-12

`bash /tmp/opencode/check-sessions.sh` завершился с кодом `0`.

```text
STEP1 on_disk=0
STEP2 snapshots:
"short_id":"7c2f3135"
"short_id":"bd5bb847"
"short_id":"bbe61ea8"
"short_id":"2ae946b8"
"short_id":"6daf50b2"
STEP3 snapshot=7c2f3135 matches=0
STEP3 snapshot=bd5bb847 matches=0
STEP3 snapshot=bbe61ea8 matches=0
STEP3 snapshot=6daf50b2 matches=0
STEP4 done
```

STEP3 считает совпадения по 2 датам вместе и пропускает `2ae946b8`. Дополнительная проверка `restic --no-lock --no-cache ls` охватила все 5 идентификаторов из STEP2. Для каждого снимка код Restic и код фильтра равны `0`.

| Снимок | Строки за 2026-11-28 | Точное имя за 2026-11-28 | Строки за 2026-11-29 | Точное имя за 2026-11-29 |
|---|---:|---:|---:|---:|
| `7c2f3135` | 0 | 0 | 0 | 0 |
| `bd5bb847` | 0 | 0 | 0 | 0 |
| `bbe61ea8` | 0 | 0 | 0 | 0 |
| `2ae946b8` | 0 | 0 | 0 | 0 |
| `6daf50b2` | 0 | 0 | 0 | 0 |

## Исходные пути

`find /root/.codex/sessions -name '*2026-11-2[89]*' | head` не вывел строк. Вывод `ls /root/.codex/sessions/2026/ | head -3`:

```text
12
```

Точный `stat -- <путь>` для каждого файла вернул код 1:

```text
stat: cannot statx '/root/.codex/sessions/2026/11/28/rollout-2026-11-28T19-11-42-01a222ed-3cd9-74a3-9ac3-b8ecb3663b3f.jsonl': No such file or directory
stat: cannot statx '/root/.codex/sessions/2026/11/29/rollout-2026-11-29T21-13-00-01a22882-a618-7411-8984-8c41895dde8b.jsonl': No such file or directory
```

## Предыдущая попытка проверки S3

Команда `/root/workspaces/tools/bin/restic --no-lock --no-cache ls 7c2f3135` после штатной загрузки учётных данных не дошла до списка снимка. Точный вывод первой ошибки:

```text
credential_loader_exit=0
snapshot=7c2f3135
Stat(<config/>) returned error, retrying after 1.422937787s: Stat: Head "https://storage.yandexcloud.net/arwox-server-backup/config": dial tcp: lookup storage.yandexcloud.net on 1.1.1.1:53: dial udp 1.1.1.1:53: socket: operation not permitted
```

Команду прервали после повторения ошибки внутри Restic. Код процесса 130. Для `bd5bb847` тот же репозиторий повторно не открывали после явного запрета сокета.

| Снимок | Число строк `rollout-2026-11-2[89]` в списке Restic |
|---|---|
| `7c2f3135` | Не получено |
| `bd5bb847` | Не получено |

## Локальная копия архива

`sha256sum` и `tar --zstd -tf` для локального архива после проверки Gitleaks. Список отфильтрован по датам и отдельно по обоим целевым UUID. Точный вывод:

```text
bc5ea81f469431cf3431ecde0e30b80b63c93a2e71cba8c9570ad8f4b0082a7b  /root/workspaces/projects/.agent-work/disk-20261212/codex-sessions-before-20261201.tar.zst
local_2026_11_28=143 local_2026_11_29=155 exact_target_uuid_matches=0
tar_exit=0 filter_exit=0
```

SHA-256 совпадает с исторической квитанцией для объекта `codex-sessions-before-20261201.tar.zst` в снимке `7c2f3135`. Если объект доступен и соответствует этой квитанции, он также не содержит искомых файлов. Исторический отчёт по `bd5bb847` подтверждает архив БД. [Квитанция 7c2f3135](../20261212-w3/07-builder-s3-receipt-v3.md) · [Отчёт по bd5bb847](../20261212-w6/07-builder-upload-db-archive-v2.md)

## Возможность восстановления

Подтверждена потеря 2 файлов по исходным путям. Момент исчезновения и безвозвратная потеря не установлены. Поиск по обоим UUID в `/root/.codex/archived_sessions` и каталоге подготовки архива завершился с кодом 0 без совпадений, каталог `/root/.local/share/Trash/files` отсутствует. Поиск по обоим UUID в `/var/lib/disk-rotate/fixed.tsv` и `/var/log/disk-rotate-deletions.tsv` после проверки Gitleaks вернул код 1 для каждого журнала.

Локальный скрипт архивирования предусматривает снимки Restic с тегами `predelete,keep-archive,codex`. Для поиска копии нужны доступ к репозиторию из разрешённой среды и проверка обоих UUID в списках этих снимков. При совпадении можно прочитать найденный файл в отдельное разрешённое место. Наличие такой копии пока не доказано. [Код архивирования](../../../scripts/disk-rotate.sh#L760)
