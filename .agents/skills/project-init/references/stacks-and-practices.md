## Stacks with a template

- PHP: `templates/agents-php.md`
- Python: `templates/agents-python.md`

No stack-specific template exists for Go, JavaScript, TypeScript, React, Angular, Vue, Rust, SQL, or MongoDB. For these stacks, use the generic project `AGENTS.md` template and research the stack. If no generic template file is supplied, use the generic structure of project facts described below.

## Ready solutions before new code

Before writing any code, check for an installed dependency that meets the need. Then search for a ready package or official template. Cite the chosen solution's name, version, and source. Search routes include `tavily` MCP, `context7` MCP, and `websearch`. Mark any claim without a fetched source `UNVERIFIED`.

[`AGENTS.md` rule 22](/root/.config/opencode/AGENTS.md:33)

> 22. Ready solutions first (owner 06.12, HARD): before writing code, search for a ready package, template, generator or official admin panel; take it, customize 2-3 files, record source and version in the project passport. Write from scratch only when nothing fits or the whole thing is under 500 lines and 5 files. The init passport lists what was taken ready and what was changed.

## Anti-fabrication

[`AF-7C29`](/root/workspaces/projects/docs/agent-rules/global/anti-fabrication.md:5)

> TRUTH: Facts come only from your own tool calls, file reads, or command output in this session; anything else is UNVERIFIED.

1. Never invent file paths.
2. Never invent command output.
3. Never invent numbers.
4. Never invent API names.
5. Never say "done" without a fresh check.

Support every claim with a `path:line` citation or verbatim command output.

## No duplication of global rules

The project `AGENTS.md` may only add project facts such as stack, commands, paths, and environments. It must not restate a global rule. If there is a conflict, the global rule wins. Remove the duplicate line from the project `AGENTS.md`.
