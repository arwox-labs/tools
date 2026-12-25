# Atom 80.69 — baseline report

**PASS**

All requested baseline facts were collected from the project. No tests, services, network, or database actions were run. No files were written.

## 1. SyncEngine line count

Command: `wc -l src/SyncEngine.php`

```text
6305 src/SyncEngine.php
```

Source: `src/SyncEngine.php`.

## 2. SyncEngine baseline entries

Verbatim output of `grep -n "SyncEngine" bin/codesize-baseline.tsv`:

```text
65:src/SyncEngine.php  CyclomaticComplexity      The method admittedNewDealFields() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
66:src/SyncEngine.php  CyclomaticComplexity      The method applyCompanyContacts() has a Cyclomatic Complexity of 11. The configured cyclomatic complexity threshold is 10.
67:src/SyncEngine.php  CyclomaticComplexity      The method attachInvoicePdf() has a Cyclomatic Complexity of 18. The configured cyclomatic complexity threshold is 10.
68:src/SyncEngine.php  CyclomaticComplexity      The method bookingHasCommunication() has a Cyclomatic Complexity of 24. The configured cyclomatic complexity threshold is 10.
69:src/SyncEngine.php  CyclomaticComplexity      The method commentPaymentsForBooking() has a Cyclomatic Complexity of 20. The configured cyclomatic complexity threshold is 10.
70:src/SyncEngine.php  CyclomaticComplexity      The method createDeal() has a Cyclomatic Complexity of 25. The configured cyclomatic complexity threshold is 10.
71:src/SyncEngine.php  CyclomaticComplexity      The method drainOutbox() has a Cyclomatic Complexity of 42. The configured cyclomatic complexity threshold is 10.
72:src/SyncEngine.php  CyclomaticComplexity      The method exactCompanyId() has a Cyclomatic Complexity of 23. The configured cyclomatic complexity threshold is 10.
73:src/SyncEngine.php  CyclomaticComplexity      The method fetchBookingByNumberWide() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
74:src/SyncEngine.php  CyclomaticComplexity      The method fetchBookings() has a Cyclomatic Complexity of 20. The configured cyclomatic complexity threshold is 10.
75:src/SyncEngine.php  CyclomaticComplexity      The method flushBatches() has a Cyclomatic Complexity of 36. The configured cyclomatic complexity threshold is 10.
76:src/SyncEngine.php  CyclomaticComplexity      The method guestLookupResult() has a Cyclomatic Complexity of 13. The configured cyclomatic complexity threshold is 10.
77:src/SyncEngine.php  CyclomaticComplexity      The method hasCurrentContactProof() has a Cyclomatic Complexity of 38. The configured cyclomatic complexity threshold is 10.
78:src/SyncEngine.php  CyclomaticComplexity      The method independentCounterpartyAdmission() has a Cyclomatic Complexity of 15. The configured cyclomatic complexity threshold is 10.
79:src/SyncEngine.php  CyclomaticComplexity      The method independentDealAdmission() has a Cyclomatic Complexity of 16. The configured cyclomatic complexity threshold is 10.
80:src/SyncEngine.php  CyclomaticComplexity      The method personCardRefusal() has a Cyclomatic Complexity of 15. The configured cyclomatic complexity threshold is 10.
81:src/SyncEngine.php  CyclomaticComplexity      The method prepareBulkDealUpdate() has a Cyclomatic Complexity of 26. The configured cyclomatic complexity threshold is 10.
82:src/SyncEngine.php  CyclomaticComplexity      The method processBooking() has a Cyclomatic Complexity of 62. The configured cyclomatic complexity threshold is 10.
83:src/SyncEngine.php  CyclomaticComplexity      The method processGuestCardsForBooking() has a Cyclomatic Complexity of 29. The configured cyclomatic complexity threshold is 10.
84:src/SyncEngine.php  CyclomaticComplexity      The method processInvoicesForBooking() has a Cyclomatic Complexity of 34. The configured cyclomatic complexity threshold is 10.
85:src/SyncEngine.php  CyclomaticComplexity      The method processPaymentsForBooking() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
86:src/SyncEngine.php  CyclomaticComplexity      The method projectDealGuests() has a Cyclomatic Complexity of 37. The configured cyclomatic complexity threshold is 10.
87:src/SyncEngine.php  CyclomaticComplexity      The method provedCompanyDealFields() has a Cyclomatic Complexity of 12. The configured cyclomatic complexity threshold is 10.
88:src/SyncEngine.php  CyclomaticComplexity      The method rankDocumentGuests() has a Cyclomatic Complexity of 11. The configured cyclomatic complexity threshold is 10.
89:src/SyncEngine.php  CyclomaticComplexity      The method readBookingStatusRows() has a Cyclomatic Complexity of 12. The configured cyclomatic complexity threshold is 10.
90:src/SyncEngine.php  CyclomaticComplexity      The method rebuildSearchDocs() has a Cyclomatic Complexity of 22. The configured cyclomatic complexity threshold is 10.
91:src/SyncEngine.php  CyclomaticComplexity      The method reconcileRegistryDeal() has a Cyclomatic Complexity of 41. The configured cyclomatic complexity threshold is 10.
92:src/SyncEngine.php  CyclomaticComplexity      The method refreshMappedInvoices() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
93:src/SyncEngine.php  CyclomaticComplexity      The method refreshRegistryBookings() has a Cyclomatic Complexity of 38. The configured cyclomatic complexity threshold is 10.
94:src/SyncEngine.php  CyclomaticComplexity      The method registryDealMatches() has a Cyclomatic Complexity of 13. The configured cyclomatic complexity threshold is 10.
95:src/SyncEngine.php  CyclomaticComplexity      The method relatedPersonCommunication() has a Cyclomatic Complexity of 13. The configured cyclomatic complexity threshold is 10.
96:src/SyncEngine.php  CyclomaticComplexity      The method resolveBookingContacts() has a Cyclomatic Complexity of 56. The configured cyclomatic complexity threshold is 10.
97:src/SyncEngine.php  CyclomaticComplexity      The method resolveBookingCounterparty() has a Cyclomatic Complexity of 72. The configured cyclomatic complexity threshold is 10.
98:src/SyncEngine.php  CyclomaticComplexity      The method resolveGuestContact() has a Cyclomatic Complexity of 22. The configured cyclomatic complexity threshold is 10.
99:src/SyncEngine.php  CyclomaticComplexity      The method resolvePersonContact() has a Cyclomatic Complexity of 67. The configured cyclomatic complexity threshold is 10.
100:src/SyncEngine.php  CyclomaticComplexity      The method selectDealContact() has a Cyclomatic Complexity of 11. The configured cyclomatic complexity threshold is 10.
101:src/SyncEngine.php  CyclomaticComplexity      The method sendBulkDealUpdates() has a Cyclomatic Complexity of 18. The configured cyclomatic complexity threshold is 10.
102:src/SyncEngine.php  CyclomaticComplexity      The method syncBooking() has a Cyclomatic Complexity of 15. The configured cyclomatic complexity threshold is 10.
103:src/SyncEngine.php  CyclomaticComplexity      The method syncBookings() has a Cyclomatic Complexity of 142. The configured cyclomatic complexity threshold is 10.
104:src/SyncEngine.php  CyclomaticComplexity      The method syncDealProductRows() has a Cyclomatic Complexity of 11. The configured cyclomatic complexity threshold is 10.
105:src/SyncEngine.php  CyclomaticComplexity      The method tightBookingSelection() has a Cyclomatic Complexity of 25. The configured cyclomatic complexity threshold is 10.
106:src/SyncEngine.php  CyclomaticComplexity      The method waitingBookingDeferred() has a Cyclomatic Complexity of 14. The configured cyclomatic complexity threshold is 10.
107:src/SyncEngine.php  CyclomaticComplexity      The method withKintStatusStage() has a Cyclomatic Complexity of 24. The configured cyclomatic complexity threshold is 10.
108:src/SyncEngine.php  ExcessiveClassComplexity  The class SyncEngine has an overall complexity of 1765 which is very high. The configured complexity threshold is 50.
109:src/SyncEngine.php  ExcessiveClassLength      The class SyncEngine has 6110 lines of code. Current threshold is 1000. Avoid really long classes.
110:src/SyncEngine.php  ExcessiveMethodLength     The method attachInvoicePdf() has 105 lines of code. Current threshold is set to 100. Avoid really long methods.
111:src/SyncEngine.php  ExcessiveMethodLength     The method drainOutbox() has 152 lines of code. Current threshold is set to 100. Avoid really long methods.
112:src/SyncEngine.php  ExcessiveMethodLength     The method flushBatches() has 115 lines of code. Current threshold is set to 100. Avoid really long methods.
113:src/SyncEngine.php  ExcessiveMethodLength     The method processBooking() has 156 lines of code. Current threshold is set to 100. Avoid really long methods.
114:src/SyncEngine.php  ExcessiveMethodLength     The method processGuestCardsForBooking() has 135 lines of code. Current threshold is set to 100. Avoid really long methods.
115:src/SyncEngine.php  ExcessiveMethodLength     The method processInvoicesForBooking() has 141 lines of code. Current threshold is set to 100. Avoid really long methods.
116:src/SyncEngine.php  ExcessiveMethodLength     The method rebuildSearchDocs() has 108 lines of code. Current threshold is set to 100. Avoid really long methods.
117:src/SyncEngine.php  ExcessiveMethodLength     The method reconcileRegistryDeal() has 108 lines of code. Current threshold is set to 100. Avoid really long methods.
118:src/SyncEngine.php  ExcessiveMethodLength     The method resolveBookingContacts() has 143 lines of code. Current threshold is set to 100. Avoid really long methods.
119:src/SyncEngine.php  ExcessiveMethodLength     The method resolveBookingCounterparty() has 178 lines of code. Current threshold is set to 100. Avoid really long methods.
120:src/SyncEngine.php  ExcessiveMethodLength     The method resolvePersonContact() has 182 lines of code. Current threshold is set to 100. Avoid really long methods.
121:src/SyncEngine.php  ExcessiveMethodLength     The method syncBookings() has 384 lines of code. Current threshold is set to 100. Avoid really long methods.
122:src/SyncEngine.php  NPathComplexity           The method admittedNewDealFields() has an NPath complexity of 267. The configured NPath complexity threshold is 200.
123:src/SyncEngine.php  NPathComplexity           The method attachInvoicePdf() has an NPath complexity of 2262. The configured NPath complexity threshold is 200.
124:src/SyncEngine.php  NPathComplexity           The method bookingHasCommunication() has an NPath complexity of 3872. The configured NPath complexity threshold is 200.
125:src/SyncEngine.php  NPathComplexity           The method commentPaymentsForBooking() has an NPath complexity of 2021. The configured NPath complexity threshold is 200.
126:src/SyncEngine.php  NPathComplexity           The method createDeal() has an NPath complexity of 224000. The configured NPath complexity threshold is 200.
127:src/SyncEngine.php  NPathComplexity           The method drainOutbox() has an NPath complexity of 129669632. The configured NPath complexity threshold is 200.
128:src/SyncEngine.php  NPathComplexity           The method exactCompanyId() has an NPath complexity of 29440. The configured NPath complexity threshold is 200.
129:src/SyncEngine.php  NPathComplexity           The method fetchBookingByNumberWide() has an NPath complexity of 684. The configured NPath complexity threshold is 200.
130:src/SyncEngine.php  NPathComplexity           The method fetchBookings() has an NPath complexity of 22624. The configured NPath complexity threshold is 200.
131:src/SyncEngine.php  NPathComplexity           The method flushBatches() has an NPath complexity of 1296300. The configured NPath complexity threshold is 200.
132:src/SyncEngine.php  NPathComplexity           The method hasCurrentContactProof() has an NPath complexity of 8921088. The configured NPath complexity threshold is 200.
133:src/SyncEngine.php  NPathComplexity           The method independentCounterpartyAdmission() has an NPath complexity of 480. The configured NPath complexity threshold is 200.
134:src/SyncEngine.php  NPathComplexity           The method independentDealAdmission() has an NPath complexity of 740. The configured NPath complexity threshold is 200.
135:src/SyncEngine.php  NPathComplexity           The method personCardRefusal() has an NPath complexity of 480. The configured NPath complexity threshold is 200.
136:src/SyncEngine.php  NPathComplexity           The method prepareBulkDealUpdate() has an NPath complexity of 145152. The configured NPath complexity threshold is 200.
137:src/SyncEngine.php  NPathComplexity           The method processBooking() has an NPath complexity of 4299816960. The configured NPath complexity threshold is 200.
138:src/SyncEngine.php  NPathComplexity           The method processGuestCardsForBooking() has an NPath complexity of 7299360. The configured NPath complexity threshold is 200.
139:src/SyncEngine.php  NPathComplexity           The method processInvoicesForBooking() has an NPath complexity of 165150720. The configured NPath complexity threshold is 200.
140:src/SyncEngine.php  NPathComplexity           The method processPaymentsForBooking() has an NPath complexity of 2304. The configured NPath complexity threshold is 200.
141:src/SyncEngine.php  NPathComplexity           The method projectDealGuests() has an NPath complexity of 97920. The configured NPath complexity threshold is 200.
142:src/SyncEngine.php  NPathComplexity           The method provedCompanyDealFields() has an NPath complexity of 240. The configured NPath complexity threshold is 200.
143:src/SyncEngine.php  NPathComplexity           The method rebuildSearchDocs() has an NPath complexity of 5626. The configured NPath complexity threshold is 200.
144:src/SyncEngine.php  NPathComplexity           The method reconcileRegistryDeal() has an NPath complexity of 43057184. The configured NPath complexity threshold is 200.
145:src/SyncEngine.php  NPathComplexity           The method refreshRegistryBookings() has an NPath complexity of 529320. The configured NPath complexity threshold is 200.
146:src/SyncEngine.php  NPathComplexity           The method relatedPersonCommunication() has an NPath complexity of 216. The configured NPath complexity threshold is 200.
147:src/SyncEngine.php  NPathComplexity           The method resolveBookingContacts() has an NPath complexity of 111283632. The configured NPath complexity threshold is 200.
148:src/SyncEngine.php  NPathComplexity           The method resolveBookingCounterparty() has an NPath complexity of 3131301888. The configured NPath complexity threshold is 200.
149:src/SyncEngine.php  NPathComplexity           The method resolveGuestContact() has an NPath complexity of 4032. The configured NPath complexity threshold is 200.
150:src/SyncEngine.php  NPathComplexity           The method resolvePersonContact() has an NPath complexity of 42577920007. The configured NPath complexity threshold is 200.
151:src/SyncEngine.php  NPathComplexity           The method sendBulkDealUpdates() has an NPath complexity of 8082. The configured NPath complexity threshold is 200.
152:src/SyncEngine.php  NPathComplexity           The method syncBooking() has an NPath complexity of 1664. The configured NPath complexity threshold is 200.
153:src/SyncEngine.php  NPathComplexity           The method syncBookings() has an NPath complexity of 9223372036854775807. The configured NPath complexity threshold is 200.
154:src/SyncEngine.php  NPathComplexity           The method tightBookingSelection() has an NPath complexity of 54040. The configured NPath complexity threshold is 200.
155:src/SyncEngine.php  NPathComplexity           The method waitingBookingDeferred() has an NPath complexity of 216. The configured NPath complexity threshold is 200.
156:src/SyncEngine.php  NPathComplexity           The method withKintStatusStage() has an NPath complexity of 128304. The configured NPath complexity threshold is 200.
157:src/SyncEngine.php  TooManyFields             The class SyncEngine has 35 fields. Consider redesigning SyncEngine to keep the number of fields at 15 or less.
158:src/SyncEngine.php  TooManyMethods            The class SyncEngine has 170 non-getter- and setter-methods. Consider refactoring SyncEngine to keep number of methods at 25 or less.
159:src/SyncEngine.php  TooManyPublicMethods      The class SyncEngine has 11 public methods. Consider refactoring SyncEngine to keep number of public methods at 10 or less.
```

