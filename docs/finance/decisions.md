# Finance decisions

| Decision | State | Evidence / next action |
| --- | --- | --- |
| Existing stack and separate finance domain | Accepted for build | Supplied finance requirements; reuse repository stack |
| PKR only, accrual double entry, one posting engine | Accepted for build | No foreign currency or money transfer execution |
| Current company currency scope | Proceed with existing PKR-only setup — 17 December 2026 | User instruction after the currency question; remaining company policies and overall review stay pending |
| Work across milestones | Previously explicitly authorized by Talha | Direct user instruction supersedes document's default daily approval rhythm; no fabricated daily effort |
| Intended Finance Owner | Confirmed: zablerkhanahmad@gmail.com | Talha explicitly selected this existing account on 11 November; resolve and validate immutable ACTIVE SUPER_ADMIN Person ID during controlled setup, never use email alone as a grant |
| Actual finance ownership/grants in hosted database | Not configured | No live grant or migration is created by owner identification |
| Finance feature flag | Disabled by default | FINANCE_ENABLED=false; no grants backfilled |
| Owner transfer/recovery/last-owner guards | Implemented and locally verified F04 | Dedicated audited flows, database guards, password plus hosted fresh TOTP; actual live setup remains pending |
| Fiscal year and cutover date | Pending company/accountant | Do not assume January or import opening balances |
| Revenue/deferred recognition and account mappings | Pending company/accountant | Example fixtures are not approved company policy |
| Asset threshold, useful lives/residuals | Pending company/accountant | No automatic depreciation policy |
| Investment classification/measurement per holding | Pending company/accountant | No guessed valuations |
| Tax/withholding codes and rates | Pending company/accountant | No inferred Pakistan tax rates |
| Evidence retention and malware scanner | Pending operator/company | Quarantine unavailable files; never assume clean |
| Live MFA/reauthentication and owner recovery | Implemented F04; hosted human setup pending | Preserve current ERP access while finance remains disabled |
| Staging, accountant representative dataset, live opening balances | Pending | Isolated fixtures only until reviewed |
| Finance deployment/launch | Pending separate authorization and acceptance | No finance migration or enablement on live services in this delivery |

F05 decisions: setup mutations are Finance Owner-only, selected administrators read-only; account codes are retained on archive, group and control mappings checked, no mutable account balances. Periods use inclusive non-overlapping dates; unused voiding corrects setup, while close/reopen is deferred to F39. Exact PKR strings, precision-64 isolated Decimal and line-level HALF_UP rounding are implementation rules, not company chart/tax/fiscal-year approval. No company chart or period is seeded.

F06–F10: selected finance users may make ordinary reasoned/evidenced adjustments; setup remains owner-only. Protected controls are blocked until true subledger workflows exist. Initial posting/configuration uses an exclusive structural lock before rows, trading write parallelism for clear safety; changes require representative-volume/race validation. Reversals append dated opposite lines; source REVERSED is derived, not rewritten. At F08 re-estimated remaining 260–360 engineering hours; working range after F10 240–340, excluding human/provider waiting and without asserted effort spent.

## F11 invoice backend — 12–13 November 2026

Direct request to continue authorizes F11 schema/posting work from merged main on finance/invoices-f11. F12 remains editor/preview/private printable invoice. Use private noncycling INV-10-digit numbering; explicit line discounts on rounded gross; zero tax until reviewed F18; active CLIENT/BOTH party and explicit receivables/revenue/deferred mappings. Freeze posted contact evidence and commercial lines. Add protected DEFERRED_REVENUE control so generic journals cannot bypass future per-line recognition limits.

Refactor the existing manual emitter into one private typed emitter shared with invoice posting. Write journal/source/event/usage/audit/receipt synchronously and atomically; no automatic email or export job is requested, so do not reuse the ERP email-only outbox for financial payloads. Recognition/settlement/credits/exports remain their listed milestones. Tests use isolated synthetic mappings only; no real chart/year/tax policy or live owner/grant/deployment is inferred. Invoice backend details are in accounting/invoices.md.

