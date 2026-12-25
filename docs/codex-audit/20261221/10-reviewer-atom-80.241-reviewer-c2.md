FAIL

**Atom 80.241 — C2 offline review**

- **Blocking, `bin/sync.php:338`.** The recorded local diff has 1 file and 1 hunk with `+1/−8`. The required count is `+1/−7`. The replacement removes the 7-line `\Closure::bind` block and the separate `$readMappedRefs()` call. The analyst’s C2 excerpt also contains 8 deletion markers despite reporting 7. [Builder diff](07-builder-atom-80.239-builder-c2.md#L6) · [Analyst C2](06-analyst-atom-80.204-analyst-cli-patch.md#L35)
- **Semantics.** The hunk replaces the bound query with `$refs = $store->getMappedDealRefs();` and preserves `$total`, `$synced`, and `$skipped`. The null-skip, dry-run argument, and summary are outside the only local hunk. The analyst’s proposed C1 method uses the same SQL and `PDO::FETCH_COLUMN`, with no explicit ordering. Its presence on a PR head could not be verified. [Builder diff](07-builder-atom-80.239-builder-c2.md#L6) · [Analyst C1](06-analyst-atom-80.204-analyst-cli-patch.md#L11)
- **Blocking, PR and CI evidence.** The integrator reports `404` for the target branch. PR number, PR head, PR base, check-run `head_sha`, and check-run `conclusion` are unavailable. The recorded local `HEAD` is `35de4078160547ff65754a55276ef38d1b3ad9a4` and GitHub `main` is `6cb44b049795358cdd5bf5f6d25d83e24d55bd87`. The recorded file SHA-256 is `f3a6ecfb5a7d4b447b3607eb2c3e6a875c71ff3daf6ef39e1db121236e6df700`. [Integrator snapshot](09-integrator-atom-80.240-integrator-pr-c2.md#L3)

**Full local diff** from the builder artifact.

```diff
diff --git a/bin/sync.php b/bin/sync.php
index 5baa4d5..9043562 100644
--- a/bin/sync.php
+++ b/bin/sync.php
@@ -335,14 +335,7 @@ $mappedSummary = null;
 $steps = [
     'bookings' => function () use ($engine, $store, $number, $dryRun, $ref, $lock, $budget, $mappedOnly, &$mappedSummary): int {
         if ($mappedOnly) {
-            $readMappedRefs = \Closure::bind(
-                function (): array {
-                    return $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'")->fetchAll(\PDO::FETCH_COLUMN);
-                },
-                $store,
-                Store::class
-            );
-            $refs = $readMappedRefs();
+            $refs = $store->getMappedDealRefs();
             $total = count($refs);
             $synced = 0;
             $skipped = 0;
```

REVIEW: sha=unavailable verdict=FAIL rc=1 reason=Local diff is +1/-8, expected +1/-7. PR head and SHA-linked CI evidence are unavailable.
