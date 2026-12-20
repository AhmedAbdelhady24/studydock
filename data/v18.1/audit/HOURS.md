# Workload audit: count seconds, not chapters

**There is no defensible all-in finish date.** At 15–20 focused hours per week, v17’s Stage 2 local videos alone occupy 3.98–5.31 weeks E if nothing else is done. A normal study week includes much more than video. The project is not free time hidden inside that number.

M = measured local 1× media recorded on 18 December 2026, or a sum of it. V is full_video_catalog.csv and F is course_summary.csv; the full evidence key is in [the review](REVIEW-v17.md). E = planning estimate or a conditional pace, not observed effort. U = unknown. Counts are inventory or selections, not hours. Catalog times were not measured again from the original media. Times are rounded for display only. Do not add a subtotal to its own components or sum the sensitivity cases.

| v17 | Catalog playback at 1× | Study workload with stated basis | What still cannot be priced |
|---|---:|---|---|
| S1 · CS50x | U | E 147.4–282.5 h from W and v16 allowances; E 200.0 h old central estimate. E 7.4–18.8 focused weeks at the stated capacity. | Problem-set attempts, project scope and unknown progress. Course media are not in V. |
| S2 · application | M 79.585 h, 949 files | E 179.4–209.5 h narrow subtotal. E 264.7–354.4 h **instead** if borrowing a comparable project lab and AI-3 allowance. | Remaining coding practice, feedback, debugging, readings, external topics, security, rework and full AI-1/2 share. Neither subtotal is a forecast. |
| S3 · AI/FDE | U | E 81.2–133.6 h historical partial proxy. Zoomcamp scenario E 24–45 h separately. | No measured AI course times. New references, repeats, provider access, implementation scope, deployment and user iteration. Do not sum overlapping assignments. |
| S4 · independent depth | M 45.632 h, 345 files | E 57.5–72.6 h for that media plus problem proxy only. | Books, advanced design, optional builds and depth remain open-ended. |

**Local-only reconciliation:** 1,294 distinct files, 450,781.27 seconds M, 125.217 h M across S2 and S4. S1 and S3 have no local assignments in this interpretation. Their effort is unknown, not zero. v18’s proposed early library is 947 clips, 75.186 h M, a 4.399 h M reduction from S2 after reallocation. This compares local playback pools, not total work or a mandatory sequential watch list.

## Measured selections


| Course family | v16 files / M h | v17 S2 files / M h | v17 S4 files / M h | v18 early pool files / M h |
|---|---|---|---|---|
| Hard Parts v3 | 54 / 9.7232 | 54 / 9.7232 | Not selected | 54 / 9.7232 |
| TS Pro Essentials | 369 / 10.9855 | 369 / 10.9855 | Not selected | 369 / 10.9855 |
| Epic React v2 | 411 / 26.7935 | 203 / 7.5952 | 208 / 19.1983 | 203 / 7.5952 |
| CSS for JS | 180 / 21.3049 | 83 / 7.8524 | 96 / 13.3323 | 84 / 7.9726 |
| NestJS Fundamentals | 77 / 5.0063 | 65 / 4.1371 | Not selected | 68 / 4.4258 |
| Tomray | 60 / 18.3346 | 40 / 12.5098 | 19 / 5.5016 | 12 / 4.0410 |
| NeetCode Beginners | 35 / 8.3629 | 35 / 8.3629 | Not selected | 35 / 8.3629 |
| NeetCode Advanced | 22 / 7.5999 | Not selected | 22 / 7.5999 | 5 / 1.1587 |
| NeetCode Design | 20 / 5.1491 | 20 / 5.1491 | Not selected | 20 / 5.1491 |
| Intro to Node v3 | Not selected | 28 / 4.2112 | Not selected | 24 / 3.6560 |
| Testing Fundamentals | Not selected | 29 / 4.4998 | Not selected | 27 / 4.2105 |
| Playwright | Not selected | 23 / 4.5588 | Not selected | 20 / 3.7427 |
| SQL & PostgreSQL | Not selected | Not selected | Not selected | 26 / 4.1628 |
| Ultimate Patterns Pt 1 | Not selected | Not selected | Not selected | Not selected |
| Measured scope | 1228 / 113.2597 | 949 / 79.5849 | 345 / 45.6321 | 947 / 75.1859 |

