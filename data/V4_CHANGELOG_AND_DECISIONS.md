# V4 Integrated — Changes and Decisions

Date: **2026-11-20**

## Source of truth

- V3 complete StudyDock ZIP = unchanged imported-core baseline.
- V4 prior consolidated Markdown = entire 45-week + 6-week curriculum, now corrected to link current Claude Academy.
- User-provided 11-entry Anthropic FDE path image = partner/public breakdown and listed titles/durations; partner enrollment not tested.
- Public Claude Academy course pages = current public links and curriculum descriptions.

## Actual files changed

- `optional_ai_fde_6_weeks/plan_template.csv`: **60 → 70 tasks**, ten new V4 optional rows.
- `optional_ai_fde_6_weeks/courses_template.csv`: **5 → 13 optional resource/course goals**, eight V4 goals.
- `optional_ai_fde_6_weeks/Optional_AI_FDE_Weeks_34_to_39_Tracker.md`: original contents unchanged; appended new checklists.
- `optional_ai_fde_6_weeks/ANTHROPIC_CLAUDE_ACADEMY_V4.md`: verified links, 8 public resource mapping, 3 partner-only alternatives.
- `PRODUCT_ENGINEER_COMPLETE_ROADMAP_V4.md`: all 45 weeks plus integrated full V4 elective; updated Academy links and import status.
- `FULL_ROADMAP_CRITICAL_ANALYSIS_PROMPT.md`: analyzes this ZIP, not obsolete V3-only data.
- New `ADDITIONS_ONLY_ANTHROPIC_V4_*.csv` for tested add/upsert importers; never blindly bulk-reimport.
- Existing V3 FDE 18 evidence checkpoints preserved, plus evaluation files and deployment case study.

## Intentionally not changed

- CS50x: **101 tasks**, one course goal, 12-week phase (2 optional buffers); unchanged bytes.
- Product Engineer core: **595 tasks**, twenty course goals, 33 weeks; unchanged bytes.
- Original V3 elective: **60 tasks**, five goals, all fields and IDs preserved.
- No task marked complete, no course bought, no live StudyDock database touched.

## Why the extra courses are optional

Several public courses overlap with owned AIHero, Maxime Labonne, Harness Engineering and coding-agent experience. Selecting relevant parts (and implementing the takeaway) is more valuable than adding 10+ hours of passive videos. The model-choice entry is a **tutorial, not a full course**, even though the screenshot groups it among 11 learning resources.

## Import safety

See `MIGRATION_GUIDE.md`. Core and CS50x reimports are unnecessary if already imported. For a new elective plan, test the full CSV pair on staging. For an existing elective plan, additions-only imports only after verifying upserts/deduplication preserve completion timestamps, notes and sessions.
