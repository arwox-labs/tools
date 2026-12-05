# Диагностика отказа push в code-archive

`BLOCKED: gitleaks` и прежний `BLOCKED: secret-gate` записываются как
`err:secret layer=pre-push`. В основной журнал попадает строка с маркером
блокировки. Для остальных отказов скрипт выбирает первую содержательную
строку, сначала из stderr, затем из stdout. Причина ограничена 200 символами
с сохранением кириллицы.

Каждая неуспешная попытка, включая повторную, дописывает в `${CA_LOG}.push`
один блок с именем репозитория, порядковым номером попытки, кодом возврата и
отдельными секциями stdout и stderr. Функция `mask` обрабатывает весь блок
перед записью. Запись держит блокировку файла до конца блока.

## Команды и вывод

```text
$ bash -n /root/workspaces/tools/bin/code-archive && printf 'rc=0\n'
rc=0

$ bash /root/workspaces/tools/scripts/tests/code-archive-pushlog-test.sh
PASS

$ grep -n 'secret-gate' /root/workspaces/tools/bin/code-archive
481:  blocked="$(grep -hm1 -E 'BLOCKED: (gitleaks|secret-gate)' "$push_tmp/stderr" "$push_tmp/stdout" | sed -n '1p')" || true
```

Первый запуск теста до правки завершился с кодом 1. Стенд использует
`mktemp -d`, `GIT_CONFIG_NOSYSTEM=1`,
локальные bare-репозитории, подставные `gh` и `pre-push` и разрешает Git
только протокол `file`. Тест проверяет оба маркера, выбор полезной строки из
stderr при обычном отказе, сохранение пустых строк в обоих потоках,
маскирование тестового значения и отказ при повторной отправке. При
успешной отправке под `rewritten/` тест подтверждает формат
`ok:gitlab-rewritten` и наличие только исходного отказа в файле push.
