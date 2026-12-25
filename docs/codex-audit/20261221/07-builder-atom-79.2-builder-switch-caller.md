Атом 79.2 реализован. В [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:976) 5 строк нормализации заменены 1 вызовом `SearchText::normalize`. `upsertSearchDoc` и остальной код сохранены. `SearchText.php` уже присутствовал как неотслеживаемый файл, его SHA-256 совпал до и после правки.

```text
No syntax errors detected in /tmp/opencode/kint-b24-lego/src/SyncEngine.php
No syntax errors detected in /tmp/opencode/kint-b24-lego/src/SearchText.php
976:            $normalized = SearchText::normalize($number, $docDate, $status, $guest, $phone, $contract, $invoice);
Old assembly grep exit: 1
 src/SyncEngine.php | 6 +-----
 1 file changed, 1 insertion(+), 5 deletions(-)
6121 src/SyncEngine.php
```

`grep` нашёл ровно 1 вызов, старая строка отсутствует. `git diff --check` завершился с кодом 0.

PASS
