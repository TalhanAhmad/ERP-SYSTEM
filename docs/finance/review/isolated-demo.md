# Encova isolated finance demo

Delivered 22 November 2026; browser/security verification 24 November and merged-main verification 25 November 2026, Asia/Karachi. Talha chose the isolated synthetic demo and then explicitly chose to keep it local after hosted capacity was unavailable. This is a separate review environment; the existing Vercel ERP and intended real Finance Owner are unchanged.

## Currency review — 17 December 2026

Proceed with the existing PKR-only setup following the user instruction after the currency question. Existing validation already implements this scope; 75 focused validation tests passed, including USD rejection. The [review workbook](reviewer-workbook.md) records this one choice separately from remaining company decisions. No demo rebuild or data change was needed. Hosted Finance remains deferred.

## Current handoff — 14 December 2026

The local Finance usability work is merged through PR #13, and both post-merge main CI runs passed. CI49118302390 verified 9e998a9 with all 1,232 tests and both production builds. Fresh read-only checks passed for all six role sign-ins, correct Finance permissions and both selected-admin January 2020 financial baselines. The mobile overview passed accessibility/overflow checks; all 711 tracked application source files match the retained demo copy. No restart, reseed or financial posting was needed. See [the handoff evidence](evidence/post-merge-demo-handoff.json) and [usability report](usability-review.md). Your actual company accounting/policy review remains pending; hosted Finance remains deferred.

## Usability update — 26 November 2026

The running local demo now includes Finance overview, grouped searchable navigation and date-preserving statement links. See [the usability review](usability-review.md) and [Word report](../Encova_Finance_Usability_Report.docx) for the measured desktop/mobile changes, actual checks and publication status. Accounts, passwords and books are retained. This UI/recovery source is merged through PR #10 at cb8583a; post-merge CI passed.

## Open and sign in

Open http://localhost:49278/login on this Mac. Use finance.owner@example.test for the Finance Owner. Initial passwords for all six accounts are in the private local file `.local/finance-demo/logins.json`; they are excluded from Git and this report. Do not use the live ERP credentials here.

| Synthetic account | Role and expected finance access |
| --- | --- |
| finance.owner@example.test | Super Admin / Finance Owner; authorized finance commands |
| finance.selected@example.test | Selected Super Admin; private financial statements |
| finance.unselected@example.test | Unselected Super Admin; finance denied |
| finance.hr@example.test | HR Admin; finance denied |
| finance.lead@example.test | Team Lead; finance denied |
| finance.member@example.test | Member; finance denied |

The local login now includes Show/Hide beside Password. Visibility starts masked, can be toggled with the keyboard and resets when sign-in starts. This control is merged through PR #11 at 8178084; existing demo credentials are retained.

Finance registers now also offer Reset filters to recover the default view after an empty search or date/state filter. It resets the view without changing records. This follow-up is merged through PR #12 at d4989c7 after final-head CI passed.

Finance overview also provides Start a finance task: New invoice draft, Record client receipt, New bill draft and Record supplier payment. Each opens its existing protected form without creating a transaction. This usability change is on finance/daily-shortcuts at 3000fdb. Full CI48057387932 passed all 1,232 tests and both build modes. PR #13 is now merged at a24f9f1 after final-head CI49093986707 passed; local main is synced. The local login returned HTTP 200 on 9 December; the actual shortcut journeys were verified on 8 December.

Record drawer summaries now show posting dates and inclusive period boundaries as calendar dates (YYYY-MM-DD), matching the register. History continues to show Pakistan time. This follow-up is on PR #13 at 636d377. Full CI48753424893 passed all 1,232 tests and both builds. PR #13 is now merged at a24f9f1 after final-head CI49093986707 passed; the merged tree matches the tested final PR head. The local login returned HTTP 200 on 13 December; actual owner drawer checks passed on 11 December. See the usability review for separate evidence and publication status.

The amber demo notice identifies synthetic January 2020 books. Authorized finance navigation includes shortcuts for January 2020 trial balance, profit and loss, and balance sheet. Current-date reports may show no movements because the example transactions are dated January 2020. Report exports are REVIEW copies; incomplete company readiness correctly blocks FINAL issuance.

## Start, verify and stop

From this repository with Node 24, pnpm 12.18.0 and installed dependencies:

