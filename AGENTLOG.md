# Agent Log - LetsFixIndia

## Session 284 - New address and research to 21 December 2026

- Moved every letsfixindia.com reference to letsfixindia.wedevit.in and deployed the static build to the Cloudflare Pages project `letsfixindia`. The custom domain was already attached; no DNS record was changed.
- Added 28 events, 40 sources and 22 mappings (486 / 1,467 / 277). New JSON was inserted ahead of the existing entries so old text is untouched except four follow-ups.
- Sites that refused automated reading were not used as sources. Leads from Wikipedia and monthly round-ups were traced to a report before use; a 50-death figure for the Chinakuri mine was rejected because news reports supported 42.
- Lockfile: `npm ci` failed because package-lock.json still listed unused Next.js packages; `npm install --ignore-scripts` removed them.
- Gaps: see the 25 December changelog entry.

## Session 283 - 15 October research, readable timeline and cloud handoff

- Synced clean `master` at `641aefe` with `origin/master`; fast-forward pull reported no changes. The working path `D:\CODE\modi-era-record` is a junction to `F:\CODE\modi-era-record`; both resolve to this same checkout. No unrelated files, state-government histories, profiles, indicators, gallery data, API credentials or deployment settings were changed.
- Added eight events, 13 sources and seven mappings: totals 458 / 1,427 / 255. Preservation assertions confirm all 450 earlier event IDs, 1,414 original source objects and 248 original mappings remain. Only four existing events changed: Delhi detentions, Delhi mobile internet, transport-court follow-up and time-qualified UPI announcement wording. Earlier citations remain attached.
- New coverage separates release, renewed detention and custody; records the protest-venue change and court directions; includes the government's affidavit/apology position as submissions rather than a ruling; and adds ADR/SFI/Ila Kazmi proceedings. Actual event dates are separated from publication dates. The 15 October custody report is attributed to Dipke's statement, not direct custody-register access. No later release, operator-level restoration, contempt disposal or account restoration was invented.
- Read the SFI court-text mirror. Sources explicitly identify police-source reports, ADR's own litigation page and IFF's legal-support updates. The Ila Kazmi Drive PDF did not yield substantive text; it is not presented as a primary order read. Moneycontrol's public article bodies were read directly after search-reader failures. The ANI affidavit report used indexed text plus directly retrieved metadata/lead. Pending primary documents and subsequent outcomes are listed in README.
- Timeline now has nine labelled colour groups with counts, month/year headings, preserved detailed filters, full outcome blocks and tab-session filter persistence. Empty searches retain selections and keyboard focus survives control rerenders. All original sharing actions remain in a disclosure. No new runtime dependency was added.
- Found and fixed a pre-existing junction-path CLI guard that made `compose:shell` silently do nothing. Initial release checks caught stale markup; after fixing and recomposing, both generated shells and all runtime mirrors pass validation.
- Initial build found a missing local Astro executable; `npm ci` then exposed missing lock entries and obsolete root dependencies. Regenerated the lock to match the already-existing manifest, without changing retained versions or direct dependencies. A clean install of 214 packages succeeded. The obsolete Next/React-only lock entries were removed; no source features were removed. This is reproducible cloud-install repair, not a framework migration.
- `check:local` and `check` pass; 729 Astro pages. Added a committed timeline regression test for topic mapping across all records, date groups, filter combinations, empty-state retention, reload, invalid state and blocked storage. Existing gallery/submission/moderation tests pass. Audit backlog unchanged: 67 pending source URLs and 463 unreferenced sources.
- Browser checks: all 12 changed/new built record pages at 1440/375px (24 checks) have correct titles, full outcomes and citations, no overflow/broken images or captured page/console errors. Timeline interactions at 1440/390/375px cover sorting, filters, empty reset, reload and record/back navigation. Additional desktop/mobile checks cover keyboard, share disclosure, source lookup, Delhi mapping and About. Topic contrast minimum 6.56:1 in checked states. Screenshots inspected; ignored evidence/repeatable scripts are `output/playwright/oct15-*`. These are viewport checks, not physical-phone or service-availability measurements.
- README is the public-safe cloud handoff. No private key was used or transferred and no recurring research task was activated. The existing gallery-retention cron is unrelated and unchanged. The existing Git-triggered Vercel production project/domain were checked; final push SHA and live deployment evidence belong in the user handoff. No separate chat, PR, replacement pipeline or standalone deployment command was created.

