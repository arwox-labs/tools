# Atom 80.130 — static gate precheck

**Verdict: FAIL.** The requested base commit is missing from the clone. The working-tree diff independently fails the product-file count, policy-file mixing, changed-line limit, and codesize ratchet. PHPStan, PHPMD unused-code analysis, and CI’s duplicate-code comparison remain unverified.

## Base and policy

```text
$ git diff --name-status 68710ffb6a90995f87b1887e72b913e6af8e2603
fatal: bad object 68710ffb6a90995f87b1887e72b913e6af8e2603
base diff rc=128

$ git rev-parse HEAD main origin/main
572426d2573ebdc47818e667e2f55b49be9dd2b6
572426d2573ebdc47818e667e2f55b49be9dd2b6
572426d2573ebdc47818e667e2f55b49be9dd2b6

$ git diff --quiet main...HEAD
main...HEAD diff --quiet rc=0

$ git diff --check HEAD
diff_check_rc=0
```

The requested base would fail `policy_gate` with `POLICY: BASE_SHA not found`. The local `main` and `HEAD` point to the same commit, so the evidence below uses the working tree against local `HEAD`, including the untracked `src/SearchText.php`. [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:19)

```text
$ git diff --numstat HEAD -- '*.php'
19	6	bin/sync.php
23	4	src/FieldMapper.php
14	0	src/ProductRowWriter.php
2	0	src/Store.php
357	88	src/SyncEngine.php

$ git diff --no-index --numstat /dev/null src/SearchText.php
32	0	/dev/null => src/SearchText.php
new file diff rc=1
```

If submitted together, the observed changes would trip 3 policy rules. There are 6 product PHP files, while the exception applies only to exactly 2 files and requires a destination allowlisted at the base. The diff also modifies `bin/check.sh`, which cannot be mixed with product PHP under this policy. `SyncEngine.php` has `357 + 88 = 445` changed lines, exceeding the applicable limit of 80. [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:80)

## PHP syntax and forbidden constructs

```text
$ for f in bin/sync.php src/FieldMapper.php src/ProductRowWriter.php src/Store.php src/SyncEngine.php src/SearchText.php; do php -l "$f"; done
No syntax errors detected in bin/sync.php
No syntax errors detected in src/FieldMapper.php
No syntax errors detected in src/ProductRowWriter.php
No syntax errors detected in src/Store.php
No syntax errors detected in src/SyncEngine.php
No syntax errors detected in src/SearchText.php

$ grep -nH '^declare(strict_types=1);' bin/sync.php src/FieldMapper.php src/ProductRowWriter.php src/Store.php src/SyncEngine.php src/SearchText.php
bin/sync.php:4:declare(strict_types=1);
src/FieldMapper.php:3:declare(strict_types=1);
src/ProductRowWriter.php:3:declare(strict_types=1);
src/Store.php:3:declare(strict_types=1);
src/SyncEngine.php:3:declare(strict_types=1);
src/SearchText.php:3:declare(strict_types=1);
```

The policy’s literal searches found no forbidden constructs in the 6 changed PHP files. The empty-catch search also returned no match.

```bash
php_files=(bin/sync.php src/FieldMapper.php src/ProductRowWriter.php src/Store.php src/SyncEngine.php src/SearchText.php)
for pattern in 'var_dump(' 'print_r(' 'error_reporting(0)' 'die('; do
  grep -nHF "$pattern" "${php_files[@]}" | grep -vE '^[^:]+:[0-9]+:[[:space:]]*//'
  printf '%s: grep rc=%s\n' "$pattern" "${PIPESTATUS[*]}"
done
grep -nHE 'catch \([^)]*\) \{\s*\}' "${php_files[@]}"; printf 'empty catch grep rc=%s\n' "$?"
```

```text
var_dump(: grep rc=1 1
print_r(: grep rc=1 1
error_reporting(0): grep rc=1 1
die(: grep rc=1 1
empty catch grep rc=1
```

## `Closure::bind` and duplicates

```text
$ grep -rn "Closure::bind" src bin
bin/sync.php:338:            $readMappedRefs = \Closure::bind(
bin/sync.php:416:    $fetchBookings = \Closure::bind(
bin/sync.php:442:    $syncNumberedMappings = \Closure::bind(

$ grep -rn "Closure::bind" src bin | wc -l
3

$ git grep -n -F 'Closure::bind' HEAD -- src bin
HEAD:bin/sync.php:334:            $readMappedRefs = \Closure::bind(
HEAD:bin/sync.php:412:    $fetchBookings = \Closure::bind(
HEAD:bin/sync.php:438:    $syncNumberedMappings = \Closure::bind(
```

`git diff --unified=0 HEAD -- src bin | grep -E '^\+.*Closure::bind'` and `git diff --no-index --unified=0 -- /dev/null src/SearchText.php | grep -E '^\+.*Closure::bind'` both returned grep exit code `1` with empty output. All 3 calls predate this working-tree diff. The body of `$syncNumberedMappings` changed under its existing binding.

The new `SearchText.php` blob, `c0152adfd22f4e302d12235d370fbafa3a7e2b56`, had no match in `git ls-tree -r HEAD | awk -v id="$blob" '$3 == id'`. The signature helper was removed from `SyncEngine` and added to `ProductRowWriter`. CI’s separate clone gate remains **UNVERIFIED**. `jscpd --version` returned `jscpd 5.4.3`, but the required base object is missing. The repeated invoice acknowledgement and batch-flush blocks are candidates for the clone comparison. [CI workflow](/tmp/opencode/kint-b24-lego/.github/workflows/ci.yml:52) · [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:1689)

## Codesize baseline and ratchet