## F12–F15 completed customer cycle — 13 November 2026

Direct user request authorizes completion through F15 and separate source commit/push for each group. F12 invoice screens/private PDF, F13 partial/multiple receipts, F14 source advances/application, F15 original-line credits/refunds/dates/corrections use the existing Next/PostgreSQL private engine and access boundary. No separate backend, automatic email or hosted enablement.

Credit AR/paid-liability split is computed atomically at posting, because payments can change after drafting; use an immutable typed split rather than changing posted header amounts. Credit limits are the original discounted net, with dated cumulative event capacity. Refunds reduce held liability/cash, never expenses. Distinguish returning cash (whole source reversal/refund) from releasing all original invoice allocations once while cash remains (a typed release pool). Correction identities stay reserved; original stored POSTED/version stays immutable and current REVERSED is derived.

Current and later effective balances must all remain nonnegative. Backdated credits cannot invalidate a later reserved receipt; consumed pools/active releases must be restored before source undo. Shared engine checks source/GL/events/split and original invoice mapping at commit, independently of UI. Company/accountant tax/chart/year/cutover/recognition/launch decisions remain open. Evidence and explicit whole-release limits are in accounting/customer-cycle.md and testing/F12-F15-results.md.

## Implemented choices through F25

Typed source adapters share the existing engine/current-access/period/receipt boundary. Funding, principal/interest and investment basis/results are separate. Explicit investment lots capture reproducible basis and reject stale drafts/earlier lot dates; zero-carrying retirements retain audited register facts without an invented GL. Purchase-linked assets allocate existing net GL cost and block later source understatement.

Default asset convention remains PENDING. A selectable reviewed full-month policy is implemented for future scheduling, but no company adoption or depreciation charge is inferred. F26–F48 and live financial migration/grants/policy/scanner/retention/real-data acceptance remain outside this delivery.

## F26–F48 continuation and review recipient — 14 November2026

User explicitly requested PR3 merge and continuation. PR3 merged atb83951d after exact-head successful CI43584464377. Remaining finance engineering continues on finance/f26-f48, with separate milestone commits/pushes. The user answered “Prepare the review pack for me”; [owner review pack](review/owner-review-pack.md) records pending company policies and unfilled acceptance fields. This does not claim accountant sign-off, approve real books, establish live fiscal/cutover policy or enable hosted finance.

F26 implements only explicitly confirmed full-month straight-line plans with exact final-paisa charges, source/month identity, separately reviewed posting, dated lifecycle changes and immutable correction. Company policy defaults remain pending; event/job generation cannot silently post.


## F47 review-pack delivery — 20 November2026

Talha selected “Prepare the review pack for me.” The [workbook](review/reviewer-workbook.md) and owner pack now provide representative statements, source links, edge cases, recovery evidence and an explicit policy/gap record. This completes the requested pack preparation; actual reviewer/date/company decisions and financial acceptance remain pending. Engineering evidence and live finance launch are separate. No synthetic fiscal/tax/depreciation/investment/backup policy is adopted for the company.


## Currency-scope review — 17 December 2026

Talha was asked whether to retain the current PKR-only setup or add other currencies such as USD, then instructed “go with it and push the code.” Continue with the existing PKR-only scope. This is a currency/product-scope decision; the actual chart, reporting groups, fiscal/cutover dates, taxes, other policies and overall company review remain pending.

Existing application currency validation and PostgreSQL currency constraints already enforce PKR-only. Reviewed the currency, account, cash-mapping, journal and invoice validation and existing rejection cases. The four focused unit files passed all 75 tests in 644ms, including rejection of USD and exact PKR money handling. No new application code or migration was necessary for this decision. Update the review pack and current reports, verify documentation/private-value integrity, then commit/push to main. [Safe decision evidence](review/evidence/pkr-scope-review.json) records the checks. Hosted Finance stays deferred under the existing local-only choice.