Gate references: [bin/check.sh](/tmp/opencode/kint-b24-lego/bin/check.sh:297) sets `CODESIZE_BASELINE="$ROOT/bin/codesize-baseline.tsv"`; lines 299–305 check that the file exists and begin the per-file PHPMD comparison. The acceptance plan says the baseline must not grow and the final `SyncEngine.php` target is at most 1500 lines ([docs/plans/20261214-syncengine-split.md](/tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md:65)).

## 3. `Closure::bind` matches

Verbatim output of `grep -rn "Closure::bind" src bin`:

```text
bin/sync.php:338:            $readMappedRefs = \Closure::bind(
bin/sync.php:416:    $fetchBookings = \Closure::bind(
bin/sync.php:442:    $syncNumberedMappings = \Closure::bind(
```

The plan requires 0 such bypasses in `src/` and `bin/` ([docs/plans/20261214-syncengine-split.md](/tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md:104)). Current search finds 3, all in `bin/sync.php`.

## 4. Acceptance checks and declared commands

The plan’s final acceptance sentence is: “Финал — `wc -l src/SyncEngine.php` ≤1500, baseline без роста, подтверждённый паритет и отсутствие дублирующих реализаций.” Source: [docs/plans/20261214-syncengine-split.md](/tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md:65).

It also requires checks covering both entry points, call ordering, Store state, repeated ticks, and partial errors, followed by `bash bin/check.sh --code` (plan lines 180–182). Its listed integrated command is:

