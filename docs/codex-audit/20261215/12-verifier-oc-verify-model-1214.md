# oc-verify-model-1214 — FAIL

**a) Конфигурация.** Код выхода `0`. Дословный вывод:

```text
PARSED name=DeepSeek V4.1 Flash 1214 limit={'context': 1048576, 'output': 262144} reasoning={'supported': True, 'toggle': True, 'effort': ['low', 'high', 'max']}
```

**b) Список моделей.** Вывод пустой. Код выхода конвейера `1`.

Дословный вывод `opencode service --help`, код выхода `1`:

```text
PlatformError: Unknown: FileSystem.open (/root/.local/share/opencode/log/opencode.log)
    at Ja (/$bunfs/root/chunk-fnchbev2.js:2:8604)
    at <anonymous> (/$bunfs/root/chunk-ezvg65an.js:26:5988)
    at runLoop (/$bunfs/root/chunk-ezvg65an.js:24:2586)
    at evaluate (/$bunfs/root/chunk-ezvg65an.js:24:1718)
    at runInAsyncScope (node:async_hooks:207:23)
    at evaluate (/$bunfs/root/chunk-ezvg65an.js:24:1575)
    at <anonymous> (/$bunfs/root/chunk-ezvg65an.js:24:6899)
    at <anonymous> (/$bunfs/root/chunk-ezvg65an.js:26:6023)
    at guarded (internal:shared:112:26) {
  [cause]: Error: EROFS: read-only file system, open '/root/.local/share/opencode/log/opencode.log'
}
```

Перезапусков — 0. Проверка остановлена по условию о пустом выводе b. Проверки c, d и e не запускались. Ответ модели, вариант `#low` и состояние Git остались непроверенными.

PASSPORT: FAIL: b — вывод списка модели пуст, `opencode service --help` завершился с EROFS
