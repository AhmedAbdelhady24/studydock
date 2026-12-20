# StudyDock — 45-Week Product Engineer Combined Plan

**This is a proposed import bundle, not a live database update.**

- **12-week CS50x-first foundation** (extend to 14 if needed). Official requirements: 10 problem sets + final project, grades >=70%, certificate milestone.
- **33-week Product Engineer core** preserved, with 38 extra Gemini-sourced optional videos.
- **6-week optional AI/FDE track** preserved as a separate plan; no rewriting of older IDs.
- **Estimated primary duration:** 45 weeks (47 with CS50x buffer); optional AI/FDE adds 6 more.
- **Additional courses to buy:** none recommended.

## Files

| Path | Content |
|---|---|
| `PRODUCT_ENGINEER_45_WEEK_MASTER_ROADMAP.md` | Single detailed 45-week learning document (all core video lessons/checklists included) |
| `cs50x_12_weeks/CS50X_12_WEEK_TRACKER.md` | Motivating 12-week CS50x focus tracker |
| `cs50x_12_weeks/plan_template.csv` | 101 new task rows, separate plan slug |
| `cs50x_12_weeks/courses_template.csv` | Full CS50x completion goal |
| `core_33_weeks/plan_template.csv` | 595 rows: 557 original + 38 optional additions |
| `core_33_weeks/courses_template.csv` | 20 rows: 18 original + 2 optional supplements |
| `core_33_weeks/ADDITIONS_ONLY_*.csv` | Additive optional lessons / course goals, **only if importer supports safe upserts** |
| `core_33_weeks/ORIGINAL_*.csv` | Historical originals for ID comparison; don't re-import |
| `optional_ai_fde_6_weeks/` | Unchanged existing optional track |
| `audits/core_measured_video_workload.csv` | Measured required/optional local viewing hours; excludes unmeasured exercises |
| `audits/cs50x_estimated_workload.csv` | Transparent estimated budget for CS50x; **not ffprobe-measured** |
| `audits/core_dsa_66_slot_registry.csv` | Weekly interview-problem slots (not pre-filled or completed) |
| `audits/core_dsa_metadata_patch_APPLIED_V2_REFERENCE.csv` | Historical reference for the five corrected DSA counts; applied in V2 CSV |
| `MIGRATION_GUIDE.md` | Safe import and rollback checklist |
| `scripts/validate_bundle.py` | Reproducible ID/schema/BOM/media audit |

## Curriculum integrity

- Original core **task IDs, required flags, weeks, video references and course goals** are untouched. Existing task descriptions are enhanced, and five blank DSA targets are filled; see `audits/existing_task_description_changes.csv`.
- New CS50x IDs do not collide with the old core or AI/FDE IDs.
- All scheduled local media references resolve to the provided measured catalog (a small set of physical `.mp4.mp4` filenames are treated as documented aliases; existing task strings are preserved).
- No progress, academic assessment grades or course completion has been fabricated.
- Sources: Grok and Gemini uploaded audits, original StudyDock core and optional AI/FDE imports, full video library metadata, official CS50x 2026 site.

Read **`MIGRATION_GUIDE.md`** before importing anything.

## V2 integrated practice

- Weekly debugging: 45 drills tracked through **existing** task IDs (`audits/weekly_debugging_drills.csv`).
- Named DSA: 66 unique problem slots with LeetCode problem URLs, difficulty, pattern and +2/+6/+12-week revisits (`audits/named_dsa_problem_registry.csv`).
- Design patterns: 33 applied core checkpoints plus 12 introductory CS50x design checks.
- `ENHANCEMENTS_V2.md` explains how these work without additional hours or new mandatory tasks.
- **Imported task descriptions** were enriched, and five blank core DSA counts were set to `2`. See `audits/existing_task_description_changes.csv`.
- All existing IDs, categories, task counts, and course goals remain stable; validate imports on staging before live reimport.


## V3 — OpenAI FDE UAE specialization alignment (2026-11-08)

**All CS50x and 33-week core CSVs remain byte-identical to V2.** The original six-week elective keeps its 42 task records and IDs, and adds 18 optional evidence checkpoints in `optional_ai_fde_6_weeks/plan_template.csv` (60 total). A separate elective `courses_template.csv` now contains 4 previously defined course goals plus one case-study milestone. Read `FDE_V3_CHANGES.md` and `optional_ai_fde_6_weeks/ROLE_ALIGNMENT.md` for details.

Quick access:

- `optional_ai_fde_6_weeks/FDE_ENTERPRISE_DELIVERY_CAPSTONE.md` — one coherent FeedbackHub enterprise AI case study
- `optional_ai_fde_6_weeks/CUSTOMER_DEPLOYMENT_BRIEF_TEMPLATE.md` — reusable customer delivery brief
- `audits/fde_role_to_evidence_matrix.csv` — official job requirements mapped to evidence
- `audits/fde_eval_case_starter_20.csv` — 20 proposed evaluation scenarios, **no fabricated results**
- `audits/fde_weekly_estimated_workload.csv` — workload allocation (estimated, not ffprobe-measured)
- `audits/fde_evidence_tracker.csv` — 18 opt-in evidence checkpoints
- `optional_ai_fde_6_weeks/ADDITIONS_ONLY_FDE_CHECKPOINTS.csv` — only if StudyDock supports safe additive import

**Purchases:** none required. External model API usage charges may apply if you choose hosted inference. This is preparation for a demanding role, not a claim of production experience or guaranteed job fit.
