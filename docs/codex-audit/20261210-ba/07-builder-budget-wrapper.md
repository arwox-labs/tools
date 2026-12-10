Реализовано. Изменены только `tools/bin/delegation-audit` и `tools/bin/delegation-audit-test`. Все прежние исключения и порог бюджета сохранены.

Вывод 3 проверок:

```text
delegation-audit-test: 36 passed, 0 failed
rc=0
```

```text
0 0 0 1 1
```

```json
{"session":"ses_da60b0364ffeFioXhOqOnEPl2s","parts":270,"shell":119,"edit":0,"codex":26,"runner":26,"shell_budgeted":118,"write":0,"write_repo":0,"docs":12,"todos":4,"verdict":"FAIL","window":60}
```

Условие живой проверки выполнено: `118 < 119`. Общий аудит возвращает `FAIL` из-за превышения действующего бюджета. Дополнительные 9 проверок обёрток и разделителей прошли.

Дальнейшие шаги:
- Передать патч лиду для независимой проверки; выбор владельца не требуется.
