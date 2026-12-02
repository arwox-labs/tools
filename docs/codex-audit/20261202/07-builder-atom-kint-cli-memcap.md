Изменены только `tests/test_cli.php` и `.gitignore`. Пять дочерних PHP-вызовов получили `memory_limit=2048M` сразу после `PHP_BINARY`; аргументы тестовых сценариев и проверяемые коды возврата не менялись.

- `grep -o` насчитал 5 новых лимитов и 0 вызовов с прежним шаблоном `PHP_BINARY, '-r'`.
- `php -l tests/test_cli.php` → `No syntax errors detected in tests/test_cli.php`.
- `grep -n` нашёл одну строку `.agent-work/` — строка 70.
- `git diff --stat -- tests/test_cli.php` → `1 file changed, 4 insertions(+), 4 deletions(-)`. Изменения в `.gitignore` проверены в diff.
- Тестовый набор не запускался. Посторонние изменения в рабочем дереве оставлены без изменений.

✅ Память дочерних PHP-процессов ограничена, артефакты `.agent-work/` игнорируются — владелец может проверить без терминала по diff в двух разрешённых файлах.  
Доказательство: `php -l tests/test_cli.php` → `No syntax errors detected in tests/test_cli.php`; `grep -n '^\.agent-work/$' .gitignore` → `70:.agent-work/`; `grep -o "'-d', 'memory_limit=2048M', '-r'" tests/test_cli.php | wc -l` → `5`; `grep -o "PHP_BINARY, '-r'" tests/test_cli.php | wc -l` → `0`.
