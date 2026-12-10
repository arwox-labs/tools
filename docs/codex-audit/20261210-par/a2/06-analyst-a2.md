BLOCKED — `/var/run/docker.sock`. Команда `docker system df` завершилась с кодом `1`. Точная ошибка:

```text
permission denied while trying to connect to the docker API at unix:///var/run/docker.sock
```

На `/dev/sda1` занято 93%, доступно 8 359 415 808 байт (`df -B1 --output=source,size,used,avail,pcent,target -- .`). Каталог `/root/workspaces/projects/.agent-work/backup` занимает 1 780 117 504 байта (`du -sx -B1 -- /root/workspaces/projects/.agent-work/backup`). Для активных и архивных журналов `journalctl --disk-usage` сообщил `211.2M`.

FAIL: данных недостаточно для ранжирования по освобождаемым байтам и риску. Из-за отказа Docker API объём образов, доступный для очистки, не измерен.
