**dcfg-zgaii — Independent verification of incident plan lines 61–66**

- **PASS — Staging inventory.** Found 28 `.deb` files in `/tmp/php-rollback-stage-k2wgjwts` and 4 in `/tmp/php-ext-test-joio0_z0`. All 32 were regular files with distinct filenames. Neither staging directory was a symlink.
- **BLOCKED — Package metadata and dependencies.** `dpkg-deb -f` returned `rc=2` on the first archive because the read-only filesystem prevented it from creating a temporary directory. Unique package names, installed `Package`/`Version`/`Architecture` matches, and Redis and igbinary dependencies remain unverified.
- **BLOCKED — APT simulation.** The metadata prerequisite was unmet, so `apt-get -s --reinstall --no-remove install` was skipped. No simulation exit code or transaction counts are available.

FAIL

PASSPORT: FAIL: read-only filesystem blocked dpkg-deb field inspection and the gated APT simulation
