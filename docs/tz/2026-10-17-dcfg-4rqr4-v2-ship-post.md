Сделано (не трогать): run 1 of dcfg-4rqr4 (commits 6ab96c1, 8e17e58) changed bin/ship-post, bin/ship-post-test, ecosystem.config.js, docs/ship-post-ARCHITECTURE.md; only the remainder below is open.

# TZ dcfg-4rqr4 v2 — a parked atom is re-shipped only by an explicit call for that atom

Goal: owner order 17.10 — no endless loops; the courier delivers a parked atom again only on an explicit call naming that atom. A plain scan never re-hands over a parked atom with the same (atom, SHA) key.

FILE: bin/ship-post

## U1 — change (edit only `bin/ship-post`)

In function `scan_repo`, inside `case $(cat "$rf.failed") in`, the `*)` branch currently reads:

```
    *) pf="$SHIP_POST_STATE_DIR/incidents/parked/$atom"
      [[ ! -f $pf ]] || { echo "skip $atom parked unchanged key"; skip=$((skip+1)); continue; } # parked atom: a scan never re-hands over the same (atom, SHA) key; --submit clears the marker
```

Change only the condition of the second line so the skip applies unless this scan was started for exactly this atom (`--atom <id>` sets `filter_atom`, see the argument loop near the top of the file):

```
      [[ ! -f $pf || ${filter_atom:-} == "$atom" ]] || { echo "skip $atom parked unchanged key"; skip=$((skip+1)); continue; } # parked atom: only an explicit call for this atom (--atom/--submit) re-hands over the same (atom, SHA) key
```

Keep the message text `skip $atom parked unchanged key` exactly. Nothing else changes: INFRA codes, `deliver_one`, `deliver_submitted`, parking/incident files, `--watch`.

## Output format
The exact edit applied, nothing else.

## Done-check (run by the lead, not by you)
`bash -n bin/ship-post` exits 0; `grep -n 'parked unchanged key' bin/ship-post | grep -c filter_atom` prints 1.

Rules: smallest diff; no new flags, env vars, comments beyond the one shown, abstractions or defensive code; no git add/commit; no secrets; do not touch other files; do not run tests.
