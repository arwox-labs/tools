Сделано (не трогать): run 1 of dcfg-4rqr4 (commits 6ab96c1, 8e17e58) added PB2_parked_unchanged_key_not_reshipped and PB3_submit_delivers_only_its_atom; GitHub CI then failed park_unpark, v9d, PB3_submit_delivers_only_its_atom. Only the remainder below is open.

# TZ dcfg-4rqr4 v2 — tests: parked atoms re-ship only by an explicit `--atom` call; mock bd records close per atom

Context: `bin/ship-post` `scan_repo` now skips a parked atom (`incidents/parked/<atom>` exists) unless the scan runs with `--atom <that atom>`. Tests that "aged" the parked marker to force a re-handover must use the explicit call instead.

FILE: bin/ship-post-test

## U2 — change (edit only `bin/ship-post-test`)

1. Mock `bd` (heredoc in `make_mocks`): the `close)` line must also record the atom as closed, and `reopen)` as open, per atom, so `show` (which reads `status.<id>` first) sees it:
   - `close) printf '%s\n' "${2:-}" >> "${SHIP_POST_TEST_DIR}/bd.closes"; echo closed > "$SHIP_POST_TEST_DIR/status.${2:-}"; exit "${BD_CLOSE_RC:-0}" ;;`
   - `reopen) echo open > "$SHIP_POST_TEST_DIR/status"; echo open > "$SHIP_POST_TEST_DIR/status.${2:-}" ;;`
2. `test_park`, block `setup_submit unpark codex/dcfg-unpark.1`: delete the line `touch -d '-2 hours' "$d/state/incidents/parked/dcfg-unpark.1"`; in the next line change `run_tool "$d" 2>&1` to `run_tool "$d" --atom dcfg-unpark.1 2>&1`. Assertions unchanged.
3. `test_v9`, block `# v9d:`: delete both `touch -d '-2 hours' ...parked/dcfg-v9d...` lines; in the run with `MOCK_SHIP_OK=dcfg-v9d.1` use `run_tool "$d" --atom dcfg-v9d.1 2>&1`; in the run with `MOCK_SHIP_OK=dcfg-v9d.2` use `run_tool "$d" --atom dcfg-v9d.2 2>&1`. Assertions unchanged.
4. `test_park`, block `setup_submit pb3 codex/dcfg-pb3.1` (test `PB3_submit_delivers_only_its_atom`): the `submit dcfg-pb3.1 ...` call must run with the atom still in progress, otherwise ship-post stops with "already closed with dirty worktree". In that call replace `BD_STATUS=closed` with `BD_STATUS=in_progress`. Keep `echo closed > "$d/status.dcfg-pb3.2"` and the assertion unchanged (the mock close from item 1 makes dcfg-pb3.1 closed before delivery).

Do not delete, skip or weaken any other test or assertion; do not rename tests.

## Output format
The exact edits applied, nothing else.

## Done-check (run by the lead, not by you)
`bash -n bin/ship-post-test` exits 0; `grep -cE 'run_tool "\$d" --atom dcfg-(unpark\.1|v9d\.[12])' bin/ship-post-test` prints 3; `grep -cE "touch -d '-2 hours' .*parked/dcfg-(unpark|v9d)" bin/ship-post-test` prints 0; `grep -cE '^close\).*status\.' bin/ship-post-test` prints 1.

Rules: smallest diff; no new tests, flags, env vars, comments or abstractions; no git add/commit; no secrets; do not touch other files; do not run tests.
