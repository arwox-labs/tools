Готово. Изменены только `detect.js`, `detect.test.js` и `bin/tail-guard`.

- `classify()` разделяет BLOCK и NOTE; заметки печатаются и не влияют на код возврата.
- `detectTails()` возвращает только BLOCK.
- Тесты: 24/24 пройдены.
- Корпус: `flagged=2/30`, ровно файлы `ses_dd3fd782fffehzl1PIob7ZXz6P.txt` и `ses_ddc6611bdffexyqibn2xQiTaq9.txt`.
- Проверки stdin дали `rc=1` для маркера `⚪ Остаток` и `rc=0` для контрольной точки с владельцем.
