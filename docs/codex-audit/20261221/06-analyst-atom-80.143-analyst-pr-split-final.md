# Atom 80.143 — final PR split report

**Working tree evidence**

Quoted `git status --porcelain`:

```text
 M bin/check.sh
 M bin/sync.php
 M src/FieldMapper.php
 M src/ProductRowWriter.php
 M src/Store.php
 M src/SyncEngine.php
?? src/SearchText.php
```

Quoted `git diff --numstat HEAD -- src/SyncEngine.php src/ProductRowWriter.php bin/check.sh`:

```text
52	3	bin/check.sh
14	0	src/ProductRowWriter.php
357	88	src/SyncEngine.php
```

`src/SyncEngine.php` therefore has 445 changed lines: 357 additions and 88 deletions. Its net deletion is **−269** (`88 − 357`). `src/ProductRowWriter.php` has 14 additions.

**Hunk evidence and atom attribution**

The working tree diff provides hunk locations and counts, but the available evidence does not establish which of atoms 80.79, 80.80, 80.81, 80.83, 80.87, 80.88, 80.89, and 80.92 owns each hunk. The specified Beads snapshot was not present in the readable output, and no atom descriptions were available. Atom assignments below are therefore **unverified**; assigning IDs would be guesswork.

Changed-line counts include additions plus deletions. Ranges are current `SyncEngine.php` line ranges from unified diff headers; `0` denotes an insertion point.

| File | Current hunk range | Changed lines | Change area | Atom |
|---|---:|---:|---|---|
| `src/SyncEngine.php` | 66–67 | 2 | invoice attempt state | Unverified |
| `src/SyncEngine.php` | 70–71 | 2 | billing lock state | Unverified |
| `src/SyncEngine.php` | 980 | 6 | search normalization call | Unverified |
| `src/SyncEngine.php` | 1310–1312 | 3 | outbox documentation | Unverified |
| `src/SyncEngine.php` | 1334–1338 | 5 | outbox aggregate fields | Unverified |
| `src/SyncEngine.php` | 1374–1402 | 29 | outbox billing recalculation | Unverified |
| `src/SyncEngine.php` | 1513–1517 | 6 | sync documentation | Unverified |
| `src/SyncEngine.php` | 1566–1578 | 15 | booking billing flush flow | Unverified |
| `src/SyncEngine.php` | 1580–1584 | 10 | booking billing flow replacement | Unverified |
| `src/SyncEngine.php` | 1615–1657 | 43 | `withBillingLock` | Unverified |
| `src/SyncEngine.php` | 1689–1713 | 26 | invoice refresh and payment ordering | Unverified |
| `src/SyncEngine.php` | 1716 | 2 | removed flush handling | Unverified |
| `src/SyncEngine.php` | 1737–1738 | 2 | reconciliation lock wrapper | Unverified |
| `src/SyncEngine.php` | 1770–1787 | 22 | invoice/payment reconciliation | Unverified |
| `src/SyncEngine.php` | 1790–1793 | 4 | reconciliation flush handling | Unverified |
| `src/SyncEngine.php` | 1796 | 2 | removed flush handling | Unverified |
| `src/SyncEngine.php` | 1812–1832 | 22 | payment refresh lock/recalc | Unverified |
| `src/SyncEngine.php` | 1835 | 2 | removed flush handling | Unverified |
| `src/SyncEngine.php` | 2212 | 2 | stage projection call | Unverified |
| `src/SyncEngine.php` | 2824 | 2 | product row reader call | Unverified |
| `src/SyncEngine.php` | 2825 | 3 | removed row-list validation | Unverified |
| `src/SyncEngine.php` | 2830–2831 | 4 | product row signature calls | Unverified |
| `src/SyncEngine.php` | 2854 | 14 | removed signature helper | Unverified |
| `src/SyncEngine.php` | 2940–2952 | 13 | booking status XML ID helper | Unverified |
| `src/SyncEngine.php` | 2963 | 10 | status mapping replacement | Unverified |
| `src/SyncEngine.php` | 3171 | 2 | stage projection documentation | Unverified |
| `src/SyncEngine.php` | 3174–3179 | 8 | stage projection signature | Unverified |
| `src/SyncEngine.php` | 3249 | 2 | stage projection condition | Unverified |
| `src/SyncEngine.php` | 5153 | 6 | invoice total calculation | Unverified |
| `src/SyncEngine.php` | 5178–5182 | 5 | aggregate field removal | Unverified |
| `src/SyncEngine.php` | 5184–5216 | 33 | pending invoice attempts | Unverified |
| `src/SyncEngine.php` | 5303–5305 | 4 | stage projection condition | Unverified |
| `src/SyncEngine.php` | 5458 | 2 | PDF state condition | Unverified |
| `src/SyncEngine.php` | 5460 | 5 | PDF state handling | Unverified |
| `src/SyncEngine.php` | 5462 | 1 | PDF pending state cleanup | Unverified |
| `src/SyncEngine.php` | 5480–5482 | 3 | invoice PDF attached check | Unverified |
| `src/SyncEngine.php` | 5494 | 1 | removed attached-state write | Unverified |
| `src/SyncEngine.php` | 5568 | 2 | PDF pending state handling | Unverified |
| `src/SyncEngine.php` | 5667–5668 | 3 | payment signature | Unverified |
| `src/SyncEngine.php` | 5681–5715 | 35 | payment projection extraction | Unverified |
| `src/SyncEngine.php` | 5717–5718 | 3 | payment projection marker | Unverified |
| `src/SyncEngine.php` | 5722–5727 | 19 | payment projection queue logic | Unverified |
| `src/SyncEngine.php` | 5729 | 2 | payment projection return | Unverified |
| `src/SyncEngine.php` | 5835–5839 | 5 | acceptance aggregate fields | Unverified |
| `src/SyncEngine.php` | 5844 | 2 | acceptance state key | Unverified |
| `src/SyncEngine.php` | 6258–6265 | 8 | invoice attempt confirmation | Unverified |
| `src/SyncEngine.php` | 6344–6386 | 43 | `confirmInvoiceRows` | Unverified |
| `src/ProductRowWriter.php` | 19–32 | 14 | signature helper addition | Unverified |
| `bin/check.sh` | 20 | 1 | transfer policy locals | Outside listed atoms; 80.142 policy |
| `bin/check.sh` | 81–103 | 25 | transfer-pair allowlist and file checks | Outside listed atoms; 80.142 policy |
| `bin/check.sh` | 106–133 | 29 | transfer-pair line-count checks | Outside listed atoms; 80.142 policy |

