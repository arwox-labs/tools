# Atom t4-skill: document the new project-init behaviour

## Goal
Update /root/.agents/skills/project-init/SKILL.md with the four improvements, keeping the file self-contained.

## Roadmap
- [ ] in the arguments section document: `init-flag write` fills `files` automatically and accepts `--timeline`
- [ ] document the per-project AGENTS limit: `.agent/init.json` key `agents_max_lines`, default 120
- [ ] document the new readiness reason `index_missing_rules` from project-init-check
- [ ] in the passport section document that the verifying role saves the passport itself: `codex-role verifier <atom> --write-passport <absolute path>`
- [ ] keep the existing 11-section and command requirements unchanged

## Files
- /root/.agents/skills/project-init/SKILL.md

## Checks
1. `grep -c 'agents_max_lines' /root/.agents/skills/project-init/SKILL.md` -> 1 or more
2. `grep -c 'write-passport' ...` -> 1 or more
3. `grep -c 'index_missing_rules' ...` -> 1 or more
4. `grep -c '^## ' ...` >= 8 (no section lost)

## Prohibitions
Do not change the frontmatter name/version. Do not weaken existing prohibitions. No git commands.

## Fail condition
Any check fails or an existing section disappears.
