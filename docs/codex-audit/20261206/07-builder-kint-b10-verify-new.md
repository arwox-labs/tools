**Вердикт: заблокировано.** Изменение внесено в двух разрешённых файлах, отдельный тест прошёл. Полный гейт не прошёл из-за проверки ветки: напрямую работать на `main` запрещено гейтом, а переключение ветки запрещено условиями атома. Других файлов не менял; live-вызовы не выполнял.

- `bin/setup-b24.php`: `kintSetupVerify` пропускает сравнение `NAME` и `SORT` только для `NEW`; `SEMANTICS` проверяется как прежде.
- `tests/test_setup.php`: заглушка больше не подставляет ожидаемое имя для `NEW`; assertion `verify reports no drift` сохранён и пройден.

Проверки:

- `php tests/test_setup.php` → `All setup tests passed.`
- `bash bin/check.sh` → `test suite size 8997 lines (budget 9000)`; `FAIL committing directly on main (branch + PR required)`; `GATE: FAILED (1 check group(s) red)`.
- `grep -n "code === 'NEW'" bin/setup-b24.php` →
  ```
  332:        if ($code === 'NEW') {
  527:        foreach ($code === 'NEW' ? [] : ['NAME', 'SORT'] as $property) {
  ```
- `git status --short` показал только `bin/setup-b24.php` и `tests/test_setup.php`.

⚪ Изменение и проверку `NEW` проверяет агент: для этого атома живая проверка на портале запрещена.  
Доказательство: `php tests/test_setup.php` → `All setup tests passed.`

✅ Проверка `NEW` игнорирует имя и сортировку, тест с портальным именем проходит — локально проверить можно запуском `php tests/test_setup.php`.  
Доказательство: `grep -n "code === 'NEW'" bin/setup-b24.php` → строки `332` и `527` выше.

⚪ Полный гейт пока не принят: проверяет агент, потому что единственная красная группа требует ветку и PR, а переключение ветки запрещено условиями атома.  
Доказательство: `bash bin/check.sh` → `FAIL committing directly on main (branch + PR required)`; `GATE: FAILED (1 check group(s) red)`.
