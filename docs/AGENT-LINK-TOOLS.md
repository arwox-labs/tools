# Загрузка и скачивание файлов
Это единственный путь загрузки и скачивания для всех агентов: opencode, Codex, DeepSeek, субагенты, worker/tester.

## Загрузка
`share <файл>` → одна строка `https://b244.ru/<slug>` на stdout, rc 0.

Коды возврата:
- 2 — нет файла.
- 3 — сервис коротких ссылок недоступен; на stderr печатается `fallback: https://io.b244.ru/files/<object>`, эта ссылка рабочая.
- 4 — хранилище недоступно.
- 5 — отказ: секрет.

## Скачивание
`agent-download --output-dir <каталог> '<url|fileId>'` → пути файлов, по одному в строке.

Принимаются `https://b244.ru/<slug>`, `https://io.b244.ru/files/<object>`, `b244://<object>`, `https://drive.google.com/...`, `docs.google.com`, `sheets`, `slides` и голый fileId.

Коды возврата: 1 — ошибка загрузки; 2 — неподдерживаемый вход или `io.b244.ru` без `/files/`.

| Форма | Что делает агент |
|---|---|
| `https://b244.ru/<slug>` | Запускает `agent-download`; короткая ссылка раскрывается в объект хранилища. |
| `https://io.b244.ru/files/<object>` | Запускает `agent-download` для объекта. |
| `b244://<object>` | Запускает `agent-download` для объекта. |
| `https://drive.google.com/...`, `docs.google.com`, `sheets`, `slides` | Запускает `agent-download` для Google Drive/Docs. |
| Голый `fileId` | Запускает `agent-download` для ID Google Drive. |

## BLOCKED от curl
`BLOCKED` печатает перехватчик `/root/bin/curl`: он не запрещает скачивание, а требует обёртку. Скачивание выполняет `agent-download`.

Запрещено отвечать «не умею скачивать» или «ссылка недоступна» без запуска `agent-download`.

## Видео и большие файлы
Для видео и больших файлов используй `share`: загрузка потоковая. Таймаут задаётся в секундах переменной `SHARE_TIMEOUT`.

## Тесты и проверка
- `bin/share-test` — 5 проверок.
- `bin/link-tools-test`.
- `bin/share-test` — 5 проверок.

## Ограничение хранилища
И загрузка, и чтение из MinIO идут через контейнер `minio` (`docker exec`); S3-порт 9000 на хост не опубликован. Если `docker` недоступен, инструмент вернёт `share: docker unavailable` (rc 4): это не «нет прав», а отсутствие docker CLI.

## Запрещённые формы кода и замена

Отказ `Permission denied: shell` на команду, которая начинается с одной из форм ниже — это запрет
кода мимо канала, а не отсутствие прав. Замена всегда одна: файл в репозитории + `code-agent`,
или атом Codex через `codex-role`.

| Отказано | Чем заменить |
|---|---|
| `python3 -c '…'` / `python -c '…'` | `python3 <файл.py>` из репозитория |
| `bash -c '…'` | `bash <файл.sh>` из репозитория |
| `node -e '…'` | `node <файл.js>` из репозитория |
| `eval …` | не использовать |

Разрешено: `php -r` (рабочие вызовы Bitrix), `sqlite3`, `jq`, `awk`, `grep`.
Создание snapshot-ветки разрешено: `git checkout -b <agent>/wip-snapshot-<дата>`.
Переключение на чужую существующую ветку `opencode/*` по-прежнему запрещено.
