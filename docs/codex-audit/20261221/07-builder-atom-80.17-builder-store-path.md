Атом 80.17 реализован. В [src/Store.php](/tmp/opencode/kint-b24-lego/src/Store.php:15) добавлено свойство `public readonly string $path`. Оно присваивается сразу после создания PDO, до раннего возврата в режиме `readOnly`. Значение `:memory:` сохраняется, а для остальных путей используется результат `realpath` с исходным путём при неудаче.

Все 3 команды завершились с кодом `0`. Дословный вывод:

```text
No syntax errors detected in src/Store.php
```

```text
15:    public readonly string $path;
36:        $this->path = $dbPath === ':memory:' ? ':memory:' : (realpath($dbPath) ?: $dbPath);
```

```text
 src/Store.php | 2 ++
 1 file changed, 2 insertions(+)
```

PASS
