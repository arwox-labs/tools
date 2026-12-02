Изменил только два файла задания: добавил `GetChangesByNode` в список разрешённых чтений с параметрами `Узел` и `Объекты` и создал временный `bin/changes-probe.php`. Проба использует пример узла и объектов из [официальной wiki КИНТ](https://www.wiki.kint.ru/%D0%9E%D0%B1%D1%89%D0%B8%D0%B5_%D0%BC%D0%B5%D1%82%D0%BE%D0%B4%D1%8B_API_%28%D0%9A%D0%B8%D0%BD%D1%82%29).

Проба не получила форму ответа: КИНТ вернул `КИНТ error [1000]: Метод конфигурации «GetChangesByNode» не найден.` Это ошибка метода, а не неизвестного поля. Дальше параметры не перебирал.

```text
$ php -l src/KintReadOnlyPolicy.php bin/changes-probe.php
No syntax errors detected in src/KintReadOnlyPolicy.php
No syntax errors detected in bin/changes-probe.php
rc=0
```

```text
$ php bin/changes-probe.php 2>&1 | head -40
ERROR: КИНТ error [1000]: Метод конфигурации «GetChangesByNode» не найден.
rc=0
```

```text
$ bash bin/check.sh 2>&1 | tail -2

GATE: PASS
rc=0
```

✅ Разрешённое чтение добавлено, пробник создан — проверить можно просмотром `src/KintReadOnlyPolicy.php` и `bin/changes-probe.php`. Живая форма ответа пока не подтверждена: настроенный в документации пример метода в этой базе не найден.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
