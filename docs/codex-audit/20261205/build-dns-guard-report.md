# Проверка dns-guard

Для каждой пары «имя, тип» `dns-guard` повторяет запрос один раз после ошибки, пустого результата или расхождения. Строки диагностики `dig`, начинающиеся с `;;`, исключаются до сравнения. Совпадение завершает проверку пары успешно. Два одинаковых содержательных ответа, расходящихся с ожиданием, дают `ALERT`. Остальные неподтверждённые результаты дают `SKIP <тип> <имя>`.

При любом `SKIP` предыдущий `dns-guard.last` сохраняется побайтно. Подтверждённые расхождения других пар в том же запуске по-прежнему дают `ALERT`. `DNS_GUARD_STATE_DIR` задаёт каталог обоих файлов состояния. `DNS_GUARD_NOTIFY_ENV` задаёт файл конфигурации уведомлений. При `/dev/null` или отсутствующем файле уведомления отключены.

## Синтаксис и регрессия

```bash
bash -n /root/workspaces/tools/bin/dns-guard &&
    printf 'bash -n dns-guard rc=0\n' &&
    bash /root/workspaces/tools/scripts/tests/dns-guard-skip-test.sh
```

```text
bash -n dns-guard rc=0
PASS
```

Для каждого из A, NS и TXT тест проверил 9 сценариев с подставным `dig`. Успешный повтор после таймаута, ошибки с непустым выводом, пустого ответа или первого расхождения даёт `OK`. Два таймаута, вывод только с диагностикой и два разных расхождения дают `SKIP`. Одинаковое расхождение даёт `ALERT`, в том числе при `SKIP` другого домена. В случаях со `SKIP` тест сравнивает предыдущее состояние побайтно и проверяет, что вызова `curl` не было.

## Запуск с настоящим dig

```bash
set -e
before=$(md5sum /root/workspaces/tools/state/dns-guard.log)
printf 'before: %s\n' "$before"
check_dir=$(mktemp -d)
rc=0
DNS_GUARD_STATE_DIR="$check_dir" DNS_GUARD_NOTIFY_ENV=/dev/null bash /root/workspaces/tools/bin/dns-guard || rc=$?
echo rc=$rc
after=$(md5sum /root/workspaces/tools/state/dns-guard.log)
printf 'after:  %s\n' "$after"
if [[ -f $check_dir/dns-guard.log ]]; then
    awk '$2 == "OK" || $2 == "SKIP" || $2 == "ALERT" {counts[$2]++} END {printf "isolated log: OK=%d SKIP=%d ALERT=%d\n", counts["OK"], counts["SKIP"], counts["ALERT"]}' "$check_dir/dns-guard.log"
    unlink "$check_dir/dns-guard.log"
fi
if [[ -f $check_dir/dns-guard.last ]]; then
    unlink "$check_dir/dns-guard.last"
fi
rmdir "$check_dir"
[[ $rc == 0 && $before == "$after" ]]
```

```text
before: e0e0127b5073bcc67f39a395585b1637  /root/workspaces/tools/state/dns-guard.log
rc=0
after:  e0e0127b5073bcc67f39a395585b1637  /root/workspaces/tools/state/dns-guard.log
isolated log: OK=1 SKIP=0 ALERT=0
```

Контрольные суммы рабочего журнала совпали. Уведомления во время запуска были отключены.
