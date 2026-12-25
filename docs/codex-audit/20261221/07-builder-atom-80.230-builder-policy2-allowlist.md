КИНТ не затронут. Атом 80.230 реализован в [bin/codesize-transfer-allowlist.txt](/tmp/opencode/kint-policy2/bin/codesize-transfer-allowlist.txt:1).

Исходное содержимое

```text
src/ProductRowWriter.php
```

Diff к `HEAD` показывает все 14 строк итогового файла.

```diff
diff --git a/bin/codesize-transfer-allowlist.txt b/bin/codesize-transfer-allowlist.txt
index 135e129..f8d4364 100644
--- a/bin/codesize-transfer-allowlist.txt
+++ b/bin/codesize-transfer-allowlist.txt
@@ -1 +1,14 @@
 src/ProductRowWriter.php
+src/PaymentSync.php
+src/InvoiceSync.php
+src/BookingStatusProjection.php
+src/SearchDocSync.php
+src/GuestCardSync.php
+src/GuestIdentityProof.php
+src/CompanyProjection.php
+src/ContactSync.php
+src/BatchReconciliation.php
+src/BulkDealReplay.php
+src/DealProjection.php
+src/BookingRegistryWindow.php
+src/BookingSyncFlow.php
```

`wc -l` подтвердил 14 строк. `uniq -d` после сортировки не вывел дублей. `cmp` подтвердил точное совпадение путей и порядка со списком из задания. `git status --short --untracked-files=all` показал только allowlist. `bash -n` неприменим к текстовому списку.

`git -C /tmp/opencode/kint-policy2 diff --numstat HEAD` вернул:

```text
13	0	bin/codesize-transfer-allowlist.txt
```

Артефакт 80.207 в рабочем дереве не найден. Сверка выполнена по полному списку из задания.

PASS
