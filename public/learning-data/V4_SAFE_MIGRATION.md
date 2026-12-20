# V4 Safe Migration — StudyDock

**Do not import these proposals into your live tracker as a replacement for existing data.** The V3 original core already has 595 tasks (557 original + 38 optional) and CS50x 101 tasks. The app's behaviour when re-importing an existing `task_id` has not been verified.

## First-run safe path

1. Back up the PostgreSQL database and separately export completed-task identifiers and study-session history.
2. Keep the existing CS50x course and task IDs in place. Update its weekly `target_hours` to **8** only through a tested edit operation or safe staging import; see `v4_proposals/CS50X_8_HOURS_PER_WEEK_PROPOSED_ONLY.csv`.
3. Preserve the imported 33 core-week task IDs and course IDs. The V4 calendar changes when you *study* tasks, not which identifiers they have.
4. Add a lightweight external schedule view or app scheduling feature using `46_WEEK_ILLUSTRATIVE_CALENDAR.csv` and `CORE_TASK_CROSSWALK_595_ROWS.csv`. Without such a feature, follow the calendar manually; the existing StudyDock week display still uses its old numbers.
5. Apply V3's 13 task-field amendments only after a staging copy proves updates preserve checked state and study sessions; preserve old/new values in rollback notes.
6. Do not import `source_v3_unchanged/v3_overlay/plan_template.csv` as a new mandatory calendar. It is a planning overlay and would double count the same work.
7. On the staging database, snapshot row counts, IDs, checked-state counts, and session totals before and after any import, then reconcile exactly before production.

## Key rule

Eight hours of CS50x is **a weekly budget, not a deadline**. If assignments require more than eight hours, reduce companion study first and carry any unfinished CS50 content unit to the next week. The 46-week illustrative schedule automatically becomes longer if reality demands it.

## Proposed-only changes

- CS50x `target_hours`: `16` -> `8` on all 101 existing task rows, with all other original columns unchanged.
- 33 source core weeks -> 31 *study units* in an external crosswalk; no renumbering of `week_id`/`week_number` in source data.
- V3 amendments remain as a separate field-level proposal, no live mutations.
- No new required paid courses and no new mandatory video lessons.