```text
$ wc -l src/SyncEngine.php src/ProductRowWriter.php src/FieldMapper.php src/Store.php src/SearchText.php bin/sync.php
  6394 src/SyncEngine.php
    33 src/ProductRowWriter.php
   807 src/FieldMapper.php
   705 src/Store.php
    32 src/SearchText.php
   536 bin/sync.php
  8507 total

$ grep -cE '^src/SyncEngine\.php[[:space:]]' bin/codesize-baseline.tsv
95

$ grep -E '^src/SyncEngine\.php .* (class SyncEngine|method (drainOutbox|processInvoicesForBooking|syncDealProductRows)\(\))' bin/codesize-baseline.tsv
src/SyncEngine.php  CyclomaticComplexity      The method drainOutbox() has a Cyclomatic Complexity of 42. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method processInvoicesForBooking() has a Cyclomatic Complexity of 34. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  CyclomaticComplexity      The method syncDealProductRows() has a Cyclomatic Complexity of 11. The configured cyclomatic complexity threshold is 10.
src/SyncEngine.php  ExcessiveClassComplexity  The class SyncEngine has an overall complexity of 1765 which is very high. The configured complexity threshold is 50.
src/SyncEngine.php  ExcessiveClassLength      The class SyncEngine has 6110 lines of code. Current threshold is 1000. Avoid really long classes.
src/SyncEngine.php  ExcessiveMethodLength     The method drainOutbox() has 152 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  ExcessiveMethodLength     The method processInvoicesForBooking() has 141 lines of code. Current threshold is set to 100. Avoid really long methods.
src/SyncEngine.php  NPathComplexity           The method drainOutbox() has an NPath complexity of 129669632. The configured NPath complexity threshold is 200.
src/SyncEngine.php  NPathComplexity           The method processInvoicesForBooking() has an NPath complexity of 165150720. The configured NPath complexity threshold is 200.
src/SyncEngine.php  TooManyFields             The class SyncEngine has 35 fields. Consider redesigning SyncEngine to keep the number of fields at 15 or less.
src/SyncEngine.php  TooManyMethods            The class SyncEngine has 170 non-getter- and setter-methods. Consider refactoring SyncEngine to keep the number of methods at 25 or less.
src/SyncEngine.php  TooManyPublicMethods      The class SyncEngine has 11 public methods. Consider refactoring SyncEngine to keep the number of methods at 10 or less.

$ grep -E '^src/ProductRowWriter\.php[[:space:]]' bin/codesize-baseline.tsv
ProductRowWriter grep rc=1
```

- **SyncEngine.php — FAIL by static calculation.** At `HEAD`, the class spans lines 16–6125, exactly matching the baseline value of 6110. It now spans lines 16–6394, giving `6394 - 16 + 1 = 6379` and an increase of `357 - 88 = 269`. `drainOutbox()` also grew from 152 to 186 lines. The release ratchet keys by file, rule, and entity and rejects increases for both keys. The codesize ratchet is in the release path of `check.sh`. [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:336)
- **ProductRowWriter.php — passes the size arithmetic.** The file grew from 19 to 33 lines, with 14 additions and no deletions. The class spans 27 lines, below the class-length threshold of 1000. There are 0 baseline rows, so any emitted codesize finding would be a new key. The complete PHPMD rule set remains unverified.

## Analyzer availability and receipt

```text
$ command -v phpstan
phpstan rc=1
$ command -v phpmd
phpmd rc=1

$ "${PHPSTAN_BIN:-$HOME/.config/composer/vendor/bin/phpstan}" --version
PHPStan - PHP Static Analysis Tool 2.3.7
phpstan version rc=0

$ "${PHPMD_BIN:-$HOME/.config/composer/vendor/bin/phpmd}" --version
PHPMD 3.0.0
phpmd version rc=0
```

Both tools are available through the gate’s configured paths and match the CI pins. Version commands were the only analyzer invocations. PHPMD `unusedcode` is **UNVERIFIED**. Source inspection established no definite new unused-code finding. [CI workflow](/tmp/opencode/kint-b24-lego/.github/workflows/ci.yml:27)

**PHPStan — UNKNOWN, routed to tester in this report.** The clone contained no matching receipt with exact inputs, configuration, tool versions, raw output, and exit code. The tester check is `phpstan analyse -c phpstan.neon --no-progress --memory-limit=1G` with PHP `8.4.28` and PHPStan `2.3.7`. The configured cache is `.cache/phpstan`. The changed bound closure in `bin/sync.php:450` now calls the private `SyncEngine::withBillingLock()` and is a specific scope-resolution check for the tester. [phpstan.neon](/tmp/opencode/kint-b24-lego/phpstan.neon:1) · [bin/sync.php](/tmp/opencode/kint-b24-lego/bin/sync.php:450)

```text
$ sha256sum phpstan.neon phpstan-baseline.neon demo/lib.php
9a447c1aee105fe988255468739125e6f6820b0b1a4f773d98e49252aed21bc7  phpstan.neon
13bc399c529c059f58ddf11210e58247c51be96562b42dc2afee368a21eb3765  phpstan-baseline.neon
14eaaf906145e199c65fc43d423f996050c2a250030b8e049eb56dc4fe9a64b8  demo/lib.php

$ find src bin -type f -name '*.php' -print0 | LC_ALL=C sort -z | xargs -0 sha256sum | sha256sum
16a0096aea90156cdc1d8935b732211a2f85eca899110f4ded88a058ae2a3eb4  -
```

PASSPORT: FAIL: requested base object missing, local main has no committed topic diff, working tree exceeds the product-file and changed-line limits, product PHP is mixed with bin/check.sh, SyncEngine codesize increased, and PHPStan, PHPMD unusedcode, and CI clone checks remain unverified.
