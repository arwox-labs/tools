KINT не затронут. Изменён только [docs/b24-methods.txt](/root/workspaces/projects/clients/sanatory-avto/kint-b24/docs/b24-methods.txt:24): добавлены обе записи в разделе `#setup`. `bin/setup-b24.php` не редактировал; в рабочем diff у него уже есть изменения, которых этот атом не затрагивал.

✅ Записи добавлены — проверить можно поиском по реестру.

Доказательство: `php bin/registry-check.php` → `registry drift: 0`, `registry_rc=0`; `grep -n "crm.deal.details.configuration" docs/b24-methods.txt` →

```text
24:crm.deal.details.configuration.get rest #setup
25:crm.deal.details.configuration.set rest #setup
grep_rc=0
```

**Вердикт: реализовано.**

### Дальнейшие шаги

- Передать результат лиду для повторной проверки.
- Выбор владельца не требуется.
