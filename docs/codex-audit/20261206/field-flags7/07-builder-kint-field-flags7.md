**Заблокировано.** Проверка обновления теперь выполняется до `[UPD]` в обеих ветках; дополнительные файлы не редактировал. Но критерий diff не выполнен: в рабочем дереве уже есть изменения в других файлах, и `git diff --stat` перечисляет их вместе с `bin/setup-b24.php`. Я их не менял и не откатывал.

Проверки:

```text
$ php -l bin/setup-b24.php
No syntax errors detected in bin/setup-b24.php
rc=0
```

```text
$ php bin/registry-check.php
registry drift: 0
rc=0
```

```text
$ bash bin/check.sh 2>&1 | tail -4
  OK   on branch codex/kint-field-flags (not main/master)
  OK   no .env in the index

GATE: PASS
rc=0
```

```text
$ git diff --stat
 bin/registry-check.php |  2 +-
 bin/setup-b24.php      | 55 +++++++++++++++++++++++++++++++++-------
 docs/TIMELINE.md       |  2 ++
 docs/b24-methods.txt   |  6 +++++
 tests/test_setup.php   | 69 +++++++++++++++++++++++++-------------------------
 5 files changed, 90 insertions(+), 44 deletions(-)
rc=0
```

### Дальнейшие шаги

- Изменение в `bin/setup-b24.php` внесено; критерий «diff только по разрешённому файлу» не подтверждён из-за уже изменённых файлов в рабочем дереве.
