# V5 MIGRATION PREAMBLE — supersedes any V2/V3/V4 assumptions below

**No production import has been performed or verified.** The full imported baseline is 101 CS50x + 595 core + 70 optional FDE tasks (766 unique IDs), and 34 course goals. In V5 we changed **only** `sort_order` for **33 optional core lesson additions**. The eight uploaded reviewer files are included as audit evidence; they are not an automatic database patch.

1. Before anything, back up DB/progress/session metadata and inspect StudyDock's **actual** importer schema/upsert semantics (not provided).
2. If CS50x/core/elective already exists in the database, **do not bulk re-import** the full V5 CSVs. Apply optional ordering changes only through a tested application mutation or migration that preserves checked/status/dates; otherwise leave the DB as-is.
3. For a **brand-new** staged import, use V5 `core_33_weeks/plan_template.csv` and `core_33_weeks/ADDITIONS_ONLY_plan.csv` (no duplicate per-week `sort_order`). CS50x and FDE import files are unchanged from V4.
4. For already-present optional extra lessons, `audits/V5_OPTIONAL_SORT_ORDER_CHANGES_REVIEW_ONLY.csv` records the old/new value, but it is a **review-only 5-column patch**, not a StudyDock CSV import file. Do not import it as a plan.
5. Run `python3 scripts/validate_v5_integrated.py`, and stage-test preservation of completed task state, notes, dates, linked study sessions and course-progress records. Never rename IDs or force `initial_checked=false` onto existing DB rows.
6. **V5 weekly effort, Git/PR checklists, debugging budgets, 12 FDE revisits and Anthropic priority changes are tracking/Markdown enhancements**, not extra imported required tasks.

---

## Legacy migration guidance (historical; preamble overrides conflicts)

# Safe StudyDock Migration — 45-Week Combined Roadmap

## What is included

- **Separate CS50x plan:** `cs50x-2026-foundation-12-week` — 12 weeks, 101 task rows, 1 course goal. New deterministic IDs; no collision with existing core.
- **Existing core:** `product-engineer-33-week` — 33 weeks, original **557 task IDs and 18 course IDs preserved**; select descriptions and five blank DSA targets are updated (see V2 section). 38 Gemini lesson suggestions added as **optional** tasks, plus 2 optional course goals.
- **AI/FDE elective:** the separate previously imported 6-week plan is included without modifications. Its labels refer to the old Weeks 34–39; chronologically it begins **after Week 45** (or after 47 with buffer).

## Recommended import order

1. Back up PostgreSQL / export completed task IDs, actual study sessions and existing course progress.
2. **Import ONLY `cs50x_12_weeks/plan_template.csv` and `cs50x_12_weeks/courses_template.csv`** as a separate new plan (if the app supports new-plan imports). Verify 12 weeks, 101 tasks, and one goal.
3. Set CS50x as the active plan / preferred plan in the app; leave the core alone until you have met the CS50x gate.
4. Keep the existing 33-week plan unchanged now. When you want extra optional lessons, inspect importer semantics. Prefer `core_33_weeks/ADDITIONS_ONLY_plan.csv` and `ADDITIONS_ONLY_courses.csv` **only if** the importer supports additive/upsert semantics. Otherwise use the full replacement **only after** backing up and verifying it preserves historical progress.
5. Do **not** import `ORIGINAL_*` files if the corresponding core plan is already imported. These are snapshots for checksum/ID reconciliation.
6. Do not execute the Grok/Gemini suggested SQL week-renumbering. Existing core `week_number` 1–33 and IDs must remain unchanged. Chronological order is presented in the new master Markdown; app UI ordering across separate plans depends on app features.

## Course and task ID contract

- Core slug remains `product-engineer-33-week`.
- Existing core rows: **557**; existing core course goals: **18**.
- All existing IDs, required flags and original video assignments are unchanged; select task descriptions and five blank DSA numeric targets are updated in the V2 CSV (see `audits/existing_task_description_changes.csv`). 
- New supplemental lesson IDs reuse Gemini's exact proposed IDs and are **optional**, protecting phase exit gates and 16-hour budgets.
- CS50x slug: `cs50x-2026-foundation-12-week`; week IDs: `cs50x-2026-foundation-12-week-w01`...`-w12`.
- UTF-8 **without BOM**, same exact 19 plan fields and 10 course fields as the current import.

## DSA targets

The original plan has two DSA slots weekly, or 66 across 33 core weeks. Some original `dsa_target_count` cells are blank. To prevent silent changes to already imported records, a **metadata-only proposal** is provided at `audits/core_dsa_metadata_patch_PROPOSAL_ONLY.csv`. The 66-slot registry is a tracking aid, not a claim that 66 unique problems are already named or solved. Do not double-count CS50x problem sets.

