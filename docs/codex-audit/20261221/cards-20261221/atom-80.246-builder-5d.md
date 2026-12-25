# Atom 80.246: apply atoms 5d.1-5d.3 (shared booking status owner)

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (current main with 4o and 5b+5c merged) implement atom 5d per artifact 04-designer-atom-80.206-designer-5ad-interface.md lines 46-67. Convert remaining applyStatusEnums() into `private function withBookingStatusFields(array $fields, string $status, float $invoiced, ?float $paid, bool $creatingDeal, bool $includeBookingEnum): array`; use it from withKintStatusStage and withInvoiceStage. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifacts 04-designer-atom-80.206-designer-5ad-interface.md, 06-analyst-atom-80.190-analyst-5a-5d-spec.md.

## Contract
1) Quote fresh anchors and confirm applyStatusEnums signature after 5bc.
2) 5d.1: inside withBookingStatusFields for known status or creating call FieldMapper::stageForBooking($status, $invoiced, $paid, $this->closeOnPaid()); for UNKNOWN on existing deal unset STAGE_ID from outgoing fields; when $includeBookingEnum allow only $this->statusEnumId(FieldMapper::KINT_STATUS_ENUM_FIELD, $status); on unavailable id keep independently computed stage.
3) 5d.2: in withKintStatusStage keep reading/cache/source-error handling and 5c booking dictionary error registration; after retry deferral calculation call withBookingStatusFields($fields, (string)$ticket, $invoiced, $paidTotal, $creatingDeal, !$retryDeferred); early exits for skipped bulk-ref and frozen shadow stay before the call.
4) 5d.3: in withInvoiceStage keep CANCELED/NO_PAYMENT/WON/LOSE checks before status read; after successful read return withBookingStatusFields($fields, $status, $total, $paid, creatingDeal: false, includeBookingEnum: true); on read exception log warning and return independent invoice fields; delete local stage calculation and both local enum lookups. Keep external withInvoiceStage signature/call unchanged.
5) php -l src/SyncEngine.php exit 0; git diff --numstat HEAD <=80 changed lines, only this file; quote full diff. State actual numstat; minor count deviation from plan is acceptable if diff is minimal. PASS/FAIL.

## Checks
php -l; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, missing behavior.

## Roadmap
- [ ] Quote anchors and implement withBookingStatusFields with callers
- [ ] Verify php -l and numstat <=80
