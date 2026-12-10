# Прогон owner-asks

## Команда
```bash
bash /root/workspaces/tools/bin/owner-asks-test
```
Вывод:
```text
PASS 5/5
```
Код возврата: `0`

## Команда
```bash
bash -n /root/workspaces/tools/bin/owner-asks; echo rc=$?
```
Вывод:
```text
rc=0
```
Код возврата команды `bash -n`: `0`

## Сценарий: реестр без файла
Команда:
```bash
bash /root/workspaces/tools/bin/owner-asks check --project "$manual_tmp"
```
Вывод:
```text
OWNER-ASKS: open=0 done=0
```
Код возврата: `2`

## Сценарий: реестр с 2 строками done
Команда:
```bash
bash /root/workspaces/tools/bin/owner-asks check --project "$manual_tmp"
```
Вывод:
```text
OWNER-ASKS: open=0 done=2
```
Код возврата: `0`

## Сценарий: реестр с 2 open
Команда:
```bash
bash /root/workspaces/tools/bin/owner-asks check --project "$manual_tmp"
```
Вывод:
```text
OA-3
OA-4
OWNER-ASKS: open=2 done=0
```
Код возврата: `1`

## Сценарий: строка dropped без доказательства
Команда:
```bash
bash /root/workspaces/tools/bin/owner-asks check --project "$manual_tmp"
```
Вывод:
```text
OA-5
OWNER-ASKS: open=1 done=0
```
Код возврата: `1`

RUN: PASS
