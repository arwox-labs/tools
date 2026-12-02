# no-tails — единый источник детектора хвостов

Canonical, versioned source of the tail detector used by the OpenCode plugin and by the CLI gate.

- `detect.js` — `classify(text) -> { block, note }`, `detectTails(text) -> block[]`. Precision-first:
  `block` only for ⚪-remaining, `N из M пройдено/провалено`, a `Контрольная точка:` without the owner,
  a list under a checkpoint, headings «не доделано / что осталось / next steps», and direct phrases
  («не успел», «не доделал», «оставлено на следующий ход», «Остаток:», «не буду делать», «продолжу позже»).
  Everything else suspicious is `note` (printed, does not block).
- `index.js` — the OpenCode plugin body (context law injection + correction on `session.execution.succeeded`
  and `session.execution.failed`; the V1 event `session.idle` is no longer published by OpenCode 2.4.x).
- `detect.test.js` — `node --test` suite, includes the real-session corpus as regression (BLOCK set is exactly
  the two sessions with genuine tails; no false positives).

Wiring: `/root/.config/opencode/plugins/no-tails/{index.js,detect.js}` are two-line re-exports of these files,
so the behaviour is always this version, not a stale copy.

CLI: `/root/workspaces/tools/bin/tail-guard <file|->` (rc=0 clean, rc=1 tail, rc=2 bad input),
`tail-guard --corpus <dir>` (prints `flagged=N/M` and `notes=K`).

Check: `cd /root/workspaces/tools && node --test opencode-plugins/no-tails/detect.test.js`