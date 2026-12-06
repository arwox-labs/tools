КИНТ не затронут. В атоме `b3b` добавлена ровно одна строка `crm.company.get rest #sync` сразу после `crm.company.add`. [docs/b24-methods.txt](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/b24-methods.txt:51)

Исходный файл уже содержал BOM. Я сохранил его, чтобы выполнить запрет на изменение существующих байтов. Требование UTF-8 без BOM осталось невыполненным.

✅ Метод зарегистрирован — в diff файла видна одна добавленная строка.

- Доказательство `grep -n "crm.company.get" docs/b24-methods.txt` → `51:crm.company.get rest #sync`
- ⚪ Проверено агентом `bash bin/check.sh 2>&1 | grep -c DRIFT` → `0`
- ⚪ Проверено агентом `bash bin/check.sh` → `GATE: PASS`
