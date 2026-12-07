# Имитация инициализации
## Шаг 1
```text
$ mkdir -p /root/workspaces/projects/test-init-0712; cd /root/workspaces/projects/test-init-0712; ls -A | wc -l → 0
```
## Шаг 2
```text
$ /root/workspaces/tools/bin/init-flag check . → STATE=missing; exit=10
```
## Шаг 3
```text
$ /root/workspaces/tools/bin/init-flag write . --contract 1 --stack node.js; echo $? → 0
$ /root/workspaces/tools/bin/init-flag check .; echo $? → STATE=ready; 0
```
## Шаг 4
```text
$ mkdir -p docs/passport && cp /tmp/init-passport-content docs/passport/init.md → (без вывода)
```
Паспорт: 11 разделов; node.js; команды «не настроено»; 5 тестов логирования; архитектура доставки.
## Шаг 5
```text
$ sha256sum docs/passport/init.md → 837ed41150a8f036906bc19480fd09604db281a833a4dd94a38638d1ce5c7254  docs/passport/init.md
$ /root/workspaces/tools/bin/init-flag write . --contract 1 --stack node.js; echo $? → 0
$ /root/workspaces/tools/bin/init-flag check .; echo $? → STATE=ready; 0
$ cp /tmp/init-passport-content docs/passport/init.md && sha256sum docs/passport/init.md → 837ed41150a8f036906bc19480fd09604db281a833a4dd94a38638d1ce5c7254  docs/passport/init.md
```
## Шаг 6
```text
$ find . -type f | sort → ./.agent/init.json; ./docs/passport/init.md
$ wc -l docs/passport/init.md → 100 docs/passport/init.md
```
## Проверки
```text
ready-count check → 3 (≥1); final-marker check → 1
```
Итог: PASS
Не хватает шаблону:
1. Правил для пустого каталога и заданного извне стека.
2. Формулировки для отсутствующих команд и каналов доставки.
3. Маркировки непроверенных пунктов в симуляции.
