### Что сделано

В [bin/delegation-audit-test](/root/workspaces/tools/bin/delegation-audit-test:59) проверка 21 теперь требует, чтобы число частей в окне 1 минуты было не больше, чем в окне 1440 минут. Другие проверки не менял.

### Проверки

- `bin/delegation-audit-test | tail -1` → `delegation-audit-test: 21 passed, 0 failed`
- `grep -c '<= ' bin/delegation-audit-test` → `1`
- Diff подтверждает единственное изменение в заданном файле.

**Вердикт: реализовано.**

### Дальнейшие шаги

- Изменение готово; выбор владельца не требуется.
