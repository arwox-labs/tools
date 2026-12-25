# Atom 80.93: critic safety review of 80.91 policy exception

## Goal
Review the atom 80.91 change in /tmp/opencode/kint-b24-lego/bin/check.sh (2 product PHP files, allowlisted destination, <=800 changed lines per file) for bypass risks and confirm default gates and tests policy (line 63) are unchanged.

## Allowed files
Read-only /tmp/opencode/kint-b24-lego/bin/check.sh and audit artifact 07-builder-atom-80.91-builder-policy-exception.md. Write only own artifact in /root/workspaces/tools/docs/codex-audit/20261221/. No edits, no tests, no GitHub/service/DB/network, no secrets.

## Contract
1) Quote the changed gate lines and verify default 1-file/80-line rules still apply when the exception does not match.
2) Identify any bypass: allowlist path trust level, base vs head allowlist, symlinks, non-PHP files, size limits.
3) State PASS only if exception is narrow and cannot be abused; else FAIL with exact defect.

## Checks
Quoted lines; explicit PASS/FAIL.

## Prohibitions
No edits outside artifact, no tests/services/network, no secrets.

## Fail condition
Unquoted gate or missing risk findings.

## Roadmap
- [ ] Quote and inspect changed gate logic
- [ ] Report risks and PASS/FAIL
