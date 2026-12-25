### Измерения

`git status --porcelain`:

```text
 M bin/check.sh
 M bin/sync.php
 M src/FieldMapper.php
 M src/ProductRowWriter.php
 M src/Store.php
 M src/SyncEngine.php
?? src/SearchText.php
```

Запрошенный `git diff --numstat HEAD -- src/SyncEngine.php src/ProductRowWriter.php bin/check.sh`:

```text
42	3	bin/check.sh
14	0	src/ProductRowWriter.php
357	88	src/SyncEngine.php
```

Суммы по файлам: `bin/check.sh` — 45 изменённых строк, `ProductRowWriter.php` — 14, `SyncEngine.php` — 445. Учитываются добавленные плюс удалённые строки. Остальные файлы рабочего дерева в эти суммы не входят.

### Непрерывные diff-hunks

Диапазоны указаны как `старые строки → новые строки`; для чистых вставок/удалений один диапазон пустой. Числа после диапазона — `+добавлено/−удалено (сумма)`.

- `bin/check.sh`: H1 `19 → 20` — `1/0 (1)`; H2 `80–81 → 81–103` — `23/2 (25)`; H3 `84 → 106–123` — `18/1 (19)`. Итого `42/3 (45)`. Это правки policy gate.
- `src/ProductRowWriter.php`: H1 `18 → 19–32` — `14/0 (14)`. Это сигнатура строк продуктов.
- `src/SyncEngine.php`:
  - H1 `65 → 66–67` — `2/0 (2)`; H2 `67 → 70–71` — `2/0 (2)`.
  - H3 `976–980 → 980` — `1/5 (6)`.
  - H4 `1309 → 1310–1312` — `3/0 (3)`; H5 `1330 → 1334–1338` — `5/0 (5)`; H6 `1365 → 1374–1402` — `29/0 (29)`.
  - H7 `1476 → 1513–1517` — `5/1 (6)`; H8 `1525–1526 → 1566–1578` — `13/2 (15)`; H9 `1528–1532 → 1580–1584` — `5/5 (10)`.
  - H10 `1562 → 1615–1657` — `43/0 (43)`; H11 `1594 → 1689–1713` — `25/1 (26)`; H12 `1598–1599 → 1716` — `0/2 (2)`.
  - H13 `1619 → 1737–1738` — `2/0 (2)`; H14 `1651–1654 → 1770–1787` — `18/4 (22)`; H15 `1656 → 1790–1793` — `4/0 (4)`; H16 `1660–1661 → 1796` — `0/2 (2)`.
  - H17 `1677 → 1812–1832` — `21/1 (22)`; H18 `1681–1682 → 1835` — `0/2 (2)`.
  - H19 `2059 → 2212` — `1/1 (2)`.
  - H20 `2671 → 2824` — `1/1 (2)`; H21 `2673–2675 → 2825` — `0/3 (3)`; H22 `2680–2681 → 2830–2831` — `2/2 (4)`; H23 `2705–2718 → 2854` — `0/14 (14)`.
  - H24 `2803 → 2940–2952` — `13/0 (13)`; H25 `2814–2822 → 2963` — `1/9 (10)`; H26 `3030 → 3171` — `1/1 (2)`; H27 `3033–3034 → 3174–3179` — `6/2 (8)`; H28 `3104 → 3249` — `1/1 (2)`.
  - H29 `5008–5011 → 5153–5154` — `2/4 (6)`; H30 `5034 → 5178–5182` — `5/0 (5)`; H31 `5035 → 5184–5216` — `33/0 (33)`; H32 `5122 → 5303–5305` — `3/1 (4)`.
  - H33 `5275 → 5458` — `1/1 (2)`; H34 `5277–5280 → 5460` — `1/4 (5)`; H35 `5281 → 5462` — `1/0 (1)`; H36 `5298 → 5480–5482` — `3/0 (3)`; H37 `5311 → 5494` — `0/1 (1)`; H38 `5385 → 5568` — `1/1 (2)`.
  - H39 `5484 → 5667–5668` — `2/1 (3)`; H40 `5496 → 5681–5715` — `35/0 (35)`; H41 `5498 → 5717–5718` — `2/1 (3)`; H42 `5502–5514 → 5722–5727` — `6/13 (19)`; H43 `5516 → 5729` — `1/1 (2)`.
  - H44 `5621 → 5835–5839` — `5/0 (5)`; H45 `5626 → 5844` — `1/1 (2)`; H46 `6039 → 6258–6265` — `8/0 (8)`; H47 `6117 → 6344–6386` — `43/0 (43)`.
  
  Hunk sums reconcile to `357/88 (445)`.

Hunk themes support a tentative split: H3 and H20–H23 plus `ProductRowWriter.php` H1 concern search/product-row extraction; H19, H24–H28, H32 concern status mapping; H1–H2, H4–H18, H29–H31, H39–H47 concern billing, payments, locking, or invoice state; H33–H38 concern PDF/comment state. **Exact atom attribution is unverified:** the diff and inspected project guidance do not tie these hunks to atoms 80.79, 80.80, 80.81, 80.83, 80.87, 80.88, 80.89, 80.91, 80.92, or 80.102. The themes are not evidence of which atom introduced each hunk.

### PR grouping and policy verdict

1. **PR-1 — policy change:** `bin/check.sh`, H1–H3, 45 changed lines. This carries the policy-gate edits. It must merge before relying on its new gate behavior in a later PR.
2. **PR-2 — functional PHP changes:** `src/SyncEngine.php` H1–H47 plus `src/ProductRowWriter.php` H1, 459 changed lines total. This is within the stated 800-line pair limit **if** the destination is allowlisted in the base branch and the applicable policy gate is present there. With the stated current allowlist entry for `src/ProductRowWriter.php`, the file-pair condition is met. PR-2 therefore waits for PR-1 if the new gate is needed for policy validation; it does not wait for an allowlist update.

A single `SyncEngine.php` + `ProductRowWriter.php` PR totals 459 changed lines, below 800, and meets the stated pair exception when the base allowlist contains `src/ProductRowWriter.php`. That establishes the numerical fit, but the diff does not establish that all accumulated functional atoms are behavior-preserving transfers. Treating the exception as proof of that intent would be unsupported. `bin/check.sh` is a separate policy change in the proposed split.

**FAIL**
