# StudyDock v3 bundle (audit-based overlay)

**Status: proposed bundle, not a live database update. Nothing here has been imported into StudyDock.**

This bundle is the v2 ZIP **plus** an additive overlay built from the independent audit of 6 Nov 2026. Every v2 file is included **byte-identical** (checked by `scripts/validate_v3.py` against `v3_overlay/ORIGINAL_V2_MANIFEST_SHA256.txt`). No `plan_slug`, `week_id`, `task_id` or `course_id` was changed, removed or renumbered.

## What is new

| Path | Purpose |
|---|---|
| `V3_README.md` | This file |
| `V3_CHANGES.md` | Every change, what stayed, corrections to the audit, limits |
| `REVISED_ROADMAP_V3.md` | Proposed 46-week structure with phase exit criteria |
| `V3_MIGRATION_GUIDE.md` | Safe import and rollback steps for the overlay |
| `v3_overlay/plan_template.csv` | New plan `product-engineer-v3-overlay`: 15 weeks, 54 new tasks (12 amendment windows + 3 buffer weeks) |
| `v3_overlay/courses_template.csv` | 4 new goals (extra DSA, design docs/ADRs, PR practice, buffer weeks) |
| `v3_overlay/existing_row_amendments_PROPOSED.csv` | 13 field-level edits to existing rows, **not applied**, old values verified against the v2 CSV |
| `v3_overlay/dsa_registry_v3.csv` | 76 problems: the 66 originals with in-plan review weeks + 10 gap fillers |
| `v3_overlay/crosswalk_v2_to_v3.csv` | Where each original core week lands in the proposed 31-week core |
| `audits/V3_VALIDATION_REPORT.md` | Output of `scripts/validate_v3.py` |
| `scripts/validate_v3.py` | Reproducible check |

## Headline plan

12 weeks CS50x (ceiling 14) + 31 core weeks + 3 buffer weeks = **46 weeks** at 15-18 h/week (v2: 45, or 47 with the CS50x buffer). The optional 6-week AI/FDE plan is unchanged and still starts after the core.

Read `V3_MIGRATION_GUIDE.md` before importing anything. Importer behaviour on existing rows is still untested.
