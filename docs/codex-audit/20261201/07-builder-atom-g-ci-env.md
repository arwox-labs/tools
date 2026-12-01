Изменён только [`.github/workflows/gate.yml`](/tmp/opencode/wt-f/.github/workflows/gate.yml): добавлен шаг `Prepare CI env` перед `Gate`. В шаге проверки остались `bash bin/check.sh` и `PHPSTAN_BIN`.

Проверки:

```text
python3 -c "import yaml;yaml.safe_load(open('.github/workflows/gate.yml'));print('yaml ok')"
yaml ok
```

```text
grep -n 'ci-env.example\|bin/check.sh\|PHPSTAN_BIN' .github/workflows/gate.yml
21:        run: mkdir -p /tmp/kint-ci && cp bin/ci-env.example .env
23:        run: bash bin/check.sh
25:          PHPSTAN_BIN: $HOME/.config/composer/vendor/bin/phpstan
```

```text
bash bin/check.sh 2>&1 | tail -2
GATE: PASS
```

Гейт запускался в изолированной временной копии с `.env` из `bin/ci-env.example`: в рабочем каталоге уже был обычный файл `.env`, поэтому я его не читал и не перезаписывал. Временная копия позволила проверить код проекта без использования этого файла.

✅ CI подготавливает тестовый `.env` перед гейтом — проверить владельцу можно по шагам `Prepare CI env` и `Gate` в workflow.  
Доказательство: `python3 -c "import yaml;yaml.safe_load(open('.github/workflows/gate.yml'));print('yaml ok')"` → `yaml ok`

⚪ Гейт проверен агентом в изолированной копии, потому что рабочий `.env` уже существует.  
Доказательство: `bash bin/check.sh 2>&1 | tail -2` → `GATE: PASS`
