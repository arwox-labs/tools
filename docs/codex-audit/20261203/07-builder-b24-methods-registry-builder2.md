Изменил только разрешённые для атома файлы: [bin/registry-check.php](/root/workspaces/projects/clients/sanatory-avto/kint-b24/bin/registry-check.php) и [docs/b24-methods.txt](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/b24-methods.txt). В реестре удалены повторяющиеся строки. Sync ключи теперь выводятся из литералов `reconcile`, setup ключи — из шаблонов с проверкой транспорта и сущностей, найденных в вызовах `kintSetupEnsureFields`. `src/SyncEngine.php` после временной проверки восстановлен.

✅ Реестр сверяется без drift; дубли удалены; полный gate прошёл.

Доказательство:

```text
php bin/registry-check.php
registry drift: 0

python3 - <<'PY'
# временно заменить 'deal' на 'dealx', выполнить проверку и восстановить файл
PY
[DRIFT] code-only #sync rest crm.dealx.list
registry drift: 1
rc=1

sort docs/b24-methods.txt | uniq -d
# пустой вывод

bash bin/check.sh
GATE: PASS
```

⚪ Проверяет агент: `git status --short` показал `M bin/check.sh` и новые файлы `bin/registry-check.php`, `docs/b24-methods.txt`. `bin/check.sh` был уже изменён до этой работы и не редактировался. Коммит и Git-доставка не выполнялись.
