# Atom 80.269: apply atoms 5d.1-5d.3 (shared booking status owner)

## Goal
Builder: in /tmp/opencode/kint-fresh/src/SyncEngine.php (clean main with 5b+5c merged) implement atom 5d per /root/workspaces/tools/docs/codex-audit/20261221/04-designer-atom-80.206-designer-5ad-interface.md lines 46-67. Convert remaining applyStatusEnums() into `private function withBookingStatusFields(array $fields, string $status, float $invoiced, ?float $paid, bool $creatingDeal, bool $includeBookingEnum): array` and call it from withKintStatusStage and withInvoiceStage. Locate anchors by grep. No commit/push.

## Allowed files
Only /tmp/opencode/kint-fresh/src/SyncEngine.php; read-only artifacts 04-designer-atom-80.206-designer-5ad-interface.md, 06-analyst-atom-80.190-analyst-5a-5d-spec.md in /root/workspaces/tools/docs/codex-audit/20261221/.

## Contract
1) Quote fresh anchors and the current applyStatusEnums signature.
2) 5d.1: withBookingStatusFields computes stage via FieldMapper::stageForBooking($status, $invoiced, $paid, $this->closeOnPaid()) for known status or creating; for UNKNOWN on existing deal exclude STAGE_ID from outgoing fields; when $includeBookingEnum allow only $this->statusEnumId(FieldMapper::KINT_STATUS_ENUM_FIELD, $status); if unavailable keep computed stage.
3) 5d.2: withKintStatusStage keeps reading/cache/source-error handling and 5c booking dictionary error registration; after retry deferral calculation calls withBookingStatusFields($fields, (string)$ticket, $invoiced, $paidTotal, $creatingDeal, !$retryDeferred); early exits stay before call.
4) 5d.3: withInvoiceStage keeps CANCELED/NO_PAYMENT/WON/LOSE checks before status read; after successful read returns withBookingStatusFields($fields, $status, $total, $paid, creatingDeal: false, includeBookingEnum: true); on read exception warn and return independent invoice fields; delete local stage calc and both local enum lookups; external signature unchanged.
5) php -l src/SyncEngine.php exit 0; git diff --numstat HEAD <=80 changed lines only this file; quote full diff; state actual numstat. PASS/FAIL.

## Checks
php -l; numstat <=80; diff quoted; PASS/FAIL.

## Prohibitions
No other files, no tests, no network, no commit/push, no secrets.

## Fail condition
Syntax error, >80 lines, unrelated change, missing behavior.

## Roadmap
- [ ] Quote anchors and implement withBookingStatusFields with callers
- [ ] Verify php -l and numstat <=80
