FAIL

Один полный снимок не получен: вывод `codex features list` обрезан инструментом, поэтому здесь приведена только доступная часть raw stdout. Остальные результаты снимка:

```text
$ pwd
/root/workspaces/tools/docs/codex-audit/20261219

$ command -v codex
/root/.local/bin/codex

$ codex --version
codex-cli 0.179.0

$ du -sk ~/.codex/packages/standalone/releases/*
4  /root/.codex/packages/standalone/releases/0.177.3-x86_64-unknown-linux-musl
4  /root/.codex/packages/standalone/releases/0.177.4-x86_64-unknown-linux-musl
4  /root/.codex/packages/standalone/releases/0.178.0-x86_64-unknown-linux-musl
500300  /root/.codex/packages/standalone/releases/0.179.0-x86_64-unknown-linux-musl

$ find ~/.codex/packages/standalone -maxdepth 3 -type l -printf '%p -> %l\n'
/root/.codex/packages/standalone/current -> /root/.codex/packages/standalone/releases/0.179.0-x86_64-unknown-linux-musl
/root/.codex/packages/standalone/releases/0.177.3-x86_64-unknown-linux-musl/codex -> bin/codex
/root/.codex/packages/standalone/releases/0.177.4-x86_64-unknown-linux-musl/codex -> bin/codex
/root/.codex/packages/standalone/releases/0.179.0-x86_64-unknown-linux-musl/codex -> bin/codex
/root/.codex/packages/standalone/releases/0.178.0-x86_64-unknown-linux-musl/codex -> bin/codex

$ readlink /proc/[0-9]*/exe filtered for standalone codex paths
PROCESS_EXE_MATCH_COUNT 1
/proc/1/exe -> /root/.codex/packages/standalone/releases/0.179.0-x86_64-unknown-linux-musl/bin/codex
PROC_READ_ERRORS 0
```

Commands run: `pwd`, `command -v codex`, `codex --version`, `codex features list`, `du -sk ~/.codex/packages/standalone/releases/*`, `find ~/.codex/packages/standalone -maxdepth 3 -type l -printf ...`, and a Python `/proc/*/exe` symlink scan. The feature-list command ran, but its output was truncated; the requested complete evidence is therefore not available. No files were written.
