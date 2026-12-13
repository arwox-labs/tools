# Proposal card (`--logs`)

Run `/root/workspaces/tools/bin/project-init-log "card JSON path"`, where `card JSON path` is the supplied card path. Do not edit the card or create Beads tasks yourself. Report the returned JSON fields `code`, `key`, `outcome`, and `id` (if present).

| Exit code | Meaning |
| --- | --- |
| `0` | `created` or `existing` |
| `2` | Argument/schema error, including JSON read/parse errors and missing file (`E_RECORD`) |
| `3` | Rejected |
| `4` | Security/I/O error after input parsing |
| `5` | Queue or Beads failure (`E_DEDUPE_UNAVAILABLE`, `E_BEADS`) |

For code `3` or `5`, do not retry blindly; quote the `code` value from the JSON to the user.

The JSON card contains fields `version`, `project`, `folder`, `agent`, `run`, `subject`, `kind` (`FACT` or `HYPOTHESIS`), `claim`, `evidence` (no more than 3), `change`, `benefit`, `check`, `before` (for `FACT`), and `expected`. A fact requires 1–3 sources with paths and line numbers or a command and return code. A hypothesis must have a check capable of falsifying it. At most 3 records are allowed per run; each card is at most 8192 bytes. Secrets and full dumps are forbidden.
