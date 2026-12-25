**dcfg-pr9lu / CS901258 — shutdown verification BLOCKED**

| Check | Filtered command | RC | Direct evidence |
|---|---|---:|---|
| DNS A | `dig +time=3 +tries=1 +noall +comments +answer bitrix-margin-cockpit.coespacetechs.com. A` | 1 | Socket creation failed with `Operation not permitted`. No DNS response. |
| DNS AAAA | `dig +time=3 +tries=1 +noall +comments +answer bitrix-margin-cockpit.coespacetechs.com. AAAA` | 1 | Socket creation failed with `Operation not permitted`. No DNS response. |
| Local hosts | `gitleaks stdin --no-banner --redact=100 --log-level error < /etc/hosts`, then `awk` count of exact hostname matches outside comments | 0 / 0 | Scan clean. `matching_hosts_lines=0`. |
| Enabled systemd links | `find /etc/systemd/system /run/systemd/system` filtered to service symlink names matching BMC, `bitrix-margin-cockpit`, or `cloudflared` in dependency directories | 0 | No matching symlink names. |
| Cloudflare helper route | `find /root/workspaces/tools/bin -maxdepth 1` filtered to file and symlink names matching `*cloudflare*`, `*cloudflared*`, `*tunnel*`, or `cf-*` | 0 | No matching helper names. |

Local checks found no matching hosts entry or enabled service symlink. Public DNS and Cloudflare tunnel status remain unverified.

FAIL
PASSPORT: FAIL: A and AAAA lookups were blocked by sandbox socket restrictions, and the scoped helper search found no Cloudflare route.
