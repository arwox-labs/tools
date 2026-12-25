PASS

## Проверенные anchors

На исходниках `/tmp/opencode/kint-fresh`, заявленных в задании как main `298d4e3`:

- [Store.php](/tmp/opencode/kint-fresh/src/Store.php:133): `listMappings()` возвращает KINT→B24 map, отсортированный по `kint_id`; строки 681–688 показывают, что `getMappedDeals()` возвращает пары IDs в порядке `updated_at, kint_id`. Ни один метод не соответствует плоской проекции CLI.
- [sync.php](/tmp/opencode/kint-fresh/bin/sync.php:338): mapped-only ветка читает плоский список `kint_id` через `Closure::bind` и напрямую запрашивает SQLite. Затем считает `total`, пропускает отсутствующую бронь, вызывает `syncBooking()` и формирует сводку.
- Остальные CLI binds: `bin/sync.php:416` для `fetchBookings()` и `bin/sync.php:442` для финансового шага. См. сопоставление C3–C7 ниже.

## C1 — добавить публичную проекцию Store

Вставить рядом с `getMappedDeals()`, например перед строкой 681. Метод сохраняет форму результата и отсутствие `ORDER BY` из исходного запроса CLI.

```diff
--- a/src/Store.php
+++ b/src/Store.php
@@ -678,6 +678,14 @@
         }
     }

+    /** Returns mapped deal KINT IDs in database order. */
+    public function getMappedDealRefs(): array
+    {
+        $st = $this->db->query("SELECT kint_id FROM sync_map WHERE entity='deal'");
+        return $st->fetchAll(\PDO::FETCH_COLUMN);
+    }
+
     /** Returns oldest deal mappings first, optionally limited. */
     public function getMappedDeals(?int $limit = null): array
```

**Подсчёт:** 8 добавленных, 0 удалённых; 8 изменённых строк. Один файл, ≤80.

## C2 — заменить bind вызовом Store

Anchor: `bin/sync.php:338–345`. Остальные строки цикла и сводки оставить без изменений.

```diff
--- a/bin/sync.php
+++ b/bin/sync.php
@@ -335,14 +335,8 @@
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
```

**Подсчёт:** 1 добавленная, 7 удалённых; 8 изменённых строк. Один файл, ≤80. C2 зависит от C1.

**Сохранение поведения:** C1 использует тот же запрос и `PDO::FETCH_COLUMN`, без добавления порядка. C2 оставляет `fetchBookingByRef()` null-skip, dry-run аргумент вызова `syncBooking()`, а также расчёт `total/synced/skipped` и итоговую строку.

## Остальные binds и follow-up atoms

- **C3:** добавить публичный поиск refs по номеру в `SyncEngine`, используя существующий нормализованный `fetchBookings()`; сохранить trim, канонический `ID`, фильтр неоднозначных номеров и порядок результата.
- **C4:** заменить bind на строке 416 вызовом C3; сохранить раздельные ошибки “Booking number … not found” и “No mapped deal found …”, обе с exit code 2, и пересечение с mapping.
- **C5:** после prerequisites 4l–4o, опубликовать финансовый вход Engine для выбранного шага и mappings. Сохранить billing lock, обработку invoice/payment, flush в `finally`, логирование и подсчёт ошибок, соблюдая ACK/payment delivery требования.
- **C6:** заменить bind и `Closure` guard на строках 442–480 вызовом C5; сохранить ошибки и exit-поведение CLI.
- **C7:** финальная проверка: 0 `Closure::bind` в `src/` и `bin/`; сверить сохранение phase order/resume и mapped, numbered, dry-run, budget, exit-code путей. Изменений кода не требует.

C1 — один файл и 8 изменённых строк. C2 — один файл и 8 изменённых строк. Общий вывод о применимости основан на проверенных anchors и предложенных diff; тесты и runtime-проверки не выполнялись согласно ограничениям задания.
