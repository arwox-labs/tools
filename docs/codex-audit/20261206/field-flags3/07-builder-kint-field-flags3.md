KINT не затрагивался. Изменения внесены в `bin/setup-b24.php`: добавлены 2 переменные с именами методов обновления, вызовы используют нужные переменные для legacy и v3. Существующие изменения в этом файле и `docs/b24-methods.txt` сохранены.

**Вердикт: заблокировано** — `php bin/registry-check.php` завершился с кодом `1` и вывел 5 строк `[DRIFT] registry-only`. По прочитанному коду анализатора он проверяет динамические имена для `list` и `add`, но не для `update`. Другие файлы не менял.

Проверки, вывод текущего запуска:

```text
$ php -l bin/setup-b24.php
No syntax errors detected in bin/setup-b24.php

$ php bin/registry-check.php
[DRIFT] registry-only #setup rest crm.contact.userfield.update
[DRIFT] registry-only #setup rest crm.deal.userfield.update
[DRIFT] registry-only #setup v3 crm.company.field.custom.update
[DRIFT] registry-only #setup v3 crm.contact.field.custom.update
[DRIFT] registry-only #setup v3 crm.deal.field.custom.update
registry drift: 5

$ php bin/setup-b24.php --verify
...
=== Verify OK: 45 fields and 15 stages present ===

$ git diff --stat
 bin/setup-b24.php    | 56 +++++++++++++++++++++++++++++++++++++++++++---------
 docs/b24-methods.txt |  5 +++++
 2 files changed, 52 insertions(+), 9 deletions(-)
``` 

### Дальнейшие шаги

- Для устранения drift потребуется менять `bin/registry-check.php`, что запрещено заданной границей файлов.
- Write-mode запуск не выполнялся.
