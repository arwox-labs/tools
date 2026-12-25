Атом 80.151. Создано чистое дерево [`/tmp/opencode/kint-fresh`](/tmp/opencode/kint-fresh) клонированием ветки `main` с GitHub.

```text
$ git rev-parse HEAD
20daafaa2e14486fd736c0399b96a11d3411b22e
$ git ls-remote --exit-code origin refs/heads/main
20daafaa2e14486fd736c0399b96a11d3411b22e	refs/heads/main
$ git status --porcelain --untracked-files=all
$ wc -l src/SyncEngine.php
6313 src/SyncEngine.php
$ grep -rn 'Closure::bind' src bin
bin/sync.php:338:            $readMappedRefs = \Closure::bind(
bin/sync.php:416:    $fetchBookings = \Closure::bind(
bin/sync.php:442:    $syncNumberedMappings = \Closure::bind(
$ cat bin/codesize-transfer-allowlist.txt
src/ProductRowWriter.php
$ ls src/ProductRowWriter.php
src/ProductRowWriter.php
```

PASS
