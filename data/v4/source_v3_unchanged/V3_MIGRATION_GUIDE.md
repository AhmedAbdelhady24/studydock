# Safe migration for v3

The v3 overlay is additive: a new plan slug with new IDs. The importer's behaviour was not testable here, so use a staging copy first.

1. Back up PostgreSQL and export completed task IDs, study sessions and course progress.
2. Do **not** re-import any v2 file. Existing plans stay as they are.
3. On staging, import `v3_overlay/plan_template.csv` and `v3_overlay/courses_template.csv` as a **new** plan `product-engineer-v3-overlay`. Expect 15 weeks, 54 tasks and 4 goals. If the importer rejects a new slug or requires week numbers across plans, stop and use the Markdown docs instead.
4. Confirm existing plans (core 595 tasks, CS50x 101 tasks, AI/FDE 42 tasks) show identical status and progress before and after.
5. Use `REVISED_ROADMAP_V3.md` and `crosswalk_v2_to_v3.csv` as your working view of the order. App ordering across plans depends on app features.
6. Apply `existing_row_amendments_PROPOSED.csv` only through a supported edit workflow, one amendment at a time, after verifying `old_value` still matches. Changing a `required` flag (AM-008 to AM-013) may affect progress rollups; test first.
7. `dsa_registry_v3.csv` is a standalone tracking sheet. Copy your progress from the v2 registry by `leetcode_id` rather than replacing it blindly.
8. Rollback: restore the backup, or delete the overlay plan by slug.

Formats: UTF-8 without BOM, LF line endings, exactly 19 plan fields and 10 course fields, matching v2.
