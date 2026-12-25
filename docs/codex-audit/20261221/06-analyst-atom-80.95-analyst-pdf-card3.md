# Atom 80.95 — analyst PDF card 3 reconciliation interface evidence

## Findings

- **Timeline comment reads exist and are allowlisted.** [B24Client.php](/tmp/opencode/kint-b24-lego/src/B24Client.php:29) lists both `crm.timeline.comment.get` and `crm.timeline.comment.list` as shadow read methods. Lines 91–105 identify allowlisted methods as reads; lines 421–423 reject methods outside the allowlist in batch.
- **The existing list query does not request attachment data.** [CrmLookup.php](/tmp/opencode/kint-b24-lego/src/CrmLookup.php:27) calls `crm.timeline.comment.list`, filtering by deal and selecting only `['ID', 'COMMENT']` (lines 30–34). [TimelineComments.php](/tmp/opencode/kint-b24-lego/src/TimelineComments.php:16) pages through those rows and matches normalized comment text (lines 19–25, 35–40). [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5362) uses this helper for comment existence.
- **The PDF is attached on the write path, but successful response evidence is not an attachment check.** [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5491) queues `crm.timeline.comment.add` with `FILES` at line 5495. When the batch result is considered successful, `finishCommentEvent` stores `sent`; with a returned comment ID, it stores `attached` (lines 5407–5411). On a failed or missing result it stores `pending` (lines 5415–5417, 6238–6244). The read path above does not verify that a file is present on that comment.
- **KINT provides a read path to retrieve the source PDF, not verify its B24 attachment.** [KintClient.php](/tmp/opencode/kint-b24-lego/src/KintClient.php:45) exposes GET requests. [SyncEngine.php](/tmp/opencode/kint-b24-lego/src/SyncEngine.php:5469) fetches the invoice print form as PDF/Base64, then validates the decoded PDF (lines 5470–5485).

## Availability verdict

**No concrete attachment check is available in the existing code.** There is an allowed B24 `crm.timeline.comment.get` method, but the inspected source has no call to it; the existing comment-list query selects only `ID` and `COMMENT`. Thus the current read usage can confirm a matching comment, but not that its PDF attachment exists after restart. KINT’s existing read retrieves the source PDF and does not establish B24 attachment state.

**Card 3 requires an architect decision on the reconciliation interface.** Minimum evidence for that decision:

1. Which allowed B24 read method and parameters identify the specific timeline comment after restart.
2. Whether its response exposes attachment evidence, and the exact field/shape to inspect.
3. What uniquely correlates the expected PDF to the attachment (for example, file ID or filename plus another stable identifier).
4. How missing, incomplete, or failed lookup results distinguish “not attached” from “unknown,” so the pending state is only cleared on positive attachment evidence.

PASS
