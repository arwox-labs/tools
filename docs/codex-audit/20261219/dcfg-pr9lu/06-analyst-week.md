Independent performance diagnosis — dcfg-pr9lu / CS901258

**Secret scan**

`gitleaks detect --no-git --source /root/workspaces/tools/docs/codex-audit/20261219/dcfg-pr9lu --redact --report-format json --report-path /dev/null`  
Result: rc=0; no leaks found.

**Host and source evidence**

- `date -Is`: `2026-12-19T11:40:28+03:00` (rc=0)
- `nproc`: `8` (rc=0)
- Available files for the requested interval: `/var/log/sysstat/sa13.1`, `sa14.1`, `sa15.1`, `sa16.1`, `sa17.1`, `sa18.1`, `sa19`. No bare `sa13` appeared in the inventory.
- Each listed source was read with `LC_ALL=C S_TIME_FORMAT=ISO sar -u -r -q -f <file>`; every listed invocation returned rc=0. Sample rows exclude headers and `Average:`. `100-idle` is computed per CPU sample.

| Day | Samples | Mean 100-idle % | Peak 100-idle % | Peak iowait % | Min kbavail | Peak ldavg-15 |
|---|---:|---:|---:|---:|---:|---:|
| 2026-12-13 | 142 | 28.62 | 69.19 | 4.87 | 6,288,568 | 6.02 |
| 2026-12-14 | 142 | 47.27 | 72.83 | 1.79 | 6,600,516 | 6.98 |
| 2026-12-15 | 142 | 36.14 | 58.49 | 2.64 | 6,720,188 | 5.11 |
| 2026-12-16 | 142 | 26.07 | 43.02 | 1.37 | 6,368,252 | 3.54 |
| 2026-12-17 | 142 | 31.30 | 51.37 | 1.20 | 5,344,848 | 4.80 |
| 2026-12-18 | 142 | 30.83 | 58.36 | 1.12 | 5,424,144 | 4.31 |
| 2026-12-19 | 69 | 30.47 | 47.30 | 1.10 | 5,399,984 | 3.21 |

`df -h /var/log` (rc=0): `/dev/sda1`, size 99G, used 89G, available 9.7G, use 91%, mounted on `/`.

**Hypothesis assessment**

- “Dec 13 data is in `sa13.1`”: **гипотеза подтверждена** — the `sar` header identifies 2026-12-13 and the file has 142 samples.
- “The source is a bare `sa13` file”: **гипотеза опровергнута** for the observed inventory — no bare `sa13` appeared; the observed Dec 13 source is `sa13.1`.
- CPU peak conflict: the 7-day summary’s maximum sampled `100-idle` is 72.83% on Dec 14. The competing peak values were not supplied, so their discrepancy cannot be adjudicated from this task text alone.

Open question: the competing CPU peak figures and their source/time window are needed for direct reconciliation.

PASS
