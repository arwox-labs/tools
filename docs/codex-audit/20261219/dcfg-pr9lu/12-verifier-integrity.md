## dcfg-pr9lu / CS901258 verification

**Package integrity — PASS.** All 246 eligible executables matched the local package checksums. No eligible files were missing and no checksums differed. The local package database is the reference for this check and provides no independent evidence of host integrity.

| Package | Matched | Missing | Mismatch |
|---|---:|---:|---:|
| openssh-server | 3 | 0 | 0 |
| openssh-client | 13 | 0 | 0 |
| sudo | 6 | 0 | 0 |
| cron | 2 | 0 | 0 |
| systemd | 101 | 0 | 0 |
| auditd | 12 | 0 | 0 |
| fail2ban | 4 | 0 | 0 |
| libpam-modules | 0 | 0 | 0 |
| coreutils | 105 | 0 | 0 |

- `/usr/bin/dpkg-query -W` returned `rc=0` and confirmed all 9 packages were installed. `libpam-modules` had 0 entries under the requested paths.
- `/usr/bin/python3 -IB` filtered package `.md5sums` entries to the 4 authorized paths before hashing regular executables. It rejected traversal and did not follow symlinks. The first pass returned `rc=2` because its filename filter excluded 3 entries. The targeted follow-up returned `rc=0` and classified those entries as 2 nonexecutables and 1 matching executable. The table combines both passes.
- **Preload metadata — PASS.** `lstat("/etc/ld.so.preload")` returned `ENOENT`. The metadata check completed with `rc=0`.
- **SSHD ownership — PASS.** `/usr/bin/dpkg-query -S -- /usr/sbin/sshd` returned `rc=0` and `openssh-server: /usr/sbin/sshd`.

No sensitive files were opened. No network calls, writes, or service changes occurred.

PASS

PASSPORT: PASS
