## Atom 80.219 · Offline review of C1 PR #634

**Blocking evidence gap.** The integrator snapshot reports a successful check run for the PR head, but it does not record run `156886180658`’s own `head_sha`. The exact-head CI requirement therefore remains unverified. [Integrator snapshot](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.218-integrator-pr-c1.md:10)

| Evidence | Recorded value |
|---|---|
| PR | `#634`, `codex/80.c1-store-projection` → `main` |
| PR head | `d02f2ef83d874ab98548fea5a11fdce4edf2a0b3` |
| PR base, snapshot `main`, and local HEAD before upload | `298d4e3ebd7d4f0ad06c10813a3b4c6ff9545f67` |
| Uploaded Git blob | `06f09521e355421253bbe18e45414f206cf72b8b` |
| Local and uploaded file SHA-256 | `30f64a111be5612df008b048eba1b775ed48e251834ddeb6fb411d30e3cd5ffc` |

[Integrator snapshot](/root/workspaces/tools/docs/codex-audit/20261221/09-integrator-atom-80.218-integrator-pr-c1.md:1)

> `gh pr checks 634 --watch` exited 0. `kint-ci / test` passed in 25s. The head SHA returned 1 check run, `156886180658`, with status `completed` and conclusion `success`.

**Diff verified.** The PR snapshot contains 8 additions and 0 deletions in `src/Store.php` only. The builder hunk matches the PR hunk. The new method preserves the analyst’s SQL and flat `PDO::FETCH_COLUMN` result, filters on `entity='deal'`, and adds no `ORDER BY`. The PR includes 1 additional blank line inside the method compared with the analyst’s sketch. [Builder snapshot](/root/workspaces/tools/docs/codex-audit/20261221/07-builder-atom-80.217-builder-c1.md:20) · [Analyst snapshot](/root/workspaces/tools/docs/codex-audit/20261221/06-analyst-atom-80.204-analyst-cli-patch.md:11)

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

REVIEW: sha=d02f2ef83d874ab98548fea5a11fdce4edf2a0b3 verdict=FAIL rc=1
