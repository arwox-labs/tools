## Что сделано

Создал `output-cap.ts` с требуемым `export default` и логикой ограничения. Проверка загрузки не прошла, поэтому файл удалён штатным `safe-delete`.

## Что это значит

OpenCode не смог запустить список плагинов: среда запрещает создание lock-файла в `/root/.local/state/opencode`. После отката проверка завершилась той же ошибкой.

## Итог

**Заблокировано** — подтвердить загрузку плагина в этой среде не удалось. Файл откатан; других файлов не менял.

```text
$ grep -n 'export default' /root/.config/opencode/plugins/output-cap.ts
13:export default { id: "output-cap", setup: OutputCap };

$ opencode plugin list 2>&1 | tail -8
Error: EROFS: read-only file system, mkdir '/root/.local/state/opencode/locks/303abeddb19bc26f6257f73854a3a503bb67fdae.lock'
...
PIPESTATUS=1 0

RESULT: rolled-back
```

### Дальнейшие шаги

- Для проверки загрузки нужен доступ OpenCode к каталогу состояния `/root/.local/state/opencode`.
- Выбор владельца не требуется.
