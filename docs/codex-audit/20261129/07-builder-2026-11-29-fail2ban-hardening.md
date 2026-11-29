Добавлены файлы `bin/fail2ban-hardening-install`, `bin/fail2ban-guard`, оба юнита в `config/systemd/` и `tests/fail2ban-guard-test.sh`. Установщик не запускался на системных конфигурациях; firewall-команды не вызывались.

Проверки прошли: `bash -n`, тест на временных копиях, идемпотентность, а также `--test` без env-файла — код возврата 0, в журнале есть `telegram skipped`. Статические проверки `[recidive]` и `maxretry = 3` тоже прошли. git-команды и bd не запускались.
