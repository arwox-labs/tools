KINT не затрагивал. `ci.yml` дополнен установкой Composer и PHPStan, подготовкой CI `.env` и `PHPSTAN_BIN`. В `AGENTS.md` изменён только пункт 49.

Удалить `gate.yml` не удалось: исходная команда вернула `safe-delete: usage — route: safe-delete --help`. По справке повторил удаление через `safe-delete file`, но утилита отказала: `вне разрешённых корней`. Поэтому файл остался, и атом не завершён.

Проверки:

```text
$ python3 -c "import yaml;yaml.safe_load(open('.github/workflows/ci.yml'));print('yaml ok')"
yaml ok

$ grep -n 'PHPSTAN_BIN\|ci-env.example\|bin/check.sh' .github/workflows/ci.yml; ls .github/workflows/
19:        run: mkdir -p /tmp/kint-ci && cp bin/ci-env.example .env
21:        run: bash bin/check.sh
23:          PHPSTAN_BIN: $HOME/.config/composer/vendor/bin/phpstan
ci.yml
gate.yml

$ grep -n 'kint-ci' AGENTS.md | head -3
100:49. CI настроен: `.github/workflows/ci.yml` (`kint-ci`) вызывает `bash bin/check.sh`; дублировать проверки в YAML

$ set -o pipefail; bash bin/check.sh 2>&1 | tail -2

GATE: PASS
```

✅ `ci.yml` настроен на единый gate — YAML-разбор и `bin/check.sh` прошли.  
⚪ Удаление `gate.yml` не выполнено: `safe-delete` считает путь вне разрешённых корней.  
Доказательство: `/root/workspaces/tools/bin/safe-delete file .github/workflows/gate.yml` → `safe-delete: вне разрешённых корней: /tmp/opencode/wt-i/.github/workflows/gate.yml`
