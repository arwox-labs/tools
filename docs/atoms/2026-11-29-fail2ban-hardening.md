# Атом: fail2ban-hardening (архитектура + реализация)

Контекст: аналитика reports/2026-11-29-fail2ban-analytics.md в репозитории incidents (project=/root/workspaces/projects/incidents). Дефекты: (1) 13–20.11 баны не применялись, потому что shim /root/bin/iptables возвращал 126, и алерта не было; (2) bantime=1h, 41–51% повторных банов; (3) журнал хранится 3 недели; (4) npm-admin: 26 отказов, 0 банов при maxretry=6.

Цель: закрыть все четыре дефекта одним комплектом. Репозиторий проекта: /root/workspaces/tools.

## Что создать (точный список файлов)

1. `bin/fail2ban-hardening-install` — идемпотентный установщик, bash, root-only:
   - перед правкой копирует `/etc/fail2ban/jail.local`, `/etc/logrotate.d/fail2ban` в `/root/workspaces/tools/state/fail2ban-guard/backup-YYYYMMDD-HHMMSS/`;
   - в `jail.local` добавляет блок `[recidive]` (enabled=true, logpath=/var/log/fail2ban.log, banaction=f2b-global[blocktype=DROP], bantime=1w, findtime=1d, maxretry=5), если его нет; в `[npm-admin]` ставит `maxretry = 3`;
   - в `/etc/logrotate.d/fail2ban` меняет `rotate 4` на `rotate 14` (≈98 дней при weekly);
   - `fail2ban-client reload`, затем печатает `fail2ban-client status` и `fail2ban-client get recidive bantime`;
   - режим `--rollback <backup-dir>` восстанавливает оба файла;
   - код выхода: 0 успех, 2 ошибка предусловия.
2. `bin/fail2ban-guard` — сторож журнала, bash:
   - читает новые строки `/var/log/fail2ban.log` с offset-файла `/root/workspaces/tools/state/fail2ban-guard/offset`;
   - при первом запуске (нет offset) запоминает размер и выходит 0 без алерта;
   - ищет ` ERROR ` и `Invariant check failed`; при находке шлёт Telegram через env-файл `/root/workspaces/secrets/services/pm2-notify.env` (`TG_BOT_TOKEN`, `TG_CHAT_ID`, curl); при неудаче кладёт в `state/fail2ban-guard/pending-alerts.tsv` и повторяет на следующем запуске (не старше 24 ч);
   - флаг `--test` шлёт фиксированное тестовое сообщение и выходит 0;
   - лог `/root/workspaces/tools/state/fail2ban-guard/guard.log` (ограничить 200 строк).
3. `config/systemd/fail2ban-guard.service` и `config/systemd/fail2ban-guard.timer` — oneshot, `OnUnitActiveSec=5min`, `WantedBy=timers.target`.
4. `tests/fail2ban-guard-test.sh` — самодостаточный тест с подменой путей через переменные окружения (FAKE_LOG, FAKE_STATE, FAKE_NOTIFY_ENV): проверяет отсутствие алерта на чистом логе, алерт на строке ERROR, постановку в очередь при недоступном Telegram, идемпотентность установщика (двойной запуск на копии jail.local). Код 0 = тест пройден.

## Ограничения

- Никаких вызовов iptables/nft/ufw и никаких правок firewall-правил.
- Не читать значения секретов: только путь env-файла и имена переменных.
- Установщик не запускать в рамках атома; тест обязан работать на копиях во временном каталоге.
- Файлы перечисленные — только эти; другие не менять.

## Критерии (проверяет verifier)

1. `bash -n bin/fail2ban-guard bin/fail2ban-hardening-install && tests/fail2ban-guard-test.sh` → rc=0.
2. `grep -c '^\[recidive\]' bin/fail2ban-hardening-install` ≥ 1; `grep -n 'maxretry = 3' bin/fail2ban-hardening-install` ≥ 1.
3. `fail2ban-guard --test` при отсутствующем env-файле пишет в лог `telegram skipped` и выходит 0.
4. Двойной запуск установщика на копии `/etc/fail2ban/jail.local` во временном каталоге даёт одинаковый результат (идемпотентность).