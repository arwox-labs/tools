Opened [PR #634](https://github.com/arwoxbx24/kint-b24/pull/634) for atom 80.218 from `codex/80.c1-store-projection` to `main`. The PR is open and changes 1 file, `src/Store.php` (+8/−0).

| Evidence | Verified value |
|---|---|
| `main`, local HEAD before upload, and PR base | `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67` |
| PR head | `d02f2ef83d874ab98548fea5a11fdce4edf2a0b3` |
| Uploaded Git blob | `06f09521e355421253bbe18e45414f206cf72b8b` |
| Local and uploaded file SHA-256 | `30f64a111be5612df008b048eba1b775ed48e251834ddeb6fb411d30e3cd5ffc` |

`gh pr checks 634 --watch` exited 0. `kint-ci / test` passed in 25s. The head SHA returned 1 check run, `156886180658`, with status `completed` and conclusion `success`. [Check run](https://github.com/arwoxbx24/kint-b24/actions/runs/50833383208/job/156886180658)

`gh pr diff 634`

```diff
diff --git a/src/Store.php b/src/Store.php
index 9a33de7..06f0952 100644
--- a/src/Store.php
+++ b/src/Store.php
@@ -678,6 +678,14 @@ public function pruneLogSafely(int $days = 30): bool
         }
     }
 
+    /** Returns mapped deal KINT IDs in database order. */
+    public function getMappedDealRefs(): array
+    {
+        $st = $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'");
+
+        return $st->fetchAll(\PDO::FETCH_COLUMN);
+    }
+
     /** Returns oldest deal mappings first, optionally limited. */
     public function getMappedDeals(?int $limit = null): array
     {
```

The `07-builder-atom-80.217*.md` artifact was unavailable in the searched workspace paths.

PASS
