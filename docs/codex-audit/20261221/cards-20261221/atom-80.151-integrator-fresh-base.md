# Atom 80.151: create clean base tree at latest main

## Goal
Integrator: create isolated clean tree /tmp/opencode/kint-fresh from GitHub arwoxbx24/kint-b24 main SHA 20daafaa2e14486fd736c0399b96a11d3411b22e (PR #628 merged), verify HEAD matches, working tree clean, and record baseline: wc -l src/SyncEngine.php, grep Closure::bind in src bin, ProductRowWriter existence, allowlist content. Do not modify main project or clone /tmp/opencode/kint-b24-lego.

## Allowed files
Create only /tmp/opencode/kint-fresh (git clone or worktree from GitHub origin). Read repo files; no commits/pushes/branches on remote, no DB/PM2/Bitrix24, no secrets, no tests.

## Contract
1) If /tmp/opencode/kint-fresh exists non-clean, stop and report (do not delete without authorization).
2) `git clone --no-checkout` or fetch; checkout exact SHA 20daafaa2e14486fd736c0399b96a11d3411b22e; verify `git rev-parse HEAD`, `git status --porcelain` empty.
3) Quote wc -l src/SyncEngine.php, `grep -rn 'Closure::bind' src bin`, cat bin/codesize-transfer-allowlist.txt, ls src/ProductRowWriter.php.
4) Print remote main SHA confirmation.

## Checks
Quoted HEAD sha, empty status, measurements.

## Prohibitions
No remote writes, no force, no deletion, no secrets, no service/DB/tests.

## Fail condition
Wrong SHA, dirty tree, missing outputs.

## Roadmap
- [ ] Clone/fetch and checkout exact main SHA
- [ ] Verify clean state and print baseline measurements