The [per-file crosswalk](catalog-crosswalk.csv) joins each selected video to the source row. Sum `seconds_M` for the relevant stage, divide by 3,600, and round once. The workbook’s Video ledger uses grouped source rows and the same arithmetic; Runtime and Phases reconcile to that ledger. A single failed probe in a different algorithms course is outside every selection.

## Ambiguity changes the result

- **Tomray.** Read “testing and deploy” to include 36–39, 49–52 and 60. These add 3.285 h M above the literal numbered S2 keep list. The earlier tests and CI/deploys at 12–14 and 24–27 already fall inside 1–27. File 54 is not a deploy and has no assignment. The explicitly deferred 28–35, 40–43, 47–48, 53, 55–56 and 58–59 are 19 files / 5.5016 h M. This verifies 5.5 h to one decimal, but it is a deferral if S4 includes it.
- **S2 sensitivity.** Explicit numbers only (not the whole request): 76.300 h M. With the test/deploy extras: 79.585. Include the separate CSS Intro (0.120 h M) and Tomray 54 (0.323 h M) and the scope rises to 80.028 h M. Do not silently include either. Nest 18–28 is a subset of 1–68, not another database course.
- **S4 sensitivity.** Discard the Tomray projects entirely: 40.130 h M. Defer the stated list: 45.632. Add one copy of Ultimate Design Patterns Part 1: 49.674 h M. The earlier plan uses Head First chapters, so the extra video course is not assumed. Catalog metadata for the additional copy matches but binary identity is unknown. Watching whole projects again would be extra replay, not new unique files.
- **CSS and Epic.** The Introduction is not module 0. Sparse video numbers do not prove missing readings. HTML work is U. React folder 4 is Suspense, 5 Patterns, 6 Performance, 7 Server Components and 8 interviews. Website lessons are not MP4 counts. Preserve distinct same-name files; do not deduplicate by title.

### Tomray project boundaries


| Local numbers | What the titles actually cover | v17 disposition | M h |
|---|---|---|---|
| 1-11 | Pj 1: setup, lifecycle and DI | S2 | 2.0389 |
| 12-14 | Pj 1: E2E, pipeline and Railway | S2, inside 1–27 | 0.9047 |
| 15-20 | Pj 2: setup, config, response, security and logs | S2 | 1.6830 |
| 21-27 | Pj 2: Compose, Prisma, Redis, tests and deploy | S2 | 2.8050 |
| 28-35 | Pj 3: URL shortener, API key | S4 | 2.7940 |
| 36-39 | Pj 3: tests, E2E and deploy | S2 by description | 1.7016 |
| 40-43 | Pj 4: property listings and file intake | S4 | 1.0460 |
| 44-46 | Pj 4: Bull, dashboard and file processing | S2, prerequisite cut | 1.1800 |
| 47-48 | Pj 4: object storage and reference | S4 | 0.7201 |
| 49-52 | Pj 4: tests and deploy | S2 by description | 1.3531 |
| 53 | Pj 5: preview | S4 | 0.0526 |
| 54 | Pj 5: monorepo | Unassigned | 0.3232 |
| 55-56 | Pj 5: frontend and Google auth | S4 | 0.4627 |
| 57 | Pj 5: browser sessions | S2, setup cut | 0.6135 |
| 58-59 | Pj 5: HTTP and WebSockets | S4 | 0.4262 |
| 60 | Pj 5: deploy | S2 by description | 0.2299 |

## How the old discrepancy arises

SOURCES.md describes the origin and columns. V has 2,488 rows, 2,487 usable durations and one unreadable video; known catalog duration is 282.65752 h M, including unrelated inventory. The v16 subset is seven families in nine course directories. All 87 coverage blocks reconcile with the catalog, with no row assigned twice. All 172 F rows reconcile by folder counts, rounded time, unknowns, assignments and phase lists. Use Y’s `courses[].coverage` and folder-specific numbers, not copied index text. The actual phase counter errors P14 66→73, P21 78→84, P28 30→23 and P30 17→11 cancel in the total. See [phase detail](phase-crosswalk.csv).

