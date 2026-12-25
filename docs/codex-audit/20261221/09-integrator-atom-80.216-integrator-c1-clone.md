Атом 80.216. `main` клонирован в `/tmp/opencode/kint-c1`. Активна ветка `codex/80.c1-store-projection`.

```text
Cloning into '/tmp/opencode/kint-c1'...
Switched to a new branch 'codex/80.c1-store-projection'
HEAD:        298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
origin/main: 298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67
status:      []
```

`grep -n 'getMappedDeals' … | head -3` вернул 1 совпадение.

```text
682:    public function getMappedDeals(?int $limit = null): array
```

`Store.php`, строки 676–684

```php
            fwrite(STDERR, '[WARN] sync_log prune failed: ' . get_class($e) . PHP_EOL);
            return false;
        }
    }

    /** Returns oldest deal mappings first, optionally limited. */
    public function getMappedDeals(?int $limit = null): array
    {
        $sql = "SELECT kint_id, b24_id FROM sync_map WHERE entity='deal' ORDER BY updated_at ASC, kint_id ASC";
```

PASS
