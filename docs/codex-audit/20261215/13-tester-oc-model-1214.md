# oc-test-model-1214

### a) `opencode models` → `grep`
```text
alibaba-token-plan/deepseek-v4.1-flash-1214
```
Exit codes: opencode=0 grep=0.

### b) `opencode run --model alibaba-token-plan/deepseek-v4.1-flash-1214` → `tail -8`
```text
[0m
> build · deepseek-v4.1-flash-1214
OK
```
Exit codes: opencode=0 tail=0.

### c) `opencode run --model alibaba-token-plan/deepseek-v4.1-flash-1214#low` → `tail -8`
```text
[0m
> build · deepseek-v4.1-flash-1214
OK
```
Exit codes: opencode=0 tail=0.

### d) `git status --porcelain` for the 3 config paths
```text

```
Exit code: git=0.
Git produced 0 output lines. The expected ` M` entries for `.config/opencode/opencode.jsonc`, `.config/opencode/AGENTS.md`, and `.codex/config.toml` were all absent.

RESULT: model-listed=yes run-ok=yes low-ok=yes
FAIL