```text
php tests/test_sync.php && php tests/test_b24.php && bash bin/check.sh --code
```

Source: [docs/plans/20261214-syncengine-split.md](/tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md:213). This command was **not run**.

`bin/check.sh` declares these usage forms at lines 5–7:

```text
Usage:
    bash bin/check.sh
    bash bin/check.sh --policy BASE_SHA
```

The plan’s example policy command is `bash bin/check.sh --policy $(git rev-parse origin/main)` ([docs/plans/20261214-syncengine-split.md](/tmp/opencode/kint-b24-lego/docs/plans/20261214-syncengine-split.md:65)). For PHP files, the gate calls `php -l "$file"` in its policy validation (bin/check.sh:69–70) and runs `php -l` on every discovered PHP file in the main gate (bin/check.sh:245–253).

Project policy rejects test-file or `tests/` changes in policy mode. Exact diagnostic at `bin/check.sh:64`:

```text
POLICY: test files or tests/ changes are forbidden
```

This restriction was respected; no custom tests were created, changed, or run.

## 5. Duplicate-check tool availability

The read-only search `find bin -maxdepth 1 -type f -iname '*duplic*' -print` produced no output; no dedicated duplicates-check tool was found in `bin/`. The plan requires no duplicate implementations, but this pass did not run a separate duplicate-implementation check.
