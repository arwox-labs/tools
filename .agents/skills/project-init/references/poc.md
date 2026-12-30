# PoC mode

Conditional Proof of Concept for a project whose decision depends on an untested technical hypothesis. Grounded in the variant C decision (designer 171.4, critic 171.5, 2026-12-30).

## Start condition

- Offer a PoC only when a decision (scope, behavior, acceptance or stack choice) depends on an untested technical hypothesis; name the decision that the result will change.
- Both FULL branches (existing and empty project) apply this rule through [Shared FULL intake](../SKILL.md#shared-full-intake).
- Without an untested technical hypothesis that blocks a decision, skip this procedure: no `docs/PoC.md` and no PoC-related edits.

## Procedure

- The project agent creates the local `docs/PoC.md` only when the PoC starts. It records: hypothesis, stack, measurable threshold (disproof criterion), budget, deadline and code fate.
- Keep this procedure in this single reference; never copy it into stack templates or Local rules.

## Exit rules

- At the threshold or limit, record the observed result, an evidence link and the decision on the code: keep, remove, or keep as a limited experimental artifact.
- A positive result closes the technical question only. MVP requires a separate owner decision with a user scenario and acceptance criteria; never start MVP automatically.
- A negative result closes the experiment with a conclusion. An exhausted budget without enough data closes it as indeterminate.
- Repeat only with a new hypothesis or new data and a separate limit.

## Verification and rollback

- Rollback: remove the link in `SKILL.md` and delete this reference.
- Local `docs/PoC.md` exists only for started experiments.
