### Что сделано

В `bin/setup-b24.php` legacy update теперь выбирает `SHOW_FILTER` по типу поля: для `money`, `url`, `address`, `file` передаётся `N`, для остальных — `Y`. `SHOW_IN_LIST` и `IS_SEARCHABLE` остались `Y`.

### Что это значит

Изменён только разрешённый файл; diff — 1 строка. Write-mode запусков не было.

### Итог: реализовано

- `php -l bin/setup-b24.php` → `No syntax errors detected in bin/setup-b24.php` (rc=0)
- `php bin/registry-check.php` → `registry drift: 0` (rc=0)
- `bash bin/check.sh 2>&1 | tail -4` → вывод завершился `GATE: PASS` (rc=0)
- `git diff HEAD -- bin/setup-b24.php` → одна строка изменения
- `git diff --stat` → `bin/setup-b24.php | 2 +-, 1 file changed, 1 insertion(+), 1 deletion(-)`

✅ Legacy update использует фильтр по типу — проверить без терминала нельзя.  
⚪ Проверяет агент, потому что требуется запуск PHP и Git-команд.  
Доказательство: перечисленные команды → выводы выше.

### Дальнейшие шаги

- Лид принимает атом по этим результатам; выбор владельца не требуется.
