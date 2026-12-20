# Grok + Gemini Roadmap Reconciliation / Validation Report

## Approved synthesis

- **Grok's main curriculum decision:** CS50x first with a gentle 12-week baseline, plus 2 optional buffer weeks. **Adopted.**
- **Gemini's implementation strength:** detailed existing 33-week study plan, exact lesson paths and CSV task granularity. **Retained**, without replacing existing IDs or required workload.
- **Existing authoritative StudyDock state:** 557 core tasks / 18 course goals, not earlier 543/16 records. **All identifiers, flags and required course/video content preserved; 123 existing task descriptions enhanced in V2.**
- **Gemini's 38 new local lesson recommendations:** imported to the proposed core CSV as **optional**. Their original proposed `task_id` values are retained; the original required/core list is not changed.
- **Gemini's CS50x eight-week proposal:** replaced with a **new 12-week separate plan** (101 tasks) to avoid forced double-unit weeks and to allocate 2 weeks to final-project work.
- **Grok's skeleton CS50x CSV:** not used; it was missing most of the weeks/tasks.
- **Course purchasing:** no new purchases needed. CS50x can be completed for the free course certificate.

## Audited counts

| Metric | Verified value |
|---|---:|
| CS50x foundation study weeks | 12 |
| New CS50x task rows | 101 |
| Required official Psets | 10 (0–9) |
| Separate CS50x final project | 1 |
| Preserved 33-week core tasks | 557 |
| Extra optional Gemini local-video tasks | 38 |
| Final proposed core rows | 595 |
| Existing course goal IDs | 18 |
| Extra optional course goals | 2 |
| Original scheduled core required video assignments | 247 |
| Original+extra scheduled core optional video assignments | 103 |
| Core required video duration, measured | 40.70 h |
| Core optional video duration, measured | 16.25 h |
| Unresolved media refs | 0 (with documented filename suffix aliases) |
| Blank DSA metadata targets filled in V2 | 5 |
| Core interview problem slots | 66 assigned to unique LeetCode IDs; none marked solved |

## What is verified vs estimated

- Core video lengths were measured by local `ffprobe` and matched against full local video catalog.
- CS50x lecture durations, official problem-set effort, practical coding, review and project effort are estimates, not verified individual study time.
- The 16-hour-per-week CS50 estimate is a **budget**, not a claim all 12 weeks will fit for any student. Reserve optional buffer weeks 13–14, especially for algorithms, memory, data structures and the final project.
- Existing course completion percentages are learning objectives, *not* video coverage or actual progress. `audits/core_video_coverage.csv` reports scheduled-video coverage separately.
- Academic completion is determined by official [CS50 gradebook](https://cs50.me/cs50x); submitted assignments must pass. CS50x problem sets are **not** counted as distinct interview-problem solves.

## Outstanding runtime limitation

This bundle has **not** been imported into the user's running StudyDock app; the current importer/upsert behavior and database state are not available. Preserve backups and follow `MIGRATION_GUIDE.md`.

## V2 execution enrichment

- 66 **named and distinct** LeetCode problems are now mapped to the 33 core weeks, with planned revisit cadence. This is scheduled coverage, not demonstrated student completion.
- 45 deliberate debugging drills are integrated into existing CS50x/core tasks.
- 33 core applied design checkpoints + 12 CS50x design-thinking checks are integrated without extra required task rows.
- Existing task descriptions were enhanced on 123 rows, and five empty numeric DSA target fields were set to `2`. Identifiers, required flags, media paths, all course goals and 38 optional lessons were preserved.
- See `audits/existing_task_description_changes.csv` for exact amended IDs.