**Policy arithmetic and PR routing**

The transfer pair fails the hardened policy:

- `src/SyncEngine.php`: 445 changed lines, within the 800-line per-file ceiling, but net deletions are **−269**, so the required net deletions greater than 0 are not met.
- `src/ProductRowWriter.php`: 14 changed lines, within the 800-line ceiling, but its 14 additions are less than the required 269 net deletions.
- Both base `HEAD` entries are regular `100644` blobs. The base allowlist file `bin/codesize-transfer-allowlist.txt` is absent, so the destination is not shown to be allowlisted.
- The pair is invalid regardless of its file modes and changed-line ceilings. Its hunks must be routed into single-file PHP PRs of at most 80 changed lines each.
- `bin/check.sh` totals 55 changed lines (`52 + 3`) and should be a separate policy PR: the gate explicitly rejects mixing policy files with product PHP.
- Other modified or untracked files in the status output are outside this requested diff review. The untracked `src/SearchText.php` is not counted in the quoted numstat.

Exact atom-to-PR grouping cannot be verified without atom descriptions. A safe first single-file PR candidate is the destination helper by itself:

```text
Branch: codex/80.80-product-row-signature
Commit message: refactor: add product row signature helper
Expected file list:
- src/ProductRowWriter.php
Expected changed lines: 14
Policy branch: default single-PHP-file branch (1 file, <=80 lines)
```

This branch name and atom association are a proposed instruction, not verified against atom 80.80 or an existing branch plan.

**Verdict:** FAIL. The diff counts and failed transfer arithmetic are verified, but hunk-to-atom attribution and therefore the exact final PR split are not established by available evidence.

FAIL
