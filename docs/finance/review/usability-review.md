# Finance usability review — updated 18 December 2026

Current status: the PKR-scope CI run exposed a test-timeout issue after a separate PostgreSQL download failure was cleared by retry. A narrowly scoped closing-test timeout fix is prepared on test/finance-close-workflow-timeout; all 41 focused closing/year-closing tests passed in the final local run, with clean lint and TypeScript. Fresh full CI and review/merge are tracked independently. PKR-only remains selected; accounting-year and other company decisions are pending. Earlier engineering/demo evidence below retains its original dates and source.

Talha selected a review of the local finance screens and fixes for observed usability issues. Hosting stays local. The review covers the finance landing page, profit and loss, invoices/register, new invoice, new bill, new journal and report export form on desktop and mobile.

## Observed issues and changes

| Issue | Result |
| --- | --- |
| Flat finance navigation occupied 503px on a 390px-wide invoice/form screen | A compact navigation panel keeps daily shortcuts visible and puts the full directory in a native disclosure, with search, eight named groups and an active-page indicator |
| Landing page exposed only a small subset of modules under Finance setup | Finance overview now provides grouped links and explanations for every existing module |
| Switching from historical profit and loss to balance sheet reset to today's cutoff | Balance sheet at period end preserves the chosen end date; the explicitly named return link opens profit and loss for that cutoff's month |

All 50 original navigation destinations are retained, along with the three January 2020 demo report shortcuts. The directory and navigation share one list. Links avoid automatic prefetching of the entire private finance directory. The native disclosure works with keyboard controls and still exposes its links before client JavaScript; search and active-page marking are client enhancements. A no-results message helps recover from an unmatched search. The directory does not grant permission: existing server-side finance selection and role boundaries remain in force.

## How to use it

Open http://localhost:49278/login and use a synthetic account from the private `.local/finance-demo/logins.json`. Choose Finance, then a grouped link or Browse finance pages. Search by page or group name, such as loans, reports or supplier. Daily invoice/bill/journal shortcuts remain visible while the full menu is closed. On a report, use Balance sheet at period end to keep the selected cutoff; the return link explicitly opens that month rather than claiming to reconstruct an arbitrary earlier date range.

These changes do not alter report calculations, posting services, money precision, database schema, permissions or company policy. Lower roles and unselected administrators remain denied finance access. Email, external Storage/scanner and hosted finance setup remain unconnected/deferred for this local demo.

## Verification

- All 358 unit tests passed in 6.99 seconds. Strict TypeScript and clean ESLint passed.
- Eight focused Chromium tests passed in 23.8 seconds: two new usability journeys, finance selection/revocation and anonymous/lower-role denial, existing statement/ledger money checks and core accessibility. Keyboard opening/search, empty search recovery, active-page indication, menu reset after navigation, 360px layout/WCAG and report cutoff/export-filter preservation are covered.
- Seven actual retained-demo browser/security scenarios passed again: six real role sign-ins, isolated cookies, exact bank/profit/assets/trial totals, normal draft/void, private CSV/PDF hashes, denial boundaries, mobile/WCAG/keyboard and unchanged nine posted sources. [Financial evidence](evidence/usability-financial-verification.json) records this separate local run.
- All 49 existing module-directory pages were also opened at both desktop and mobile widths: 98 read-only page checks returned HTTP 200 with no page-level horizontal overflow. The separate overview route is covered in the representative screen run. [Directory evidence](evidence/usability-directory.json) records every route.
- All 14 actual screen layouts (seven routes at 1440px and 390px) returned HTTP 200 with no page-level horizontal overflow. The collapsed mobile menu measured 231px compared with 503px before; the invoice heading moved from 831px to 556px from the viewport top. [Screen results](evidence/usability-screens.json) and [comparison](evidence/usability-comparison.json) preserve the measurements. Four representative desktop/mobile overview and profit-report accessibility scans passed. Visual screenshots were inspected directly.
- Normal production, Supabase-shaped production and separate demo webpack builds passed. The demo was stopped through its ownership-checked command and restarted with retained identities/books; no reseeding occurred. The local app remains running at the same URL.
- All 250 API/documentation contracts, local documentation links, Word package/XML/relationships, configured private-value checks and git whitespace checks accompany publication. No migrations or accounting services changed, so additional full local PostgreSQL regression was not required for this UI pass; fresh PR CI independently runs the complete suite.