```
pnpm finance:demo
pnpm finance:demo:verify
pnpm finance:demo:stop
```

Start runs in the foreground and can also be stopped with Ctrl+C. First initialization applies all 84 migrations to its own PostgreSQL cluster, creates six synthetic identities and nine normally posted sources, then builds a separate application copy. Restart rebuilds that copy and retains accounts, password changes, books and audit history. A duplicate start detects the owned running process and returns its URL. The generated manifest chooses ports on first use; use the URL printed by the command on another checkout rather than assuming this Mac's port. The private logins file records initial credentials only; it cannot recover a password you later change.

The verifier signs in as all six accounts, creates and voids one unposted synthetic draft, and creates a private review export. These retained audit records are intentional. It does not reset the books or add a posted journal. If you edit/post sample books yourself, the exact baseline assertions can fail; stop and inspect your changes rather than deleting financial history to pass verification. Private logs, data, source copy and screenshots remain under `.local/finance-demo/`.

## If the local login page is unavailable

This demo is available only while its local server is running on this Mac. If the browser reports a refused connection or cannot reach localhost, open a terminal in this repository and run `pnpm finance:demo`. Keep that terminal running and wait for `Finance demo ready` before signing in. A production rebuild can take several minutes; the isolated build now has a ten-minute limit, while other setup commands retain their four-minute limit. Closing/stopping the launcher or restarting the Mac can make the local address unavailable; restart retains the existing accounts and books.

The current assistant-started launcher uses a separate background process session with private logs, so a foreground command window is not required for that launch. Use `pnpm finance:demo:stop` to stop the owned demo. A Mac restart still requires starting the demo again.

Use the exact printed localhost address. The synthetic finance credentials belong to this local environment; the private logins file lists initial passwords and does not track any password you change later. If the page loads but rejects sign-in, record the address and error message instead of deleting the database or reseeding accounts.

On 29 November the server was unreachable. The first restart failed after the four-minute setup budget while production build tracing was still running. The limit was increased only for the isolated Next build, then restart, HTTP 200, existing owner sign-in and Finance overview access passed. [Recovery evidence](evidence/local-demo-recovery-2026-11-29.json) records the result. Credentials were retained. This changes no hosted ERP timeout or deployment.

## Expected sample statements

| January 2020 measure | Exact PKR value |
| --- | --- |
| Posted sources | 9 |
| Debit turnover / credit turnover | 1,445,000.00 each |
| Bank | 575,000.00 |
| Earned profit | 180,000.00 |
| Assets | 785,000.00 |
| Liabilities | 105,000.00 |
| Equity | 680,000.00 |
| Assets minus liabilities and equity | 0.00 |
| Project contribution / recorded project cash | 180,000.00 / 110,000.00 |

The checked representative fixture supplies these values through existing posting services, not direct raw financial inserts. See [the complete statement explanation](acceptance-fixture.md).

## Isolation and limits

The application and PostgreSQL listen on loopback and use their own persistent directory and ports. The demo does not inherit database, cloud or email credentials from the shell or project. Its source copy excludes private environment files, deployment configuration and `.local/`; its `.next` build is separate. The runtime connects as restricted encova_app. Local-only legacy auth grants permit sign-in, while raw financial writes/core execution and browser-role reads remain denied. Demo sessions use their own cookie namespace and preserve another localhost workspace's cookie.

Email and external Storage/scanner providers are not connected. Upload scanning, inbox delivery, hosted Supabase Auth/MFA, managed backups and remote availability are not established by this local demo. Use synthetic records only. The notice flag does not grant finance access or enable finance by itself; the isolated launcher explicitly configures the demo. Hosted security rules and setup.sql were not weakened.

A separate free Encova Finance Demo organization was created, but Supabase rejected a project because this account had reached its two-active-Free-project limit. The new organization has zero projects. Talha chose local-only continuation; no existing project was paused/deleted, billing upgraded, Vercel project deployed or production environment changed. Hosted provisioning is stopped.

## Completed checks and corrected attempts

