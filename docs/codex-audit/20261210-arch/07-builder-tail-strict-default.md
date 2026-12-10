**Заблокировано.** В `bin/tail-guard-test` обнаружены случаи, которые ожидают успешный выход для ответов без терминального блока. После переключения на blocking-by-default они начнут зависеть от `TAIL_PERMISSIVE=1`:

- `open todo blocks acceptance`
- `completed todo allows acceptance`
- `ordinary answer is not blocked`
- `acceptance without session is blocked`
- `state file open todo blocks acceptance`
- `completed state file allows acceptance`
- `Готово with open todo blocks acceptance`
- `Готово with completed todo allows acceptance`
- `Контрольная точка does not claim acceptance`
- `runner metadata is rejected`
- `atom sha is rejected`
- `verification path is allowed`

Атом требует остановиться, если такие зависимости найдены. Файлы не изменены; suite и 2 пробы не запускались.

### Дальнейшие шаги

- Решить, разрешено ли добавить `TAIL_PERMISSIVE=1` к этим случаям, сохранив проверки остальных правил.
- После этого можно продолжить изменение и выполнить 3 заданные проверки.
