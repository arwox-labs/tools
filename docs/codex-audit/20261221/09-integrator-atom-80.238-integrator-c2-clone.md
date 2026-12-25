Атом 80.238. `main` клонирована по SSH в `/tmp/opencode/kint-c2` с `--single-branch`. Ветка `codex/80.c2-cli-store-refs` создана через `git switch -c`.

```text
Cloning into '/tmp/opencode/kint-c2'...
Switched to a new branch 'codex/80.c2-cli-store-refs'
HEAD=35de4078160547ff65754a55276ef38d1b3ad9a4
origin/main=35de4078160547ff65754a55276ef38d1b3ad9a4
Status=[]
35de407 Merge pull request #634 from arwoxbx24/codex/80.c1-store-projection
```

`grep -n 'getMappedDealRefs' /tmp/opencode/kint-c2/src/Store.php`

```text
682:    public function getMappedDealRefs(): array
```

`sed -n '335,350p' /tmp/opencode/kint-c2/bin/sync.php`

```php
$steps = [
    'bookings' => function () use ($engine, $store, $number, $dryRun, $ref, $lock, $budget, $mappedOnly, &$mappedSummary): int {
        if ($mappedOnly) {
            $readMappedRefs = \Closure::bind(
                function (): array {
                    return $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'")->fetchAll(\PDO::FETCH_COLUMN);
                },
                $store,
                Store::class
            );
            $refs = $readMappedRefs();
            $total = count($refs);
            $synced = 0;
            $skipped = 0;
            foreach ($refs as $ref) {
                $booking = $engine->fetchBookingByRef((string)$ref);
```

PASS
