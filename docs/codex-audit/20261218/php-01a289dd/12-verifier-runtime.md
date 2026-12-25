## dcfg-zgaii — независимая проверка

**Вердикт FAIL.** Проверки пакетов, процессов и локальных инструментов выполнены. Состояние служб systemd и контейнера `rss-bridge` не подтверждено из-за отказов в доступе.

| Критерий | Вердикт | Свежие доказательства |
|---|---|---|
| Ubuntu, PHP CLI, удержания | PASS | Ubuntu 24.04. Установлены и удерживаются `php8.2-cli` 8.2.36 и `php8.4-cli` 8.4.28. `php -n -v` вернул PHP 8.4.28 CLI, `rc=0`. `dpkg-query` и `apt-mark showhold` вернули `rc=0`. Всего 42 удержания, из них 32 по именам пакетов PHP и Apache. |
| Процессы по `comm` | PASS | `ps -e -o comm=` и фильтр вернули `rc=0`. В доступной таблице процессов найдено 0 совпадений по именам PHP, Apache и cron. |
| PHP-FPM, Apache и cron | BLOCKED | Запросы списка служб и файлов юнитов systemd вернули `rc=1`, `Operation not permitted`. В выводе dpkg пакетов PHP-FPM нет. `apache2` имеет статус dpkg `rc` — пакет удалён, остались конфигурационные файлы. Модуль `libapache2-mod-php8.2` установлен и удерживается. Состояние служб и задания cron не подтверждены. |
| Инструменты обновления или отката и кэш APT | PASS | В `/root/workspaces/projects/incidents/checks` найдено 0 обычных файлов с `php`, `upgrade` или `rollback` в имени. На верхнем уровне `/var/cache/apt/archives` найдено 0 файлов `.deb`. Обе проверки метаданных вернули `rc=0`. |
| Compose `rss-tg-ins`, сервис `rss-bridge` | BLOCKED | `docker ps` с фильтрами по точным меткам проекта и сервиса вернул `rc=1`, `permission denied` для `/var/run/docker.sock`. Статус, health, число перезапусков и версия PHP контейнера не подтверждены. |
| Изолированная сборка и проверка подписи | PASS | Поиск в `PATH` вернул `rc=0` для `docker`, `bwrap`, `unshare`, `chroot`, `make`, `gcc`, `pkg-config`, `gpg` и `gpgv`. `podman`, `buildah`, `buildctl`, `systemd-nspawn`, `sbuild`, `pbuilder`, `mmdebstrap`, `debootstrap` и `autoconf` вернули `rc=1`. Список имён в `/usr/share/keyrings` получен с `rc=0`. По именам отдельный keyring для релизов PHP не выявлен. Работоспособность изоляции и доверие ключей не проверялись. |

Переданный снимок `bd-open.json` имеет размер 0 байт. Записей, отката, вызовов приложения и загрузок не было.

PASSPORT: FAIL: доступ к systemd и Docker запрещён, состояние служб и rss-bridge не подтверждено
