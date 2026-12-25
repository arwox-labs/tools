Атом 80.73 реализован в [src/SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5369). Состояние `attached` записывается только при положительном ID комментария и наличии связи с командой с `FILES`. Fallback очищает связь для своего alias и по-прежнему сохраняет состояние события `pending`.

`php -l src/SyncEngine.php` завершился с кодом `0` и вывел `No syntax errors detected in src/SyncEngine.php`.

Строки из вывода `grep`:

```text
5369:            if ($commentId !== null && $commentId > 0 && isset($this->pendingPdfState[$alias])) {
5370:                $this->store->saveState($this->pendingPdfState[$alias], 'attached');
5455:                'FILES' => [[$filename, $pdf]],
5457:            $this->pendingPdfState["pdf-$invoiceId"] = $stateKey;
5479:            unset($this->pendingPdfState["pdf-$invoiceId"]);
```

Diff относительно состояния до правки затронул 1 файл, `+5/−7`, всего 12 строк при лимите 15.

PASS