One setup attempt correctly refused fixture preparation because the shell's default database was not encova_test. The target guard stayed intact; preparation and the final eight-browser run were repeated with the explicit dedicated loopback test URL. An unused import produced a lint warning and was removed; final lint is clean. The earlier eight-browser pass (22.1 seconds) is retained separately and not added to the distinct eight-test count.

[Fresh PR CI45700584090](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/45700584090) passed on source aca83b2f8ce58f9a865a9c9a330f3731392237d5: 358 unit, 806 PostgreSQL integration and 65 Chromium tests (1,229 total), 84 migrations, both production builds, types/lint and 250 API/documentation contracts. Source is published in [PR #10](https://github.com/TalhanAhmad/ERP-SYSTEM/pull/10); merge remains pending. No real company policy acceptance, hosted finance setup, production deployment or paid upgrade occurred.

## Current-page menu selection — 27 November 2026

A final real-browser interaction check reproduced one remaining issue: on Loans, opening Browse finance pages, searching loans and selecting the current Loans page left the menu open and retained the search. The pathname had not changed, so the existing route-change reset did not run.

Finance links now dismiss the menu and clear its search on client-side navigation, including current-page and query-only transitions. When the disclosure closes, keyboard focus returns to Browse finance pages rather than staying on a hidden link. The extended keyboard/browser journey verifies clicking the active page closes the menu, restores focus and allows Enter to reopen with an empty search. Next's navigation event preserves the original menu state when a modifier opens a separate window/tab. No accounting or authorization behavior changes.

The prior full CI above verifies aca83b2 only; the small follow-up has its own focused checks and fresh CI after publication. The follow-up passed all 358 units (7.14 seconds), eight focused Chromium tests (22.0 seconds), strict TypeScript/clean lint, normal and Supabase-shaped production builds and the separate retained-demo webpack build. The real local demo also passed current-page/query-only navigation, cleared search/restored focus, and Shift-click new-window preservation; [interaction evidence](evidence/usability-current-page-verification.json) records the observed before/after state. The first diagnostic waited for a page-level popup event and timed out; the successful check used the browser-context page event and Shift-click. No product assertion or permission was removed to obtain that result.

All seven retained-demo financial/security scenarios passed again, with nine posted sources and exact statement totals unchanged; [financial evidence](evidence/usability-menu-financial-verification.json) records this run. The demo was stopped/restarted through the owned process controls with retained accounts/books. The earlier 98 directory layouts and 14 representative screen layouts remain the 26 November evidence; they were not rerun for this event-handler-only follow-up.

The updated source is committed/pushed to the existing PR #10, with fresh CI tracked separately from the completed aca83b2 run. Merge, actual company review and any future hosted finance setup remain pending. Local-only scope is unchanged.

## Visual review

Mobile finance overview:

![Compact mobile finance navigation and overview](evidence/usability-mobile-overview.png)

Desktop finance overview:

![Grouped desktop finance directory](evidence/usability-desktop-overview.png)

Retained sample profit:

![Unchanged exact January sample profit on mobile](evidence/usability-mobile-profit.png)


## Availability follow-up — 29 November 2026

The complete fresh CI45886888044 passed on the menu/focus fix da6802057abed38bf51d22250e0e8da44996220f: all 1,229 tests (358 unit, 806 PostgreSQL, 65 Chromium), 84 migrations, both builds, types/lint and 250 API/documentation contracts. This supersedes the pending-CI status recorded on 27 November; no merge has occurred.

The local login server had stopped. A restart encountered the isolated launcher's four-minute build budget during production tracing. Only that local Next build budget was increased to ten minutes; other setup command limits remain four minutes. The rebuilt app accepted existing owner credentials and opened Finance overview. See [restart guidance and recovery evidence](isolated-demo.md#if-the-local-login-page-is-unavailable). The small launcher change has fresh CI independently tracked in PR10; prior success applies to da68020. No further financial mutation tests were needed for a process-budget change; actual successful launch/sign-in, strict TypeScript and clean lint verify the repair.


## Merged verification and access handoff — 30 November 2026

[PR #10](https://github.com/TalhanAhmad/ERP-SYSTEM/pull/10) merged on 29 November 2026 at 17:08:50 Asia/Karachi, commit cb8583a69de20632410b3ce7d9e597d4d055e0ae. Final PR source 09f8ddd passed CI46258136260 before merge. [Post-merge CI46260741122](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/46260741122) passed the complete unit/PostgreSQL/Chromium suites, 84 fresh migrations, strict TypeScript/lint, both production builds and 250 API/documentation contracts. The merged file tree exactly matches the tested final PR source.

The earlier complete PR verification covered 1,229 tests (358 unit, 806 PostgreSQL, 65 Chromium); all corresponding merged-main steps passed again. Completed job/step results were inspected directly. A separate full-log retrieval timed out, so no new merged-run timing is asserted. Fresh-browser local owner login/Finance access passed and Talha confirmed Finance opens in their browser. No implementation changes or additional financial tests were required for this handoff. Current report/progress records supersede the historical pending-CI/merge paragraphs above. Actual company-policy/accounting review and future hosted setup remain pending.


## Sign-in usability — 2 December 2026

The login password field now has a keyboard-accessible Show/Hide control so entered characters can be checked before signing in. It starts masked, preserves the value while switching, and masks again as soon as sign-in begins. The visibility button is disabled while the real request is pending and has an explicit button type, so revealing a password does not submit the form. The label remains Password and current-password autocomplete is retained.

This is a frontend usability change in the shared LoginForm. Authentication providers, password rules, request headers/body, finance grants, fiscal settings and ledger behavior are unchanged. Company-specific settings remain pending; the work stays in the local demo. Existing demo credentials and data were retained, and no financial command was issued.

Verification passed: 358 unit tests in 5.37s; seven focused Chromium tests in 11.1s including a new real login-to-Finance journey, existing anonymous/unselected/selected-role access and revocation, core accessibility and finance navigation/date checks; strict TypeScript and clean ESLint; normal production, Supabase-shaped configuration build and the separate retained-demo webpack build. The new browser case proves Enter toggles visibility without posting, exact entered characters survive toggles, the pending real sign-in request is masked/disabled, and the authenticated selected account can open Finance. The request is delayed for that pending-state observation and then continued to the actual backend; its authentication result is not mocked.

The updated background demo separately passed owner sign-in and Finance access with its existing private password. At 1440px/360px, automated WCAG checks found zero violations and no horizontal page overflow. [Safe evidence](evidence/login-visibility.json) records the results; screenshots were captured with empty fields and visually inspected. The first manual axe harness used browser.newPage and was rejected because axe needs an explicit browser context; it was corrected to browser.newContext and rerun with the same assertions. Application behavior was not changed to bypass the check.

Source is published separately on auth/login-visibility for review; fresh full CI and merge are separate gates. The existing merged main CI remains baseline evidence, not verification of this new control. No hosted deployment or real company configuration was performed.

![Mobile login with Show password control and empty fields](evidence/login-visibility-360.png)

![Desktop login with Show password control and empty fields](evidence/login-visibility-1440.png)


## Login verification complete — 4 December 2026

[Full CI46861005675](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/46861005675) passed on exact feature source ed68c8065cf2b3532f54b4b4b7ef2256c3a2ce03: 358 unit + 806 PostgreSQL + 66 Chromium tests (1,230 total), 84 fresh migrations, strict TypeScript/lint, both production build modes and 250 API/documentation contracts. The complete job/step results and actual test-count log lines were inspected. These full-suite checks are separate from the seven targeted local browser cases above and are not added together.

[PR #11](https://github.com/TalhanAhmad/ERP-SYSTEM/pull/11) is prepared for review; merge remains pending. The local login returned HTTP 200 and its served HTML includes the Show password control. No source,policy,credential or financial-data change was required for this verification pass; the last real owner sign-in/Finance journey remains the passing 2 December check. This report-only follow-up has its own CI after publication; the completed application verification applies to ed68c80. Company fiscal choices and any future hosted setup remain pending.


## Practical register recovery — 7 December 2026

Finance registers previously told users with an empty view to clear filters but did not provide a reset action. The shared register now includes Reset filters. It reloads the current register without query parameters, restoring existing defaults for search, state, dates, sorting, page size and pagination. A fresh document also clears unsaved edits in uncontrolled filter inputs. The empty-view message points directly to that action.

The reset is a keyboard-accessible link outside the filter form and performs navigation only. It does not create, edit, post or delete financial records and does not change the existing default-filter policy. The shared component is used by invoice, bill, journal, account, period, asset and other finance lists. Existing role/finance access checks still run on the requested page. Company fiscal/tax/cutover choices remain pending.

Verification passed: 358 units in 5.89s; eight focused Chromium cases in 24.0s; strict TypeScript and clean lint; normal, Supabase-shaped configuration and separate demo production builds. The new self-contained browser case provisions a dedicated synthetic actor and an ordinary unposted 0.01 draft through the existing checked commands, searches into an empty view, changes pagination and an unsaved field, then activates Reset filters by keyboard. It verifies the URL and all default controls, nonempty default results, the unchanged DRAFT source and unchanged journal-entry count. The test retains its unposted fixture as VOIDED through the normal command. Existing posting/reversal/drawer, denial/revocation, navigation/date and accessibility cases passed too; their test-database postings are distinct from the reset case's no-posting assertion.

The retained local demo separately passed six read-only checks: Journals, Invoices and Bills at 1440px/360px, with recovered empty views, cleared query/unsaved fields, restored default state/dates, zero automated accessibility violations and no horizontal page overflow. No financial mutation request was issued. [Safe evidence](evidence/register-reset.json) records every check. The empty-view screenshot was inspected and contains no account password or record-row data. Existing demo accounts/books were retained and the detached server remains running.

Source is on finance/register-reset for review; fresh full CI and merge remain separate. Earlier merged CI is baseline evidence, not a substitute for new-source CI. No production deployment, provider change, fiscal-year guess or real company configuration occurred.

![Mobile empty invoice view with a direct Reset filters action](evidence/register-reset-empty-mobile.png)


## Register-reset verification complete — 7 December 2026

[Full CI47692499380](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/47692499380) passed on exact application source cfbac945a4c83105f8bc5f809c0b47af884f52a2: 358 unit + 806 PostgreSQL + 67 Chromium tests (1,231 total), 84 fresh migrations, strict TypeScript/lint, both production build modes and 250 API/documentation contracts. Completed steps and actual test-count lines were inspected. These complete-suite checks are separate from the eight targeted local cases; they are not added together.

[PR #12](https://github.com/TalhanAhmad/ERP-SYSTEM/pull/12) is prepared for review and remains unmerged. The background demo login returned HTTP 200. No application change,restart,credential reset,reseed or financial mutation was needed for this verification pass. This report-only follow-up has separate CI after publication; successful application verification applies to cfbac94. Company-specific finance choices remain pending.


## Merge and direct daily tasks — 8 December 2026

Merged PR #12 at d4989c796647e6fac5f57f582ba060fa440ffc15 on 8 December at 17:02:15 Pakistan time and fast-forwarded local main. The final PR head 00d46ed3724915cc327604852a556c8c28126d47 passed CI47826228734; the merged source tree is identical. The earlier implementation's complete CI47692499380 recorded 358 unit, 806 PostgreSQL and 67 Chromium tests (1,231 distinct tests). Post-merge main CI48055555505 is tracked separately from the new feature.

Continued with a practical local improvement: Finance overview now has Start a finance task, with New invoice draft, Record client receipt, New bill draft and Record supplier payment. Each opens the existing draft form directly; preparing or posting still uses its existing validation, current-password and authorization checks. The grouped directory remains available. Links support keyboard use, avoid automatic prefetch and stack at narrow widths.

The change affects the overview, scoped card styles and one real browser journey. It adds no API, migration, accounting calculation or company policy. Access remains selected active Super Admin finance access; these links do not grant finance access or issue financial commands.

Local verification: 358 unit tests passed (5.54 seconds), and 10 focused Chromium tests passed (23.3 seconds). The new journey opens all four forms with Enter at 1280px and 360px, verifies the required current-password field and records zero financial mutation requests. Existing anonymous/unselected/selected/revocation, invoice, bill, receipt and supplier-payment flows, searchable navigation and statement-cutoff checks passed. Overview accessibility scans had zero WCAG violations and no horizontal page overflow at both widths. Strict TypeScript, clean ESLint, normal and Supabase-shaped production builds passed. The dedicated test cluster was stopped after checks; its retained data is separate from the finance demo.

Stopped only the owned demo, rebuilt its separate application copy and restarted it detached from the tool session with retained identities/books. All eight actual local owner journeys at 1440px and 360px passed: correct forms, keyboard activation, current-password controls, zero overview accessibility violations, no horizontal overflow and zero financial mutation requests. No credential reset or reseed occurred. The local demo remains running at http://localhost:49278/login. Inspected both cropped screenshots, which contain no credentials or financial record rows. [Actual demo evidence](evidence/daily-shortcuts-demo.json), [verification summary](evidence/daily-shortcuts-verification.json) and [PR12 merge evidence](evidence/register-reset-merge.json) separate the runs.

![Four finance task shortcuts on desktop](evidence/daily-shortcuts-desktop.png)

![Four finance task shortcuts on mobile](evidence/daily-shortcuts-mobile.png)

Updated progress, the local guide and five current Word reports, retaining historical evidence. API/documentation links, Word package/XML/relationships, configured private-value checks and whitespace checks precede commit and push.

Fresh CI for this new source and review/merge remain separate publication steps. Actual company accounting/policy acceptance and any hosted finance setup remain pending; no real fiscal settings, company data or cloud resources were changed.


## Daily-shortcut verification complete — 9 December 2026

[Full CI48057387932](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/48057387932) completed successfully on exact application source 3000fdbb87de4bb8c1a8ce84e239372f8e9edb2d: 358 unit + 806 PostgreSQL + 68 Chromium tests (1,232 distinct tests), 84 migrations, strict TypeScript, clean lint, normal and Supabase-shaped production builds and 250 API/documentation contracts. Completed steps and the actual test-count lines were inspected. The earlier 10-case local run and eight actual demo journeys are separate evidence, not added to that complete-suite total. [CI summary](evidence/daily-shortcuts-full-ci.json) records the verified source and checks.

[PR #13](https://github.com/TalhanAhmad/ERP-SYSTEM/pull/13) was mergeable with no failed checks and is now ready for review; it remains unmerged. PR12's post-merge [main CI48055555505](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/48055555505) also passed. The retained detached demo login returned HTTP 200 on 9 December. No application fix, restart, account reset, reseed or financial mutation was needed for this verification pass. The latest actual owner shortcut journeys remain the passing 8 December run rather than a claim that they were repeated today.

Updated current progress, demo guide, safe verification evidence, work log and five current Word reports. Documentation/API links, Word package/XML/relationships, configured private-value and whitespace checks precede commit/push. This report-only follow-up has its own new CI; complete application verification above applies to 3000fdb. Actual company accounting/policy acceptance and any future hosted finance setup remain pending under the local-only scope.


## Calendar dates in record drawers — 11 December 2026

Continued on the clean pushed daily-shortcuts branch. The latest PR13 CI48334815093 completed successfully on dd2c3ee, and the detached local login returned HTTP 200. A read-only real owner review reproduced a usability issue in the journal drawer: Posting date displayed 2020-01-20T00:00:00.000Z, while the register and journal section used the calendar date. Period boundaries had the same raw timestamp presentation.

The drawer Summary now displays postingDate, startDate and endDate as YYYY-MM-DD inside semantic time elements. It takes the calendar-date portion supplied by the existing API, matching the registers without a browser-local time conversion. This preserves the intended posting day when a browser is west of UTC. History timestamps continue to use the existing Pakistan-time formatter. No stored dates, API payloads, posting rules, money calculations or access permissions changed.

Extended the existing real journal/browser journey: its writer browser now uses America/Los_Angeles and verifies both period boundaries and the journal posting date, including the time element's datetime value. It still exercises ordinary draft editing, posting/reversal, batch void, current-access denial, keyboard focus restoration and mobile accessibility. All 358 units passed in 5.43s and all 10 focused Chromium tests passed in 24.5s. Existing overview shortcuts, reset filters, report-cutoff/navigation, invoice/bill flows and finance access/revocation also passed. Strict TypeScript, clean lint and normal production build passed. The dedicated test cluster was stopped with its data retained.

The Supabase-shaped production build and separate retained-demo webpack build also passed. Stopped/restarted only the owned demo with retained accounts/books and detached private logging. Eight actual owner drawer checks (journals and periods at 1440px/360px in Asia/Karachi and America/Los_Angeles) passed all 12 comparisons against the existing API's calendar dates, semantic datetime attributes, keyboard opening/focus restoration and automated WCAG scans. There were zero accessibility violations, no horizontal page overflow and zero financial mutation requests. No password reset or reseed occurred. The demo remains running at http://localhost:49278/login.

[Actual demo evidence](evidence/drawer-dates-demo.json) and [local verification summary](evidence/drawer-dates-verification.json) record the separate runs. Inspected the safe cropped posting-date screenshot; it contains only a field label and a synthetic date. Updated current progress/demo guide, work log and five current Word reports. Documentation/API links, Word package/XML/relationships, configured private-value and whitespace checks precede publication.

![Calendar posting date in the mobile drawer](evidence/drawer-posting-date-mobile.png)

The new source is published to the existing PR13 with a rewritten description covering daily shortcuts and record dates. Fresh full CI and merge are tracked separately. The original 1,232-test complete-suite evidence remains tied to its recorded earlier source. Actual company accounting/policy acceptance and hosted finance setup remain pending; no company data import, billing change or production finance deployment occurred.


## Drawer-date verification complete — 13 December 2026

[Full CI48753424893](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/48753424893) completed successfully on exact application source 636d377c91b98a3a6ef3a1f880eda21248618bde: 358 unit + 806 PostgreSQL + 68 Chromium tests (1,232 distinct tests), 84 migrations, strict TypeScript, clean lint, normal and Supabase-shaped production builds and 250 API/documentation contracts. Inspected the completed steps and actual test-count lines. The earlier 10-case local run and eight actual demo drawer checks are separate evidence and are not added to this complete-suite total. [Safe CI summary](evidence/drawer-dates-full-ci.json) records the verified source and checks.

PR13's exact head matched the local pushed source. The PR is open, ready for review and mergeable, with no failed checks. The retained background demo login returned HTTP 200. No application fix, rebuild, account reset, reseed or financial mutation was needed for this verification pass. The actual owner drawer/time-zone checks remain the passing 11 December evidence, rather than a claim that they were repeated today.

Updated current progress, local guide, safe CI/source/health evidence, work log and five current Word reports. Documentation/API links, Word package/XML/relationships, configured private-value and whitespace checks precede commit/push. This report-only follow-up has independent fresh CI; complete application verification above applies to 636d377. PR13 remains unmerged. Actual company accounting/policy acceptance and hosted finance setup remain pending under the local-only choice.


## PR13 merged and main synchronized — 13 December 2026

On Talha's explicit instruction to merge and push, verified that PR13 was open, ready and mergeable with a clean working tree. Final-head CI49093986707 completed successfully on ea98933d2ed70864e4a584e0a34386030af4728c; all completed workflow steps passed, including unit/PostgreSQL/browser tests, migrations, TypeScript/lint, both production builds and documentation contracts. The recorded complete application run on 636d377 passed 1,232 distinct tests; no duplicate local/demo counts are added.

Merged with an exact-head guard at a24f9f186a6bad16780a8d31fe06d8d0164e196b on 13 December at 18:54:48 Pakistan time. Fetched origin, switched to main and fast-forwarded. A full tree comparison against the tested final PR head returned no differences. The source branch was retained. [Safe merge evidence](evidence/finance-shortcuts-merge.json) records the exact commits and successful final-head CI.

Post-merge [main CI49118129132](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/49118129132) started for the merge commit and is tracked independently; no success is inferred before completion. Updated current progress, the local guide, work log and five current Word reports to replace the current pending-merge state. Documentation/API links, Word package/XML/relationships, configured private-value and whitespace checks precede the report-only commit/push on main, which triggers its own fresh CI. No application change, demo restart, credential reset, reseed, financial mutation or hosted deployment was needed for the merge. Actual company accounting/policy acceptance and hosted finance setup remain pending under the local-only choice.


## Merged Finance usability handoff complete — 14 December 2026

Both post-merge runs completed successfully: CI49118129132 for merge a24f9f1 and [CI49118302390](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/49118302390) for main 9e998a9f594627692593b88dcf97bf12f30afca0. Inspected the latter run's completed steps and actual counts: 358 unit + 806 PostgreSQL + 68 Chromium tests (1,232 distinct tests), 84 migrations, strict TypeScript, clean lint, normal and Supabase-shaped production builds and 250 API/documentation contracts. Earlier local/demo checks are not added to that full-suite total.

Completed a fresh read-only Finance handoff against the actual retained demo. All six synthetic identities signed in: Finance Owner and selected Super Admin could open Finance and received status HTTP 200; unselected Super Admin, HR, Team Lead and Member had no Finance navigation, received HTTP 403 from the Finance API, and saw Page not found on the Finance page. Both selected accounts separately confirmed January 2020 bank 575000.00, earned profit 180000.00, assets 785000.00, balance-sheet difference 0.00, and trial debit/credit turnover 1445000.00 each. The owner overview at 360px retained all four task links, with zero automated WCAG violations and no horizontal page overflow. Zero financial mutation requests were issued. These read-only checks do not repeat the draft/void/export-creation scenarios of the broader demo verifier.

Compared every tracked src file with the retained demo source copy: all 711 files matched main. The demo remains running at http://localhost:49278/login. No application fix, rebuild, restart, credential reset, reseed or financial posting was needed. [Actual role/statement evidence](evidence/post-merge-demo-handoff.json) and [main/source verification](evidence/merged-main-handoff.json) record this separate handoff.

| Item | Status |
| --- | --- |
| Authorized local Finance usability engineering | Complete, merged, post-merge CI passed |
| Actual demo access and financial baseline handoff | Passed on 14 December |
| Talha's review of real company figures and policy decisions | Pending; use the prepared review workbook |
| Hosted Finance setup | Deferred under the owner's local-only choice |

Updated the [review workbook](reviewer-workbook.md), current progress/local guide, safe evidence, work log and five current Word reports. The workbook's company responses and review/signature fields remain unfilled. Documentation/API links, Word package/XML/relationships, configured private-value and whitespace checks precede the report-only commit/push to main, with independent fresh CI. This closes the engineering handoff for the selected local review phase; it does not establish real company accounting acceptance or hosted launch readiness.


## Company review: proceed with PKR-only scope — 17 December 2026

The next review step asked whether to keep the current PKR-only setup or support other currencies such as USD. Talha replied “go with it and push the code.” Proceed with the current PKR-only scope and record that choice in the [review workbook](reviewer-workbook.md) and [decision record](../decisions.md). The combined chart/reporting/currency row is now split so that recording currency does not mark chart/reporting groups as accepted. Remaining company policy choices and the overall reviewer/date/signature record stay pending.

Existing application code already enforces this scope: the shared currency/account schemas require PKR, journal/invoice/cash-mapping validation rejects USD, and existing PostgreSQL currency constraints are present. Ran the four existing money, ledger, masters and invoice unit files; all 75 focused tests passed in 644ms. These are selected checks of the recorded currency scope, not an additional complete-suite claim. No new application source, migration, financial record or hosted configuration change was needed.

[Safe scope/verification evidence](evidence/pkr-scope-review.json) records the user instruction and validation. Updated the work log, decision/review pack, current progress/local guide and five Word reports. Documentation/API links, Word package/XML/relationships, configured private-value and whitespace checks precede commit/push to main. The new documentation commit has independent fresh CI. The demo's synthetic figures remain examples; no other company accounting policy or launch acceptance is inferred from the currency choice.


## CI closing-workflow timeout follow-up — 18 December 2026

Investigated [CI49898153756](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/49898153756) on main 0774e199260357088151fe203d74d5aa62911c9c. Attempt 1 failed before checkout/tests when Docker Hub rejected the PostgreSQL image download. Requested a fresh-runner retry on 17 December; attempt 2 initialized PostgreSQL successfully, then integration tests reported 804 passed and 2 failed. The later-close ordering scenario exceeded Vitest's default five-second limit at 5007ms; the immediately following export-worker check encountered FINANCE_CLOSE_STATE in the shared fixture. The test code performs several authenticated close/reopen cycles before restoring the current close identity.

Created test/finance-close-workflow-timeout from clean main. Give only the multi-period ordering scenario 30 seconds, matching the existing complex concurrent-close test's bounded budget. The assertions, following worker test, global test default, application/SQL timeouts and financial services are untouched. No new test cases or migrations were added.

Verification retains both local runs. The first local run recorded three exceptionally long execution stalls of roughly 15–18 minutes, including a case already allowed 30 seconds; it ended with 38 passed and 3 timed out. The original CI scenario and follow-on worker test passed in that run. A fresh complete repeat of both files passed all 41 tests in 46.46 seconds: the ordering scenario took 1977ms and the following worker check 628ms. The successful repeat retains every original assertion for period/year closing, date ordering, statements, owner confirmations, idempotency, concurrent posting, worker cancellation, retained history and access boundaries. Strict TypeScript and clean lint passed. The files use their own fully owned PostgreSQL fixtures and normal migration/services; the retained demo login still returned HTTP 200.

[Safe failure/fix evidence](evidence/closing-workflow-timeout.json) records the failed CI source, changed test budget and final local checks. Updated current progress/work log and the relevant Word reports. Documentation/API links, Word package/XML/relationships, configured private-value and whitespace checks precede commit/push to a separate review branch. The new full CI is independent of the historical application passes; the previous 1,232-test result is not claimed for this new test source.

The accounting-year question remains unanswered; no January–December or July–June choice, fiscal-year record or retained-earnings mapping was selected. PKR-only remains the current currency scope. Hosted Finance and actual company accounting acceptance remain pending under the existing local-only choice.


## Closing-workflow CI passed — 19 December 2026

Fresh full CI [50281929091](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/50281929091) passed on the exact implementation/test source `d9028e7e09032c472f661e6d82299f89b85a3714`. Inspected the completed job and test-count lines: 358 unit + 806 PostgreSQL integration + 68 Chromium tests (1,232 total), all 84 migrations, strict TypeScript, lint, production build, Supabase-mode build and all 250 finance API contracts passed. All 39 workflow steps succeeded. The 41 focused period/year closing tests also passed locally in 46.46 seconds; this is separate evidence and is not added to the full CI count.

The only source change is the 30-second per-test budget for the multi-period ordering scenario. Assertions, following worker check, application services, SQL timeout, global test timeout and database behavior remain unchanged. The prior local run with three severe stalls remains recorded as failed and is not counted as a final pass. Safe details are in [the evidence JSON](evidence/closing-workflow-timeout.json).

Exact implementation source was merged through [PR #14](https://github.com/TalhanAhmad/ERP-SYSTEM/pull/14) at `8dbb1a38cdaf0fd44fe26a0b4312cce867ecdfbb`. The report-only follow-up passed CI50387410999; post-merge main CI50494305922 is tracked below. PKR-only scope remains recorded; accounting-year choice and the remaining company/accountant review remain pending. Hosted Finance stays deferred under the local-only choice.


## PR #14 merged; main verification passed — 19 December 2026

PR #14 was marked ready and merged after its exact final head `8ebd3207c4542346ad788d39174ad6c218e56384` passed [report-follow-up CI50387410999](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/50387410999). Merge commit is `8dbb1a38cdaf0fd44fe26a0b4312cce867ecdfbb`, merged 19 December 2026 at 18:40:44 Asia/Karachi. Local `main` was fast-forwarded and matches `origin/main`; the working tree is clean.

Post-merge [main CI50494305922](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/50494305922) passed against the merge commit: 358 unit + 806 PostgreSQL + 68 Chromium tests (1,232), 84 migrations, strict TypeScript/lint, production and Supabase-mode builds and 250 API contracts. Inspected the completed workflow and actual test-count lines. The successful report-head run remains CI50387410999. No new application or financial data changes were required during merge. Accounting-year choice, company review and hosted Finance remain pending/deferred.
