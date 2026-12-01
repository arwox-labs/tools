## Probe results
| # | command | rc | first 2 lines of output (verbatim, redacted) |
|---|---|---:|---|
| 1 | `docker exec minio sh -c 'echo ok'` | 0 | `ok` |
| 2 | `bash /root/workspaces/tools/bin/share /etc/hostname` | 0 | `https://b244.ru/F6vrbqF` |
| 3 | `/usr/bin/curl -s -o /dev/null -w '%{http_code}' -m 5 http://127.0.0.1:9000/minio/health/live` | 7 | `000` |
| 4 | `timeout 20 mc ls b244minio/files --limit 1` | 1 | `mc: <ERROR> Invalid command usage, flag provided but not defined: -limit`<br>` ` |
| 5 | `bash /root/workspaces/tools/acc1-scripts/b244-fetch.sh https://b244.ru/PDd` | 0 | `BLOCKED: protected download source detected. Use: bash /root/workspaces/tools/acc1-scripts/agent-download.sh --output-dir <dir> '<url-or-id>'`<br>`╔══════════════════════════════════════════════════════════════╗` |

## Verdict per command
- 1: WORKS
- 2: WORKS (link printed)
- 3: not reachable — `000`
- 4: DENIED — `mc: <ERROR> Invalid command usage, flag provided but not defined: -limit`
- 5: failed — `BLOCKED: protected download source detected. Use: bash /root/workspaces/tools/acc1-scripts/agent-download.sh --output-dir <dir> '<url-or-id>'`

## Consequence for agents
- Command 3: An agent cannot reach the MinIO health endpoint at `127.0.0.1:9000` from this environment.
- Command 4: An agent cannot run this listing command with `--limit 1` because the installed `mc ls` does not recognize that flag.
