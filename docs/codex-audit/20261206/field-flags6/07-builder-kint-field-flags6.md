**Реализовано.** Изменён только разрешённый файл `docs/b24-methods.txt`; BOM сохранён.

Проверки, вывод дословно:

```text
$ php bin/registry-check.php
registry drift: 0

$ grep -n "userfield.update" docs/b24-methods.txt
63:crm.deal.userfield.update rest #setup
64:crm.contact.userfield.update rest #setup
65:crm.company.userfield.update rest #setup

$ git diff --stat
 bin/registry-check.php |  2 +-
 bin/setup-b24.php      | 54 +++++++++++++++++++++++++++++++++++++++++---------
 docs/b24-methods.txt   |  6 ++++++
 3 files changed, 52 insertions(+), 10 deletions(-)
```

В `git diff --stat` также видны 2 файла с более ранними изменениями ветки; в этом задании они не менялись. Вклад текущего изменения: только `docs/b24-methods.txt`.

✅ Метод компании добавлен после существующих строк `userfield.update` — проверить можно в выводе `grep` выше.  
Доказательство: `php bin/registry-check.php` → `registry drift: 0`

### Дальнейшие шаги

- ⚪ Проверяет агент: файл и реестр подтверждены указанными командами; действий владельца не требуется.
