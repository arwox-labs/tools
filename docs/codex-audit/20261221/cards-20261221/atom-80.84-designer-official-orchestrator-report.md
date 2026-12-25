# Atom 80.84: official orchestrator report from Astra designer

## Goal
Produce the official orchestrator/architect answer (designer role, gpt-6.2-astra) to the owner: verified roadmap of concrete actions, number of remaining tasks, and time remaining for docs/plans/20261214-syncengine-split.md, applying 5 Whys to the slow progress, proposing 10 best acceleration options with a recommendation, and an architectural decision on stage 2 isolation and stage 8 shrink feasibility under bin/check.sh policy.

## Allowed files
Read-only: /tmp/opencode/kint-b24-lego/** and /root/workspaces/tools/docs/codex-audit/20261221/** including any finished artifacts 80.78 and 80.75-80.83. Write only own artifact under /root/workspaces/tools/docs/codex-audit/20261221/. No code edits, no tests, no GitHub/service/DB/network actions, no secrets.

## Contract
1) Use only verified file/artifact facts; state current SyncEngine.php line count verbatim and compute remaining lines to <=1500; compute minimum PR count under bin/check.sh line limit (cite exact line); use measured cycle seconds from artifacts 80.57/80.62/80.63 (elapsed values) and merge timestamps from 80.56/80.63 to give lower-bound and realistic time ranges.
2) List remaining tasks by stage with counts (stage 2, 4, 5, 6, 7, 8, final verification) and, for each: concrete next action, files, dependencies, blockers.
3) 5 Whys: why completion has not advanced faster, grounded in session artifacts (not speculation); label hypotheses.
4) 10 options to accelerate within existing limits, each with feasibility, effect on time, risk, and required authorization; put the recommended option first.
5) Architectural decision: stage 2 isolation based on 80.70 evidence; whether <=1500 lines is achievable under current policy or needs amendment; if amendment needed, state exact change and its owner-authority requirement.
6) End with a one-paragraph official verdict (PASS/FAIL of the plan as currently constrained, recommended path, and verified time range).

## Checks
Line count, limit lines, cycle seconds quoted verbatim from artifacts; task counts match artifacts; 10 numbered options; 5 Whys with evidence; recommendation explicit.

## Prohibitions
No edits outside artifact, no tests created/modified/run, no GitHub/service/DB/network actions, no secrets, no unverified claims as facts.

## Fail condition
Missing time figures, fewer than 10 options, fewer than 5 Whys, unverified numbers presented as facts, or missing recommendation.

## Roadmap
- [ ] Gather verified facts, task counts and time figures from artifacts
- [ ] Write 5 Whys, 10 acceleration options and official verdict
