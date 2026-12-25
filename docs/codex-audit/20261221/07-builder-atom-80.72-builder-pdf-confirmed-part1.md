PASS

Атом 80.72 реализован. `attachInvoicePdf` сразу пропускает PDF с сохранённым состоянием `attached`. При совпадении текста комментария функция сохраняет `comment-event` как `sent` и регистрирует `skip_duplicate`.

`php -l src/SyncEngine.php` завершился с кодом `0` и вывел `No syntax errors detected in src/SyncEngine.php`. Diff относительно состояния до правки затронул только `src/SyncEngine.php` — `+3/−1`, всего 4 строки из допустимых 15.

[Grep и ранний выход](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5393)

```text
5370:                $this->store->saveState($this->pendingPdfState[$alias], 'attached');
5372:                    $this->store->info("invoice-pdf[{$event['kintId']}] attached comment=$commentId");
5393:        if ($this->store->getState($stateKey) === 'attached') {
5394:            return false;
```

[Ветка совпадения текста](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5406)

```text
5406:            if ($this->timelineCommentExists($dealId, $comment)) {
5407:                $this->store->saveState($commentKey, 'sent');
5408:                $this->logCommentEvent('invoice', $invoiceId, $dealId, 'skip_duplicate', 'matching_comment_exists');
5409:                return false;
5410:            }
```
