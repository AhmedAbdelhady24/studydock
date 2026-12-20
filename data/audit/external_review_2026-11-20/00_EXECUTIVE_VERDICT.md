# 00 — Executive Verdict

**Verdict: APPROVE WITH SMALL REVISIONS.** The roadmap is structurally sound and unusually careful about identity-preservation. It is not a candidate for redesign. The problems are optimistic time budgets, one unverified import path, and an FDE overlay that is bigger than it needs to be.

Audit date: 2026-11-20. Inputs: your ZIP (`..._V4_Integrated_Complete.zip`, 58 files), the uploaded V4 Markdown, and the audit prompt. No live StudyDock access, no importer code, no study logs, no local media files (catalog metadata only).

## Ratings (0–10)

| Dimension | Score | Why |
|---|---|---|
| Learning quality | **8.0** | CS50x first and complete; high practice-to-lecture ratio (measured required video averages 1.2 h/week); sensible JS→TS→React→Node/SQL→labs→deploy order; strict "without AI" exit gates. Docked for no Git/PR practice, thin debug/design time budgets, and a React priority inversion (see issue 6). |
| Actual feasibility at 15–18 h/wk | **6.0** | 45 weeks works only in my likely case with zero slack (~677 h). CS50x weeks 4–5 likely exceed 17 h. Pessimistic case is ~61 weeks. |
| Import readiness | **7.0** | Integrity checks pass (below). Docked because upsert behaviour is unknown, 11 sort-order collisions exist in the optional additions, and two bundled validators/docs are stale. |
| FDE target relevance | **5.5** | Good as a skills simulation; cannot evidence what current postings weigh most (production adoption, 5+/7+ years). Honest caveats already in your matrix. |

## What I verified (evidence)

- **Baseline matches your checkpoints:** CS50x 101 tasks / 1 goal; core 595 rows = 557 original + 38 optional / 20 goals; elective 70 rows = 60 preserved + 10 new optional / 13 goals (5 + 8); 66 named DSA problems.
- **IDs:** zero duplicate `task_id` within or across the three plans; 12 / 33 / 6 distinct `week_id`s; every `initial_checked` is `false`; UTF-8, no BOM in every CSV.
- **Preservation:** all 557 original core IDs and all 60 V3 elective rows are present; the only field changes are `description` (99 rows) and `dsa_target_count` (5 rows). Original `required` flags unchanged. All 38 core additions and all 28 added elective rows are `required=false`.
- **Manifest:** all 58 SHA-256 hashes match.
- **Media:** all 350 scheduled local-video references resolve directly to the catalog (0 via alias, 0 missing); 320 unique files; 30 repeated assignments. Required: 247 videos / 40.70 h. Optional: 103 videos / 16.23 h. The 1 invalid file (`7. Depth-First Delete.mp4`) is not scheduled.
- **DSA:** 66 unique LeetCode IDs, titles, and URLs; 48 Medium / 18 Easy; spaced review at +2/+6/+12 weeks encoded.
- **Validators:** `validate_bundle.py`, `validate_v2.py`, `validate_v4_integrated.py` pass. `validate_fde_v3.py` **fails** (hard-coded 60/42/18 counts vs the 70-row V4 file); the report calls it historical, but it should not ship as a passing-looking script.

*Note on counts:* the elective file has 70 rows: 42 original + 18 V3 optional + 10 V4 optional.

## Top 10 issues (by severity)

| # | Sev | Issue | Evidence |
|---|---|---|---|
| 1 | **High** | CS50x pset budget sits below Harvard's own range. Roadmap allots 8–10 h/week to psets; CS50's FAQ says to estimate 10–20 h/week for problem sets. Likely week 4 ≈ 18.8 h, week 5 ≈ 17.8 h. | `cs50x_estimated_workload.csv`; cs50.harvard.edu/x/2026/faqs |
| 2 | **High** | "45 weeks" has no slack. Likely 677 h ≈ 42 wk at 16 h/wk but exactly 45 wk only at 15 h/wk. Plan 47; treat 45 as the good case. | `06_WEEKLY_WORKLOAD_RECONCILED.csv` |
| 3 | **High** | Import safety is unverified. No importer code supplied, so upsert/dedup behaviour and completion-state preservation are unknown. Core/CS50x reimport is unnecessary if already imported; use additions-only files, on staging first. | `07_STUDYDOCK_IMPORT_AUDIT.md` |
| 4 | Med | Debug/design budgets are fixed at 15–20 / 20 min for all 33 core weeks, including W16 authorization regression, W22 job retry, W26 Docker readiness, W30 LLD mock. "Evidence + regression test" lives only in audit CSV columns that StudyDock tasks cannot enforce. | `weekly_debugging_drills.csv`, `weekly_design_pattern_checkpoints.csv` |
| 5 | Med | Anthropic overlay is larger than its incremental value. 8 optional tasks, durations conflict with the vendor's own listing, Platform 101 needs a Console key plus prepaid credit, the MCP course is Python while FeedbackHub is TypeScript. Keep 2 Academy items plus the 2 public-alternative deliverables; skip or defer the other 6. | `05_FDE_ANTHROPIC_INTEGRATION.md` |
| 6 | Med | React priority inversion. Epic React v2 is "primary" but has 12 required videos / 0.42 h scheduled; Complete Intro React v9, "reference only", has 16 required / 2.85 h. Same pattern for Total TypeScript (21 required / 0.65 h of 369 files). The true load is unmeasured exercises. | `core_video_coverage.csv`; my recomputation |
| 7 | Med | Provenance of some scheduled library folders. Two catalog folders carry third-party aggregator tags in their names (`[FreeCoursesOnline.Me]`, `[ DevCourseWeb.com ]`), and one of them (NeetCode System Design, 10 required videos / 3.0 h) is required in W31. I cannot judge licensing from file names; check how you obtained them, and do not make required work depend on them. | `full_video_catalog.csv` |
| 8 | Med | No Git / pull-request / code-review practice anywhere in the roadmap text. | grep of V4 Markdown |
| 9 | Low-Med | Stale and conflicting documents. V4 §7 table says 312 assignments / 65 optional / 11.22 h; CSV says 350 / 103 / 16.23 h. The uploaded Markdown and the ZIP's Markdown differ in title and §9 (screenshot-based vs "verified V4 resources"). | diff of the two `.md` files |
| 10 | Low | Small data-hygiene items: 11 duplicate `(week_id, sort_order)` pairs involving optional additions; 4 core rows use `category=other`; "The Last Algorithms Course" goal targets 75–100% though only optional videos (4 of 8 local files for the 2022 course) are scheduled; the 6 elective weeks add 12 unnamed DSA problems outside the 66-slot registry; core file rows are not week-ordered (additions appended at the end). | CSV checks |

## Things that are right and should not change

CS50x first and unabridged; Gradebook as the completion test; additions-only delta files; "no purchases"; FeedbackHub as the single flagship with Nest/Next as bounded labs; honest labelling of simulated customer evidence; 66 named problems with distinct IDs and spaced review.

## What I could not verify

Importer behaviour; actual study hours; 2026 CS50x pset list pages (I confirmed "ten problem sets" and the week list on the syllabus, not each pset's content); CS50 academic-honesty page (fetch failed); the three partner-only Anthropic courses; the Abu Dhabi OpenAI posting cited in your matrix; AI SDK / Next.js / NestJS / Drizzle current docs (not checked; no claim made about them).

## Next step

Approve the revisions in `08_PROPOSED_CHANGES.md` (all Markdown-first, zero imported-ID changes), then run `09_OPTIONAL_PATCHES/staging_preflight.py` before any import.
