### Что сделано

Изменены только [index.js](/root/workspaces/tools/opencode-plugins/intake-card/index.js) и [index.test.js](/root/workspaces/tools/opencode-plugins/intake-card/index.test.js). Карточка хранит `digest` длиной 16 символов и `chars`; исходный текст не сохраняется. Формирование `task_id` и прочая логика сохранены.

### Что это значит

Добавлены проверки отсутствия уникальной фразы в карточке, длины digest и числа символов. Всего 6 тестов.

### Итог

**Реализовано.** `node --test opencode-plugins/intake-card/index.test.js` завершился с `pass 6`, `fail 0`.

У заданного фильтра вывода есть несовпадение с форматом этой версии Node: он печатает `ℹ pass 6` и `ℹ fail 0`, поэтому команда с `grep -E '^# (pass|fail)'` не выводит строки. `grep -c 'excerpt' .../index.js` вывел `0`; `grep -c 'digest' .../index.js` вывел `5`.

### Дальнейшие шаги

- Все 3 пункта Roadmap выполнены.
- Выбор владельца не требуется.