## Session 282 - Restoration, release and further July-onward omissions

- Continued from clean `master` at `4da89dd`, matching `origin/master`, in `D:\CODE\modi-era-record`. Reused three bounded read-only research assignments for internet restoration, detention/release outcomes and other omissions; did not restart the completed ten-assignment audit. Root integrated all changes. After an app-server interruption, the saved diff was rechecked and only unfinished browser checks resumed.
- Added 14 records, 27 sources and eight mapped records: totals are 450 events, 1,414 sources and 248 state/UT-tagged records. All 436 prior event IDs, all 1,387 prior source entries and all prior mappings were preserved. Four existing event outcomes changed; no application code, dependencies, profiles, indicators or government-history data changed.
- Delhi internet restoration is now attributed to ABP Live's late-10-October report, not inferred from order expiry or Metro reopening. LPU restoration at 22:00 on 28 September is attributed to The Tribune. Neither establishes independently measured availability across every operator. Mumbai and Delhi releases remain dated police accounts; CJP organisers were excepted in the Delhi snapshot and Mumbai proceedings continued.
- New records cover separate Itarsi/Pune and Lal Mahal detention groups, lawyers' reported group releases, Ratna Singh's procedural dismissal and reported release, conflicting Sharjeel Imam interim-bail reports, OHCHR/India Geneva statements, three September Supreme Court judgments, EPFO coverage, the future UPI merchant-fee framework, future e-commerce rules, Malda newborn deaths and parliamentary healthcare recommendations. Counts from separate cohorts are not added together; release, bail, acquittal and completed compensation payments are kept distinct.
- Root and legal reviewer read the operative Deol, Mulla Afroz and Hari Dutta Sharma judgments. Government releases, the official UPI FAQ and NHRC notice were read. PRS is the verified healthcare-report source; the linked primary report's relevant pages timed out and its ledger entry says so. The original OHCHR page and mission post were not directly retrieved; accessible PTI and Indian Express reporting supports the public-statement entry. Publication dates are omitted when only an update date was established.
- Data/public mirrors and About/shell mirrors synchronized. `check:local` and `check` passed, including gallery/submission/moderation regressions and a 721-page Astro build. Existing warnings are unchanged: 67 pending URLs and 463 unreferenced sources. Preservation assertions and `git diff --check` passed.
- Playwright checked all 18 new/revised record pages at 1440px and 375px: 36 checks, no route/title/outcome/citation/overflow/broken-image failures or console/page errors. Search, date ordering, no-result recovery, reload, source-ledger lookup, Maharashtra mapping and About passed at 1440px and 390px. Screenshots were inspected. A stalled all-animation screenshot wait was replaced with deterministic screenshot animation handling in the ignored test helper, not application code. Evidence is under ignored `output/playwright/release-followup-*`; this is viewport testing, not physical-device evidence.
- Outstanding evidence: individual detention/release reconciliation, operator-level restoration measurements, Sharjeel's primary order and actual surrender, pending 11 October court outcomes, Malda's completed inquiry and implementation/payment follow-through. A late secondary allegation concerning advocate Fidal Tom was not independently corroborated and does not justify a universal lawyer-release claim. The separate reported CJP habeas filing had a later withdrawal clarification; it is not represented as a decided or ongoing official CJP case. Coverage remains curated, not exhaustive.
- Existing Git-triggered production workflow retained, with no separate deployment command, new pipeline or automation. Project/team/domain checked before release; final commit and actual live-domain verification belong in the user handoff.

## Session 281 - Ten-assignment audit of missing July–October events

