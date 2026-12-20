# V3 validation report

Result: **PASS**

Checks are structural (IDs, headers, encoding, old-value matches, counts). They do not prove the StudyDock importer accepts the files; that was not testable.

- PASS: all 32 original v2 files present and byte-identical ([])
- PASS: plan_template.csv: UTF-8, no BOM, LF only
- PASS: courses_template.csv: UTF-8, no BOM, LF only
- PASS: dsa_registry_v3.csv: UTF-8, no BOM, LF only
- PASS: crosswalk_v2_to_v3.csv: UTF-8, no BOM, LF only
- PASS: existing_row_amendments_PROPOSED.csv: UTF-8, no BOM, LF only
- PASS: overlay plan header == v2 plan header (19 fields, same order)
- PASS: overlay courses header == v2 courses header (10 fields)
- PASS: overlay task_ids unique (54 tasks)
- PASS: overlay task_ids do not collide with core/CS50x/AI-FDE
- PASS: all overlay rows use the new slug only
- PASS: overlay course_ids unique and new (4 goals)
- PASS: overlay weeks contiguous 1..15 ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])
- PASS: week_id format and id prefix
- PASS: required/initial_checked are true/false; initial_checked all false
- PASS: categories within v2 vocabulary
- PASS: target_hours numeric
- PASS: sort_order unique per week
- PASS: every amendment targets an existing core task (13 amendments)
- PASS: every amendment old_value matches the v2 CSV exactly
- PASS: amendments change only description/required and actually change the value
- PASS: amendment ids unique
- PASS: DSA v3 has 76 rows with unique leetcode_id
- PASS: first 66 rows equal v2 problems and weeks
- PASS: difficulty values valid ({'Easy': 19, 'Medium': 57})
- PASS: additions point to an overlay DSA task
- PASS: every review is a week <=33 or pooled-B3 (175 numbered, 53 pooled in B3, 0 after plan)
- PASS: no review week precedes first-solve week
- PASS: crosswalk covers core weeks 1..33 once
- PASS: core 595 tasks, CS50x 101, AI/FDE 42 (unchanged) ((595, 101, 42))
- PASS: V3_README.md present
- PASS: V3_CHANGES.md present
- PASS: REVISED_ROADMAP_V3.md present
- PASS: V3_MIGRATION_GUIDE.md present
