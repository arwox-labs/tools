Заблокировано: в разрешённом `index.test.js` оба теста уже отсутствуют. Файлы не изменены, патч не создан.

Проверки:

- `node --test`: `pass 51`, `fail 2`. Устаревшие тесты падают в `plugin.test.js:127` и `plugin.test.js:140`.
- `grep -c 'caps corrections at five' index.test.js`: `0`.
- `grep -c 'sends a correction on every message' index.test.js`: `1`.

**Дальнейшие шаги**

- Лиду скорректировать разрешённый файл на `plugin.test.js`; его изменение выходит за границы текущего атома.
