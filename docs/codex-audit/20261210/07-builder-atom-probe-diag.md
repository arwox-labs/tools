Реализовано в `bin/probe.php`: уточнено распознавание 32-символьного KINT ref; после этапа выводится сообщение исключения, затем тип поиска. Существующие маскирование секретов, ограничение 300 символов и строка успеха сохранены.

Проверки:

- Синтаксис: `No syntax errors detected in bin/probe.php`.
- `zzz`: `[ERROR] config: Expected a booking number (digits with optional dashes) or a 32-character hex KINT ref (argument)`
- `02717`: `[ERROR] b24: No unique matching deal (booking number lookup)`
- KINT ref: `[ERROR] b24: No unique matching deal (KINT ref lookup)`

Все 3 запуска завершились кодом `2`. Другие файлы не изменялись, Git и блокировка синхронизации не использовались.

Дальнейшие шаги:
- Лиду передать патч на независимую проверку; выбор владельца не требуется.