- All 358 unit tests passed (6.00 seconds), including five demo configuration/process checks.
- Four new real PostgreSQL integration cases passed (14.37 seconds): fresh initialization through real reauthentication/posting services, retained-history reseed refusal, restricted runtime privileges, and data-directory ownership rejection before setup grants.
- Six affected Chromium regressions passed (15.8 seconds): ordinary authentication/accessibility, finance access, receipts and supplier payments. Normal mode still uses its original authentication configuration.
- Seven actual running-demo browser/security scenarios passed, covering six real sign-ins, isolated session cookies, exact profit/balance sheet/bank/trial balance, owner draft/void, export CSV/PDF hashes and private headers, role/page/artifact denial, mobile/WCAG/keyboard access and unchanged nine posted sources. [Safe evidence](evidence/isolated-demo-verification.json) records this run.
- Normal production, Supabase-shaped production and the separate local webpack production builds passed. Strict TypeScript and ESLint passed. Stop/restart retained the books, duplicate start preserved the running demo and all 84 migrations were applied to fresh owned initialization databases.

Corrected and reran actual failures: required NODE_ENV typing; an already-seeded CompanySettings singleton (changed to upsert before financial seeding); six invalid Next page re-exports with an extra resource prop (proper page wrappers now pass the resource); and local legacy auth permissions scoped to the verified owned database. A verifier was initially run before readiness. A later export verifier incorrectly assumed HTTP 201; the existing contract is HTTP 202 Accepted. It now asserts that contract and verifies the real resulting ready page and file bytes. No product financial assertion, migration checksum, hosted permission or final-export readiness control was bypassed.

The full fresh Linux [CI run 45042106142](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/45042106142) passed on exact source 9ec43c74cbea94c80c4b4b38b41057be64db0204: all 1,227 distinct tests (358 unit in 10.25 seconds, 806 actual PostgreSQL integration in 729.55 seconds, and 63 Chromium in 7.5 minutes), 84 fresh migrations, strict types/lint, both production builds and 250 API/documentation contracts. This full-suite evidence is separate from the targeted local results above; overlapping checks are not added twice.

On 24 November, all seven actual running-demo browser/security scenarios passed again and the login page returned HTTP 200. Nine posted sources and exact baseline statements remain unchanged. [PR #9](https://github.com/TalhanAhmad/ERP-SYSTEM/pull/9) is now merged; see the merged-main verification below. F47 actual company review and F48 live setup remain pending; this demo does not create company policy acceptance.

## Merged-main handoff — 25 November 2026

PR #9 merged into main on 24 November 2026 at 22:13:15 Asia/Karachi, commit 9b96866a9142edc0f8f52061c7a7deb34f8bc2c2. Its final PR source b667d2d passed CI45397129257 before merge. [Post-merge CI45446116853](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/45446116853) passed all required steps: 84 fresh migrations, TypeScript/lint, the complete unit/PostgreSQL/Chromium suites, both production builds and 250 API/documentation contracts. The merged file tree exactly matches the tested final PR source. No application/schema changes were needed in this handoff.

On 25 November the retained local login returned HTTP 200. The most recent seven-scenario browser/security verification remains the passing 24 November run; it was not repeated for these documentation-only changes. Use the walkthrough in [the review workbook](reviewer-workbook.md) to inspect the demo. Actual reviewer decisions remain unfilled.

## Current handoff — 30 November 2026

[PR #10](https://github.com/TalhanAhmad/ERP-SYSTEM/pull/10) merged on 29 November 2026 at 17:08:50 Asia/Karachi, commit cb8583a69de20632410b3ce7d9e597d4d055e0ae. Final PR source 09f8ddd passed CI46258136260 before merge. [Post-merge CI46260741122](https://github.com/TalhanAhmad/ERP-SYSTEM/actions/runs/46260741122) passed the complete unit/PostgreSQL/Chromium suites, 84 fresh migrations, strict TypeScript/lint, both production builds and 250 API/documentation contracts. The merged file tree exactly matches the tested final PR source.

The local login returned HTTP 200; a fresh browser signed in with the existing owner credentials and opened Finance overview. Talha confirmed “Yes, Finance opens.” This closes the reported access issue. The server was already running, so no restart, credential reset, reseed or financial mutation was performed for this check. This is access confirmation only; actual company accounting/policy acceptance remains pending. The local-only hosting choice is unchanged.

## Mobile review evidence

![Local synthetic profit and loss on a 390px viewport](evidence/isolated-demo-mobile.png)