## Risk flags

- No direct StudyDock parser or database connection was provided. Compatibility is based on CSV header/ID verification; import behavior **has not been tested live**.
- CS50x lecture/workshop/video durations are not in your locally measured catalog. The 12-week 16h budget is **estimated**, and some assignments may need extra time.
- The 38 optional Gemini video suggestions have verified paths and measured local durations, but optional viewing may make some existing core weeks heavier. See `audits/core_measured_video_workload.csv`.
- Some CSS filenames in the verified catalog have `.mp4.mp4` while StudyDock references `.mp4`; these alias matches are recorded in `audits/media_path_aliases.csv` and the existing task strings remain unchanged.
- Actual CS50x gradebook progress, course completion and personal study speed are unknown until you record evidence.

## V2: existing task description enhancements

This version modifies **description text only** on existing study task rows, plus five previously blank numeric DSA target cells. It does not change IDs, required flags, task counts, video assignments, or core course goals. Importer behavior for existing rows has not been tested; do NOT assume reimport is a safe upsert.

1. Keep the original StudyDock plan unchanged until you take a DB backup and run a staging import.
2. Inspect `audits/existing_task_description_changes.csv`.
3. If duplicate IDs are rejected: do not reimport. Use the Markdown tracker and standalone audit CSVs, or a supported app edit workflow.
4. If updates by task ID are supported: verify completion status, timestamps, notes, and study-session links before/after.
5. CS50x can still be imported as a fresh separate plan if not already imported; if previously imported, treat it the same way as core and test update behavior.
6. Never use a CSV importer to reset progress. The standalone DSA and debugging logs are planning templates, not replacements for app data.


## V3: Importing the FDE optional specialization updates

- The 12-week CS50x and 33-week core plan files are **byte-for-byte unchanged** from V2, including IDs, required flags and descriptions. If they are already imported, do not re-import.
- The optional AI/FDE plan retains all **42 original rows** and adds **18 `required=false` evidence checkpoints** (60 rows total); the core and CS50x plan slugs do not change.
- The V3 optional course-goals file has the original four goals from the prior optional bundle, plus one case-study milestone. If your optional plan is already imported, check for duplicate course IDs.
- For a **new** optional plan: after DB backup, test both optional `plan_template.csv` and `courses_template.csv` on staging; confirm 6 weeks / 60 tasks / 5 goals before production.
- For an **existing** optional plan: do not assume re-import is an upsert. First back up and run a staging dry-run. Use `ADDITIONS_ONLY_FDE_CHECKPOINTS.csv` and `ADDITIONS_ONLY_course_goals.csv` only if the importer supports additive import. Otherwise track new checkpoints from Markdown and CSV externally.
- Keep internal `week_number` 1–6 and original `week_id` untouched. Legacy text labels 34–39 now correspond to chronological Weeks 46–51 after the CS50x-first 45-week plan.
- FDE checkpoints are optional and intended to be covered by existing week-implementation/testing/documentation time. Do not treat a 60-row plan as 60 full standalone learning sessions.
- Validate locally: `python3 scripts/validate_bundle.py && python3 scripts/validate_v2.py && python3 scripts/validate_fde_v3.py`.


## V4 integrated update — Anthropic public resources, 2026-11-20

**This section supersedes older V3 statements that the FDE elective is unchanged.** The CS50x and core CSVs *remain byte-for-byte unchanged*. The elective has 70 rows: 60 unchanged V3 rows and 10 new optional (`required=false`) rows. Course goals: 5 unchanged V3 and 8 optional new (13 total).

- Already imported V3 elective? **Do not re-import** the full V4 files until the real importer has been tested to update by stable task/course ID without resetting completion. Preserve checked state, completion dates, notes, study sessions, course percentages and duplicates.
- For an importer with verified additive semantics, stage-test `optional_ai_fde_6_weeks/ADDITIONS_ONLY_ANTHROPIC_V4_tasks.csv` and `.../ADDITIONS_ONLY_ANTHROPIC_V4_course_goals.csv`. Verify the week label/sort and IDs, then consider the live import after a backup.
- If it rejects duplicate IDs or does replace-all imports, leave the live plan unchanged and track these resources in Markdown until a safe migration path is implemented.
- New to the elective? Stage-test `optional_ai_fde_6_weeks/plan_template.csv` and `courses_template.csv`, which include all 70 tasks and 13 course goals. The optional 45-week main plan is independent.
- The V3 snapshots have `DO_NOT_IMPORT` in their filenames, and historical validation script `validate_fde_v3.py` expects the old counts. Run `python3 scripts/validate_v4_integrated.py` instead.
- You do **not** need to re-import CS50x or core just to receive these elective changes. Do **not** renumber any week IDs or set tasks checked.
