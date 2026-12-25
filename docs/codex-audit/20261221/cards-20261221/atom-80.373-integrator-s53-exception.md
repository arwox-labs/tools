# Atom 80.373: record owner-approved §53 exception for atom 5d in contract

## Goal
Integrator: create branch codex/80.5d-s53-exception from current GitHub main via API only and open PR that appends to docs/agent-rules/kint/OPERATING-CONTRACT.md under section §53 one paragraph (Russian): «Исключение владельца от 21.12.2026 по решению архитектора 80.372: атом 5d, PR #649, SHA f0e70f1e0058c5a6ea6eb136bb7207f4a8c1e45c, файл src/SyncEngine.php, методы withBookingStatusFields, withKintStatusStage, withInvoiceStage — разрешено изменить до 3 методов в одном атоме; лимит 80 строк и 1 файл сохраняются.» Wait CI pass, capture tied check-runs JSON with head_sha, write artifact with PR number/head/base, full gh pr diff verbatim between markers BEGIN PR DIFF / END PR DIFF, sha256 of diff. No merge, no git push.

## Allowed files
GitHub branch codex/80.5d-s53-exception and its PR; docs/agent-rules/kint/OPERATING-CONTRACT.md change via API only. No tests/secrets.

## Contract
1) Record MAIN, create ref, PUT updated OPERATING-CONTRACT.md base64.
2) Open PR title 'docs(rules): record owner exception §53 for atom 5d'; wait CI; quote check-runs JSON tied to head.
3) Embed verbatim gh pr diff and sha256. Print PR number/head/base. PASS/FAIL.

## Checks
CI success tied head, diff embedded; PASS/FAIL.

## Prohibitions
No git push, no merge, no tests/secrets.

## Fail condition
CI red, missing tied head_sha.

## Roadmap
- [ ] Create branch and PUT contract file
- [ ] Open PR, wait CI, embed diff
