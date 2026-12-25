Атом 80.36 реализован в [bin/sync.php](/tmp/opencode/kint-b24-lego/bin/sync.php:180). `SyncTickClient::batch()` исключает команды `invoices-*`, если `filterPortalFields()` изменила их параметры. Исключение происходит до присваивания отфильтрованных параметров на строке 184.

```text
No syntax errors detected in bin/sync.php
php -l exit code: 0

144:        $params = $this->filterPortalFields($method, $params);
176:                $params = $this->filterPortalFields($command['method'], $command['params'] ?? []);
180:                    if ($params !== $command['params'] && str_starts_with((string)$alias, 'invoices-')) {
207:    private function filterPortalFields(string $method, array $params): ?array

 bin/sync.php | 25 +++++++++++++++++++------
 1 file changed, 19 insertions(+), 6 deletions(-)
batch(): 4 insertions, 0 deletions
```

Правка атома занимает 4 строки при лимите 20. Общий diff включает ранее существовавшие изменения, которые сохранены.

PASS
