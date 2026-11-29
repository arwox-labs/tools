# Атом: fail2ban-hardening-tests

Проект: /root/workspaces/tools. Готовы файлы атома fail2ban-hardening: `bin/fail2ban-guard`, `bin/fail2ban-hardening-install`, `config/systemd/fail2ban-guard.{service,timer}`, `tests/fail2ban-guard-test.sh`.

Цель: прогнать тесты, при падении — минимально починить ТОЛЬКО тесты или скрипты атома (не добавлять новых возможностей).

## Шаги

1. `bash -n bin/fail2ban-guard bin/fail2ban-hardening-install tests/fail2ban-guard-test.sh`
2. `bash tests/fail2ban-guard-test.sh` — ожидается rc=0. Если падает: чинить причину в тесте или в скрипте, не расширяя контракт.
3. Проверить, что тест не касается реальных путей: `grep -nE '/etc/fail2ban|/var/log/fail2ban.log|/root/workspaces/secrets' tests/fail2ban-guard-test.sh` — допустимо только в строках-заглушках с подменой через env (FAKE_*). Тест обязан работать на временном каталоге.
4. Проверить идемпотентность установщика на копии: создать во временном каталоге копию `/etc/fail2ban/jail.local`, запустить установщик дважды с переменной `JAIL_FILE=<копия>` (если установщик её не поддерживает — добавить поддержку переменной `JAIL_LOCAL_PATH` и `LOGROTATE_PATH`, это допустимое минимальное изменение), сравнить sha256 после первого и второго прогона — должны совпасть, `[recidive]` ровно один.
5. Не запускать установщик на реальных `/etc`-путях.

## Критерии

- `bash tests/fail2ban-guard-test.sh` → rc=0, в выводе есть строки PASS не менее 4.
- Двойной прогон установщика на копии → одинаковый sha256, `grep -c '^\[recidive\]'` = 1.
- `git -C /root/workspaces/tools status --porcelain` содержит только файлы атома.

## Запреты

- Не вызывать iptables/nft/ufw, не трогать /etc, не читать секреты, не запускать git-команды, не вызывать bd.