# mcpfs pilot

Установлены бинарники mcpfs и скрипт `mcpfs-pilot` для управления монтированием.
Пилот открывает ресурсы и навыки MCP-серверов как файлы, а их инструменты — как команды.

## Источник

Репозиторий [openai/mcpfs](https://github.com/openai/mcpfs), лицензия Apache-2.0.
Коммит сборочного клона по выводу `git -C /tmp/opencode/mcpfs-build rev-parse HEAD`: `48b359f59fb58b7d679594d42dadaa205fd2e62c`.
Дата сборки по времени создания артефактов в `target/release` — 2026-12-11 (UTC+03:00).

Статус по README сборочного коммита: «mcpfs is a developer demo and is not production ready.»

## Установленные файлы

| Путь | Размер, байт | Назначение |
| --- | ---: | --- |
| `bin/mcpfs-fusefs` | 12404456 | Локальное монтирование через FUSE |
| `bin/mcpfs-virtiofs` | 12490208 | Сервер virtio-fs для виртуальной машины |
| `bin/mcpfs` | 1412640 | Вспомогательная команда mcpfs |
| `bin/mcpfs-pilot` | 4165 | Скрипт управления пилотом |

Бинарники собираются из исходников. Предусмотрено хранение сборочных артефактов вне Git. В текущем `HEAD` репозитория `tools` 3 бинарника уже записаны как обычные файлы Git.

## Сборка

Для сборки на Linux нужны Rust и Cargo, компилятор C, `pkg-config` и заголовки OpenSSL. В сборочном клоне использовался `rustc 1.100.1`. Для повторной установки начните с отсутствующего каталога `/tmp/opencode/mcpfs-build` и настроенного `rustup`.

```bash
git clone https://github.com/openai/mcpfs /tmp/opencode/mcpfs-build
cd /tmp/opencode/mcpfs-build
git checkout --detach 48b359f59fb58b7d679594d42dadaa205fd2e62c
rustup toolchain install 1.100.1
export RUSTUP_TOOLCHAIN=1.100.1
cargo build --workspace --locked --release
cp -f target/release/mcpfs-fusefs target/release/mcpfs-virtiofs target/release/mcpfs \
  /root/workspaces/tools/bin/
```

## Эксплуатация

Точка монтирования по умолчанию — `/root/workspaces/tools/state/mcpfs-pilot`. Запускайте `mount` только на хосте с доступом к `/dev/fuse` и установленным `fusermount3`. В песочнице Codex устройство `/dev/fuse` отсутствует.

| Команда | Действие |
| --- | --- |
| `/root/workspaces/tools/bin/mcpfs-pilot mount` | Монтирует каталог и выводит число инструментов и размер файлов каталога |
| `/root/workspaces/tools/bin/mcpfs-pilot umount` | Размонтирует каталог на хосте |
| `/root/workspaces/tools/bin/mcpfs-pilot status` | Показывает точку монтирования, число инструментов и состояние |

`mode: host` означает, что `findmnt` видит в этой точке файловую систему mcpfs. `mode: sandbox` означает, что `findmnt` не видит отдельного монтирования, а скрипту доступно уже смонтированное дерево с `tools/` и `search`.

В пилоте подключены 3 сервера: Context7, OpenAI Docs и Tavily. В смонтированном дереве обнаружено 12 инструментов. Общий размер файлов каталога составил 65127 байт при подсчёте каждого inode 1 раз.

## Откат

На хосте выполните `mcpfs-pilot umount` и проверьте код возврата `mountpoint`. Код `32` подтверждает, что каталог больше не является точкой монтирования.

```bash
/root/workspaces/tools/bin/mcpfs-pilot umount
mountpoint -q /root/workspaces/tools/state/mcpfs-pilot
printf '%s\n' "$?"
```

После проверки удалите 3 бинарника через `tools/bin/safe-delete`.

```bash
/root/workspaces/tools/bin/safe-delete file \
  /root/workspaces/tools/bin/mcpfs-fusefs \
  /root/workspaces/tools/bin/mcpfs-virtiofs \
  /root/workspaces/tools/bin/mcpfs
```

## Ограничения

- Файловая система работает в режиме только чтения (`read-only`).
- Все серверы на точке монтирования делят лимит каталога 64 MiB. При превышении лимита монтирование завершается ошибкой. Размер файлов, выводимый скриптом, измеряется отдельно от внутреннего расхода лимита.
- mcpfs имеет статус демонстрационной версии для разработчиков.
- Монтирование не переживает перезагрузку. Автозапуска нет.

## Восстановление бинарников

2026-12-11 при `git checkout` из `bin/` исчезли 3 бинарника mcpfs, которые отслеживались в другой локальной ветке. Бинарники восстановили из каталога сборки командой:

```bash
cp /tmp/opencode/mcpfs-build/target/release/mcpfs{,-fusefs,-virtiofs} /root/workspaces/tools/bin/
```

Смонтированная файловая система продолжает работать, только пока её драйвер остаётся по исходному пути `bin/mcpfs-fusefs`.
