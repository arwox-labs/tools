# Atom 80.206: resolve 5a enum cheap-skip and 5d shared status owner

## Goal
Designer: on main 298d4e3 (/tmp/opencode/kint-fresh), resolve two open decisions from artifact 80.190: (a) 5a how payment enum field is added when dictionary available and retried when unavailable without breaking cheap-skip (FieldMapper::paymentStatus exists at M:306; SyncEngine payment projection ~5695); (b) 5d shared status owner interface that lets invoice route reuse stage/booked enum decision without second payment-enum write and keeps no STAGE_ID for unknown booking. Give concrete minimal implementation plan per atom with exact anchors, changed-line estimates <=80, and exact call signatures/constructor changes; flag if not feasible within policy.

## Allowed files
Read-only /tmp/opencode/kint-fresh/**, artifacts 80.190, 80.78, 80.134, docs/plans/20261214-syncengine-split.md. Print report; no edits, no tests, no network, no secrets.

## Contract
1) Quote anchors for withKintStatusStage, withInvoiceStage, payment projection, statusEnumId.
2) Decide 5a behavior with edge cases (dictionary unavailable, cheap-skip, repeat); decide 5d interface and exact diff outline.
3) State cleanup: 2 distinct decisions; PASS/FAIL for completeness.

## Checks
Quoted anchors; decisions and diff outlines; PASS/FAIL.

## Prohibitions
No edits, no tests, no network, no secrets.

## Fail condition
Unresolved ambiguity or missing anchors.

## Roadmap
- [ ] Quote status/payment projection anchors
- [ ] Output decisions and exact patch outlines