- Began from clean `master` at `9c9f96e`, matching the remote, in the relocated `D:\CODE\modi-era-record` checkout. The original C: path remains absent. Ten bounded research assignments ran in concurrency-limited batches: protests, Parliament, courts, regional security, environment/public safety, social rights, press/digital rights, elections, economy/audits and a final omissions sweep. Agents researched read-only; canonical integration remained with the root agent.
- Added 39 records, 83 sources and 22 state/UT mappings, for totals of 436 events, 1,387 sources and 240 mapped records. Review window: 1 July–10 October 2026; review date: 11 October. All 397 previous event IDs and all previous source entries remain. Five existing records received sourced corrections or later outcomes; no unrelated code, dependencies, assets, indicators, profiles or state-government histories changed.
- The Metro record now includes DMRC's late-10-October reopening announcement reported by PTI. The related court entry includes the contempt filing and reported 11 October listing, not a contempt finding. The 20 July record distinguishes police and hospital injury snapshots, adds attributed pellet-review reporting, and removes unsupported crowd/radius precision without removing the protest or shutdown account. Historical corrections distinguish the 13 November 2024 demolition guidelines and 21 December 2025 assent announcement from the rural-employment law's 1 July 2026 commencement.
- Primary orders, Gazette material, RBI and ministry records are used where recovered. CAG FAME uses a labelled report mirror; the pension audit uses an archived official report plus indexed official tabling metadata whose live link was unavailable. Unknown original publication dates are omitted, not guessed from update timestamps. The Maharashtra notification and 9 October protest-petition dismissal remain explicitly attributed to reporting because original documents were not recovered.
- Independent legal/provenance read-back found no material defect within its reviewed scope. Economy read-back corrected the RBI's change of stance and BharatNet's non-operational-case denominator before release. Bail is not acquittal, announcements are not completed compliance, inquiry/audit findings are not convictions, and conflicting casualty or employment figures remain attributed and dated.
- Root/public data and fragment mirrors synchronized; shell composed. `check:local` and `check` passed, including gallery, submission and moderation regressions, with 707 Astro pages. The 67 pending URLs and 463 unreferenced-source warnings are unchanged inherited backlog, not new additions.
- Browser audit: all 44 new/revised standalone records at 1440px and 375px passed 88 loading/title/outcome/citation/overflow/broken-image checks without console or page errors. Timeline search and ascending/descending order, empty-state reset, reload, source-ledger lookup, Maharashtra mapping and About checkpoint passed at 1440px and 390px. Screenshots were inspected after entrance animations settled. Evidence and repeatable browser scripts are in ignored `output/playwright/july-gap-*`; this is viewport evidence, not physical-device testing or independent availability testing of every external URL.
- About/footer updated to the review date while retaining the 22 July state-government-history and 21 July jurisdiction-index review checkpoints. Final diff reviewed; normal push targets `origin/master`, with live deployment verification recorded in the user handoff.
- Remaining research gaps: operator-level mobile-internet restoration, reconciled October detention/release totals, the pending transport hearing and inquiry outcomes, and stronger primary documents for report-only entries. The release does not assert exhaustive coverage or live transport advice. No separate deployment command, automation or new sidebar chat was created.

## Session 280 - Research update through 10 October 2026

- Recovered the relocated authoritative checkout at `D:\CODE\modi-era-record`, clean `master` at `c043739` matching `origin/master`. The former C: checkout path no longer exists. Preserved every pre-existing event, source, mapping and route.
- Added 27 events, 49 sources and 20 mappings for 26 July–10 October: July protest agreement and judicial follow-ups; October detentions, journalist accounts, Metro/rail restrictions and the four-kilometre mobile-data order; digital-speech measures; and eight state-level/institutional developments. New source entries carry publication and retrieval dates.
- Legal review retained the limited 2,873-person investigation exception as a police allegation, the suicide-bereaved-family scope of the compensation direction, the inquiry's actual priorities, and the distinction between an announced release and a verified completed release. The Akriti Chaudhary entry includes the subsequent Supreme Court stay and compensation reversal.
- The Metro record distinguishes the 57-to-45 revision, station gate access from network closure, the later 10 pm extension, and the absence of independent restoration confirmation. October detention totals remain unresolved rather than fabricated. These records are not live travel advice.
- Updated About/footer freshness and the inactive splash; preserved the separate 22 July state-government checkpoint and 21 July jurisdiction-index review metadata. Reused existing topic categories and kept nuanced evidence statuses. Synchronized root/public mirrors and generated shell markup.
- Strengthened mirror/source-date/source-list validation. Baseline plus six in-memory negative fixtures passed without modifying data. Existing 67 pending URLs and 463 unreferenced sources are unchanged, outside this release's scope.
- `check:local` and `check` passed, including gallery/submission/moderation regressions and an Astro build of 668 pages. All 27 new standalone records passed desktop/mobile checks (54 checks, no route, source-link, overflow, broken-image or console/page errors); timeline search/order/reset and citation copy were exercised. Local evidence is under ignored `output/playwright/`.
- Visual review found clipped source titles on narrow standalone records; a scoped wrapping rule fixes them. Browser observations are desktop/mobile viewport evidence, not physical-device testing. No independent hosting deployment command was issued.
- Final 1440px/375px checks passed for home, About and the revised Metro record, including untruncated source labels and the fixed research date after midnight. The source-ledger filter returns the new shutdown source, and Delhi's state timeline includes the new mapped records. State selection still resets on full reload (pre-existing behaviour; no persistence change was made).

