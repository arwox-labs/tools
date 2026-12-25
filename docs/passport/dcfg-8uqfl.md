# dcfg-8uqfl · Independent CE verification

## Specification and design

Apply a shared worker contract to all 13 Codex role mappings. Send the canonical project root and intact task card before the selected role instructions. Preserve model, effort, sandbox, artifact numbering, validator routing, session binding and launch controls.

The launcher builds the shared prompt at the common entry point, so contract edits apply to all roles. The matching sections in `docs/roles/ROLES.md` own role-specific duties. A project root in the prompt lets workers resolve the target's AGENTS rules even when the artifact directory is the child working directory.

Treat the worker contract and card as instructions. CLI sandbox flags, configured roots, launcher gates and host policy govern access. Read-only roles use the artifact directory for `-C`. The passport exception names a single authorized output in the prompt and uses workspace-write. The exact-file limit is an instruction within that sandbox. Stub identity checks establish argument and environment propagation.

## Stages and acceptance

| Stage | Verdict | Evidence and outcome |
| --- | --- | --- |
| 1. Baseline | PASS | Both pre-change explorer stub captures returned 0. Direct identity variables and binding were unset or empty. Bound identity used `OPENCODE=1` and `ses_Dcfg8uqfl` in the fixture environment and the session ID in argv. Neither prompt contained the shared brief. |
| 2. Installed launcher and test | PASS | SHA-256 prefixes `4380b990bf4f` and `987a60773b55` match. `codex-role:32–55,314–350,575–580` has 13 unique mappings, 1 shared prompt and 1 common launch path. Mapping order matches all 13 role headings and the defaults table in `codex-role-test:25–40`. Role controls retain defaults, override restrictions, architect gating, live-check restrictions and verifier-only absolute passport paths. |
| 3. Validator and post-change comparison | PASS | `codex-role:69–75,239–240` resolves the installed sibling `/root/workspaces/tools/bin/roadmap-check` for the snapshot. Both post-change stubs returned 0 with matching identity, model, effort, `-s read-only`, `--ignore-user-config` and the corresponding artifact workdir and configured root. After removing the new brief and normalizing fixture output paths, each prompt matches its baseline, including the card and explorer rules. |
| 4. Regression evidence | PASS | `suite-final.log:1–63` contains 62 PASS assertions, 0 failures and the matching summary. Lines 4 and 27 cover roadmap and validator routing. Lines 28–29 cover verdict rejection. Lines 41–48 cover permission controls and lines 54–62 cover locking and launch rights. The recorded suite was inspected during verification. |
| 5. Local passport | PASS | The verifier writes the English passport to `/root/workspaces/tools/docs/passport/dcfg-8uqfl.md` in authorized write-passport mode. Delivery is local. |

The active duplicate guard keys canonical project, role and card hash and refuses concurrent duplicates with exit 3 (`codex-role:250–268`, static). The suite separately records overlap refusal and disjoint concurrency. The recorded retry test expects exit 3 before a second child launch for the same failed fingerprint and explicitly checks that the refusal does not direct an OpenCode fallback. A fresh task path has its own launch right (`codex-role-test:416–432`).

## Read-only evidence replay

```bash
cd /root/workspaces/projects/.agent-work/dcfg-8uqfl
sha256sum /root/workspaces/tools/bin/{codex-role,codex-role-test}
for p in probe/{baseline,after}/{direct,bound}; do
  printf '%s\n' "$p"
  cat "$p.rc" "$p.identity"
  tr '\0' '\n' < "$p.args" | grep -E '^(-s|read-only|--ignore-user-config|sandbox_workspace_write.writable_roots=|Worker contract:|Project root:|Task:|/root/.*/out/)'
done
awk '/^PASS /{p++} /^FAIL/{f++} END{printf "Assertions: %d passed, %d failed\n",p,f}' suite-final.log
tail -n 1 suite-final.log
```

Static mapping covers 13 entries. Runtime evidence is limited to synthetic explorer probes and the recorded stub suite. Live role sessions, live OpenCode, model compliance and token savings were outside scope. No public upload or Git operation occurred.

For rollback, reverse only this atom's shared-prompt and corresponding test edits from the current files. Preserve pre-existing unrelated lock edits and verify the resulting diff before any later delivery. The passport is the verifier's sole change and can be removed separately through the authorized deletion procedure.

PASSPORT: PASS
