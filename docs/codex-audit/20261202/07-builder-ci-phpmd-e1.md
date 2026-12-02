KINT не затронут. Изменён только [.github/workflows/ci.yml](/root/workspaces/projects/clients/sanatory-avto/kint-b24/.github/workflows/ci.yml): добавлены установка phpmd и переменная `PHPMD_BIN`.

✅ CI получает phpmd для гейта — владелец может проверить содержимое workflow.

Доказательства:

- `grep -n 'phpmd' .github/workflows/ci.yml` → строки 18, 19 и 26: шаг `Install phpmd`, команда установки и `PHPMD_BIN`.
- `python3 -c "import yaml,sys; yaml.safe_load(open('.github/workflows/ci.yml')); print('yaml ok')"` → `yaml ok`.
- `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`.
