Создал исполняемый [observe](/root/workspaces/tools/bin/observe) и изменил [codex-role](/root/workspaces/tools/bin/codex-role).

Проверки C1–C4 прошли: `bash -n` вернул 0, `observe ps | head -3` — rc=0, логи контейнера вывелись, `observe rm` ответил «неизвестная подкоманда» с rc=2. Также `health` вернул статус контейнера, а PM2 вывел только имя, статус, рестарты и uptime.

Codex 0.171.0 проигнорировал `sandbox_read_only.network_access`. Для read-only ролей настроен fallback с включённой сетью и writable root в каталоге артефактов; сам каталог артефактов стал рабочим каталогом, чтобы не открыть запись в каталог проекта. Пробный запуск подтвердил `workspace-write` с включённой сетью, но C5 не удалось подтвердить: `codex-role verifier` остановился при запуске app-server из-за read-only файловой системы, до выполнения команды `observe ps`. Поэтому C5 остаётся непроверенным.
