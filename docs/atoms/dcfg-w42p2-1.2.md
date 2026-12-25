# dcfg-w42p2 1.2
Goal: Remove residual global OpenCode provider pins.
Allowed files: /root/.config/opencode/opencode.jsonc
Contract: CE ce-work return to caller. Follow workspace AGENTS.md, CSB alignment, lean defaults. Direct executor, no delegation, Goals or tracker. Gitleaks scan first; stop on error. Baseline SHA256 4fe1d6095b8aebd7bb7f671bd898b87aeae4d137b2955794e41e537a9ec6c59b. Remove only Session model guard paragraphs in build/plan/audit, retain Build roadmap-first requirement. Preserve terminal model/provider/variant unless explicitly changed by owner. Clean general pinned description. Remove experimental.image_generate fixed model and its 2 stale comments for native image selection. Preserve other prompts, permissions, providers, buffer, comments and formatting. No writes except this file. Return safe exact evidence.
Checks: parsed before vs after limited to listed fields, no agent model override or session model POST, 5 enabled providers unchanged.
Forbidden: secrets, client files, OpenCode invocations, session access, external calls, git writes, other paths.
Failure: mismatch or unsupported change.
## Roadmap
- [ ] Inspect pins
- [ ] Correct and verify
