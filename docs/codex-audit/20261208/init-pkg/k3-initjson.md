# Atom k3-initjson: .agent/init.json for kint-b24

## Confirmation
Владелец подтвердил 2026-12-08 «давай запускай режим записи»; пункт 77 закрыт, пункт 85 — исполнять.

## Goal
Create /root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent/init.json with the contract fields.

## Roadmap
- [ ] compute hash: sha256 of concatenated contents of autoload.php and bin/sync.php
- [ ] run tools/bin/init-flag write . --contract 1 --stack php --skills '<json>' --hash <sha>
- [ ] set the files field to ["AGENTS.md","docs/architecture.md"] (preserve other fields)
- [ ] run tools/bin/init-flag check . and print STATE

## Files
- /root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent/init.json

## Contract
skills: ["neversight/php-pro","comeonoliver/php-testing"] (both PASS from skill-add search 2026-12-08). Fields required by the contract: contract "1", hash (sha256 hex), stack ["php"], version 1, files (two paths), skills (list), init_at (ISO-8601), by "codex-role builder gpt-6-luna". Keep any extra field the tool writes (contract_sha).

## Checks
1. `python3 -m json.tool /root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent/init.json >/dev/null` -> exit 0
2. `tools/bin/init-flag check .` -> STATE is not missing
3. `grep -c 'docs/architecture.md' /root/workspaces/projects/clients/sanatory-avto/kint-b24/.agent/init.json` -> 1

## Prohibitions
Do not modify any other file. Do not run git commands. Do not put secrets in the file.

## Fail condition
Any check fails or a field is missing.