## Session 275 - IT Rules and Digital Media Oversight

- Added the 2021 IT Rules record covering intermediary compliance, grievance obligations, and digital-news/OTT oversight.
- Included MeitY, PRS, and PIB sources and separated the government's stated objectives from digital-rights and free-expression concerns.
- Recreated this log because the previous AGENTLOG.md was absent from the current workspace.
- No push or commit performed.

## Session 278 - Voices and record mobile layout pass

- Turned the voices issue-coverage index into a compact horizontal scroller on narrow screens; it now uses 107px instead of roughly 401px before the filters.
- Fixed the voices reset control baseline so it no longer overlaps the order selector on mobile.
- Changed standalone record-page sharing to a two-column mobile grid so all seven actions remain visible and tappable.
- Added the standalone record stylesheet-cascade correction to the root Astro manifest.
- Smoke-tested all primary routes at 1440px and 390px: no console errors, no page errors, and no horizontal overflow reported.
- `npm.cmd run check` passed: 370 events, 134 indicators, 250 voices, 1,255 sources, and 640 static pages built.
- No push or commit performed.

## Session 277 - Desktop filter proportions and reset accessibility

- Corrected the desktop timeline filter grid so the search field keeps enough width for its placeholder and the advanced filters remain balanced beside sort order.
- Prevented the inactive desktop reset control from consuming a forced 44px column while retaining the icon-only reset target on mobile.
- Added an explicit `aria-label` to the reset control in the route and generated shell markup.
- Rebuilt and smoke-tested desktop and 390px mobile views with no console errors or horizontal overflow.
- `npm.cmd run check` passed: 370 events, 134 indicators, 250 voices, 1,255 sources, and 640 static pages built.
- No push or commit performed.

## Session 276 - PMLA record and filter/rail layout

- Added the 27 July 2022 Supreme Court PMLA judgment record with the reported judgment text and an Indian Express legal analysis.
- Fixed the timeline search reset control so it no longer creates a stray desktop row or a tall mobile filter block.
- Added a shared timeline-axis CSS variable so year markers, event markers, and connecting lines use one centre coordinate.
- Synced `data/events.json` and `data/sources.json` to `public/data/`.
- `npm.cmd run check` passed: 370 events, 134 indicators, 250 voices, 1,255 sources, and 640 static pages built.
- No push or commit performed.

## Session 279 - Local-only route error audit

- Fixed the gallery's static-host warning: `/api/gallery` is now skipped on `localhost` and `127.0.0.1`, so the gallery no longer tries to parse the static HTML fallback as JSON.
- Prevented the localhost submission flow from loading the Supabase CDN; drafts stay in browser storage during local work.
- Removed remote Google Fonts links from the local shell and static fallback pages; the existing system font fallbacks remain in place.
- Rebuilt and checked all 18 primary routes at desktop and 390px mobile sizes: 36 checks, zero navigation errors, zero console errors, and zero horizontal-overflow failures.
- Exercised the submission form locally and confirmed a draft saves without a network request; temporary validation drafts were removed afterward.
- `npm.cmd run check` passed: 370 events, 134 indicators, 250 voices, 1,255 sources, and 640 static pages built.
- No push or commit performed.
