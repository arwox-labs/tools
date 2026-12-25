### Что сделано

В атоме 80.392 перенесены 4 реализации группы поиска и кэш в `src/SearchDocSync.php`. Сохранены 2 вызова через приватный делегат, логика 5d и `BookingStatusProjection`. Изменены 2 файла в `src/`, исходник сохранён в `SyncEngine.before.php`. Влияние на KINT отсутствует.

Проект 80.350 найден под именем `04-designer-atom-80.350-designer-s8g.md`. Все 4 фрагмента проекта для движка совпали с экспортом однозначно и дословно. Якоря проекта → экспорта: кэш `88–89 → 86–87`, вызовы `561/569 → 574/582`, методы `893/999/1030/1059 → 906/1012/1043/1072`, запись в кэш `2185–2190 → 2198–2203`. [Проект 80.350](/root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.350-designer-s8g.md)

### Итог

```text
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/SearchDocSync.php

  6158 SyncEngine.before.php
  5973 src/SyncEngine.php
   223 src/SearchDocSync.php
 12354 total

11	196	SyncEngine.before.php => src/SyncEngine.php
223	0	/dev/null => src/SearchDocSync.php
```

Движок сокращён на 185 строк, получатель занимает 223 строки при лимите 800. Тесты, вызовы KINT и операции записи Git не выполнялись.

PASS
