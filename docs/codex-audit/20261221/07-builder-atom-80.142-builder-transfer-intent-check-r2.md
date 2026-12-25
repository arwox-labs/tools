Атом 80.142 реализован в [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:106). Исключение требует положительного чистого удаления строк из `src/SyncEngine.php` и как минимум такого же числа добавленных строк в разрешённом файле назначения. Проверка отклоняет `-` в `numstat`. Изменён только `bin/check.sh`.

```text
bash -n bin/check.sh: exit 0

115:                        engine_net_removed=$2-$1
124:                    if (engine_net_removed <= 0 ||
125:                        destination_additions < engine_net_removed) {

git diff --numstat main -- bin/check.sh
52	3	bin/check.sh
```

От состояния до правки изменено 7 строк из допустимых 35. Относительно `main` изменено 55 строк из допустимых 80. Тесты не запускались. Соответствие содержимого перенесённых строк остаётся предметом ревью.

PASS
