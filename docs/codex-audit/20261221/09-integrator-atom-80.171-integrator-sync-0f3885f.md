Атом 80.171. `/tmp/opencode/kint-fresh` обновлён до `0f3885f020fb3ebec1b1aae3ed74f2b20907219c`. После обновления `git status --porcelain` вернул пустой вывод.

Перед `reset --hard` подтвердил, что `src/SyncEngine.php` был единственным локально изменённым файлом и уже совпадал с целевым коммитом. Выполнил сброс как явно заданный шаг атома.

```text
0f3885f fix(sync): aggregate acceptance, confirm rows, mapped refresh (80.80, 80.83, 80.92) (#630)
6334 src/SyncEngine.php
2771:                (new ProductRowWriter($this->b24))->replace($dealId, $rows);
5619:        $acceptancesComplete = $this->applyAcceptances($kintBookingId, $dealId, $force);
5784:                $stateKey = "acceptance:$paymentId";
```

PASS
