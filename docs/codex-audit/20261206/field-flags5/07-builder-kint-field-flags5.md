KINT не затрагивал.

### Что сделано

В `bin/registry-check.php` добавлены суффиксы `userfield.update` и `field.custom.update` с транспортами `rest` и `v3`. В `bin/setup-b24.php` вызовы переведены на требуемые интерполированные строки; match-переменные удалены. Другие файлы не менял. В `docs/b24-methods.txt` осталось исходное изменение.

### Проверки

- `php -l bin/registry-check.php` → `No syntax errors detected in bin/registry-check.php` (rc=0)
- `php -l bin/setup-b24.php` → `No syntax errors detected in bin/setup-b24.php` (rc=0)
- `php bin/registry-check.php` → `[DRIFT] code-only #setup rest crm.company.userfield.update` / `registry drift: 1` (rc=1)
- `php bin/setup-b24.php --verify` → `=== Verify OK: 45 fields and 15 stages present ===` (rc=0)
- `git diff --stat` → `bin/registry-check.php | 2 +-`, `bin/setup-b24.php | 54 +...`, `docs/b24-methods.txt | 5 +++++`
- `git status --short` → только `bin/registry-check.php`, `bin/setup-b24.php` и уже изменённый `docs/b24-methods.txt`

### Итог

**Заблокировано:** проверка реестра выявила отсутствующую запись `crm.company.userfield.update` в `docs/b24-methods.txt`. Добавление её нарушило бы ограничение на файлы, поэтому дрейф не устранял.

✅ Изменения внесены в 2 разрешённых PHP-файла.  
Доказательство: `git diff --stat` → вывод выше.  
⚪ Проверяет агент, потому что владельцу недоступен терминал: синтаксис PHP и `--verify` прошли; проверка реестра завершилась дрейфом.

### Дальнейшие шаги

- Для выполнения критерия «без дрейфа» требуется разрешить обновление записи в `docs/b24-methods.txt`.
- После этого повторно запустить `php bin/registry-check.php`.
