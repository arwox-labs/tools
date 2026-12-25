**Реализовано.** В [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:106) исключение требует чистого удаления строк из `src/SyncEngine.php` и как минимум такого же числа добавлений в разрешённом файле назначения. Проверка сравнивает счётчики Git, поэтому совпадение содержимого строк не проверяется. Изменён только `bin/check.sh`. KINT не затронут.

`bash -n bin/check.sh` — exit 0. `grep -n` подтвердил обе проверки и сообщение отказа:

```text
125:                    if (engine_deletions <= engine_additions ||
126:                        destination_additions < engine_deletions - engine_additions) {
127:                        print "POLICY: transfer exception requires net removal from src/SyncEngine.php matched by additions in destination"
```

`git diff --numstat main -- bin/check.sh`:

```text
До       42   3   bin/check.sh
После    53   3   bin/check.sh
Дельта  +11   0
```

Правка затронула 15 строк при лимите 35. Общий diff к `main` — 56 строк при лимите 80. `git diff --check` прошёл. Тесты не запускались. Оба артефакта ревью в рабочем дереве отсутствуют.

PASS
