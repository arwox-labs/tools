Реализовано в [bin/swarm-master](/tmp/opencode/tools-swarm/bin/swarm-master). `status` выводит сохранённое состояние в порядке манифеста. `stop` записывает маркер с UTC-временем, который читает `stop_requested`. Состояние сохраняется атомарно. При изменении SHA-256 манифеста `status` завершился с кодом `2` и сохранил прежнее состояние.

```text
python3 -m py_compile bin/swarm-master: exit 0
status: exit 0
zeta pending rc=- attempts=0
alpha pending rc=- attempts=0
stop: exit 0
SWARM-MASTER stop requested
151	0	/dev/null => bin/swarm-master
```

Проверено повторное чтение сохранённого статуса. `run` остаётся заглушкой до части 3. Изменён только разрешённый файл, временные файлы удалены.

PASS
