# StudyDock execution improvements — V2

This is an **additive skills-level redesign using existing tasks**, not a new curriculum or 46-week plan.

## What is new

1. **Debugging practice (45 weeks):** 12 CS50x + 33 core drills are embedded in the existing independent-coding or quality tasks. One compact bug log each week, using only approved help on CS50x assessments.
2. **66 named interview problems:** Two unique LeetCode IDs in each core week. CSV has title, URL, difficulty, pattern, current week, parent StudyDock task, initial solve fields, and relative +2/+6/+12-week revision columns. *No problem is marked complete*. CS50x problem sets are not counted as LeetCode solves.
3. **33 concrete design checkpoints:** Small applied exercises in existing code, from pure functions and composition to DI, Adapter, Strategy, State, Observer, idempotency and LLD. CS50x has 12 lighter design-thinking checkpoints.

## What stays the same

- CS50x first (12 planned weeks, may extend to 14); existing core 33 weeks, optional AI/FDE extension six weeks.
- Existing `plan_slug`, `task_id`, `course_id`, `week_id`, video assignments, required flags, course goals and study-hour targets.
- 595 core task rows and 101 CS50x task rows. No new required videos or courses.
- All resource videos and duration information unchanged; debugging and pattern practice use pre-existing coding/review budget. Practical feasibility requires measured personal study sessions.
- **No paid courses to buy.**

## What changed in the import CSVs

- Existing description text for core DSA, design and quality tasks now includes the new exercise/checkpoint.
- Five originally blank `dsa_target_count` values on existing core DSA rows are now `2` (no task IDs changed).
- Existing descriptions for the 12 CS50x independent labs and 12 design tasks were enriched.
- Other fields on those rows and all other task rows are byte-equivalent values.
- Optional lesson records and core course goals are untouched.

**Important:** The current StudyDock parser/update semantics are not available for direct testing. Take a PostgreSQL backup and compare status/progress before and after staged import. Use the diff report to inspect every changed field. If StudyDock only supports create-only import, do NOT reimport existing rows; use the Markdown and standalone tracker CSVs, or update existing descriptions by explicit tested application migration.