P §6 cites a bundle catalog that SOURCES.md says is absent. G lines 277–279 instead store the inputs directly. NeetCode is entered as 13.51 + 7.60 + 5.15 = 26.26 h claimed. The measured Beginners and Design courses together are 13.51203 h M; the measured Advanced course is 7.59985 h M. This strongly suggests System Design was counted twice. Directly measured NeetCode is 21.11189 h M, not 26.26. The whole v16 subset is 1,228 files = 407,735.05 seconds = 113.25974 h M, or 113.3 h to one decimal. The difference from the 118.4 claim is 5.14026 h. Summing individually rounded F hours gives 113.24, a rounding artifact rather than the authoritative M total.

## How to reproduce the estimates

1. **Old model, not recommended.** G `capacity()` computes (W core total minus W DSA) / 40.7 historic video h. The E low/central/high multipliers are 6.64619, 9.66585 and 13.83538. The central example is (489.0 − 95.6) / 40.7, applied to the old base, then the model adds Eloquent and separate components. P §6 labels the result an estimate. Under this model the old with-gaps total is E 1,173.5–2,301.6 h with central E 1,622.8. Changing only the video input gives E 1,139.3–2,230.4 h with central E 1,573.1. The central difference, E 49.69 h, is a model artifact, not study hours recovered. Do not use either total for v17. Even the high baseline includes a different amount of optional reading.
2. **CS50x.** W1–12 gives E 139.4/188.0/264.5 h. G adds E 8/12/18 h for sections and shorts, some possibly already represented. The separate `cs50x_estimated_workload.csv` sums to E 180 h and marks durations unmeasured; it is not additional work. [Harvard’s FAQ](https://cs50.harvard.edu/x/2026/faqs/) suggests E 10–20 h per week’s problem sets. Across ten sets this alone is E 100–200 h; the optimistic all-in plan is fragile. No automatic 20% derating of already focused time.
3. **Eloquent and exercises.** The Y book blocks total E 96 h core plus E 32 h optional. Blocks 12, 14, 17, 19 remove E 5 + 7 + 4 + 4 = 20 h from the core, leaving E 76. Actual chapters: 16, 17, 19 and 21. Ch7 project remains. Ch12 was optional block 9. The 8 h Node block moved while its metadata did not. The book estimates include exercises and are not video hours.
4. **Problems.** Apply the original W core DSA budgets E 65.4/95.6/148.4 h proportionally to 24 and 12 of 66, with revisits. This yields S2 E 23.78–53.96 h and S4 E 11.89–26.98 h. Uniform effort per problem is weak; harder tasks, cold redos and unfamiliar proofs will move these numbers.
5. **Application sensitivity.** The narrow subtotal is M local playback plus E book and problem work. To show how much is left out, add only W’s build/lab columns for chronological weeks 20–23, 28–30, 32–34, 37–38 (E 72.0–125.5 h), plus W46’s net importer proxy (E 13.3–19.4 h). They were chosen for comparable UI, identity, data, Nest, browser checks, deployment and Python work. This alternative assumes no double count with exercises. It excludes unrelated frameworks, additional review, debugging, model work and other unknowns; it is neither a lower bound nor a prediction.
6. **AI workload.** P §6 plus G: original AI work excluding DSA E 77.5/88.2/114.0 h, plus E 30/42/58 for gaps. Across both stages E 107.5–172.0 h, not an S3 estimate. Separate W46 for S2, W47 and W49–51 plus the old gap estimates for S3, and W48 for shared structured output (E 13.0–19.0 h) with no invented per-step split. W already mentions optional provider study. Old AWS assumptions do not establish ECS effort.
7. **New external work.** The [Zoomcamp pace guide](https://datatalks.club/docs/courses/llm-zoomcamp/curriculum/) lists E 3–5 h video, 3–5 h practice and 2–5 h homework in a typical week. If each selected module occupies one typical week, E 24–45 h across the three is a sensitivity only. M2 can take longer. Lessons reused for app work are not additive. Exact AI-1/2 overlap, security selection, books, CS50P excerpts, MIT subset, provider work, cloud debugging and adoption time remain U.

Record focused time by task class. Reforecast unfinished tasks from actual comparable work rather than applying a multiplier to all media. A calendar promise is not supported by progress.md.
