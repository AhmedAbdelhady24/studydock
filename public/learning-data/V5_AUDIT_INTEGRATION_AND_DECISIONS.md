# V5 — Audited, Integrated StudyDock Roadmap (20 November 2026)

## Decision

**Approve the existing curriculum with focused corrections. No wholesale redesign or new paid courses.** The existing **12-week CS50x foundation + 33-week Product Engineer core (45 tracked weeks)** remains the canonical sequence. **Plan for 47 calendar weeks** because CS50x problem-set workload is uneven and two no-ID-change buffers are available; 45 weeks is the optimistic schedule. Optional six-week AI/FDE track extends the tracked plan to 51 weeks, or about 53 calendar weeks with buffers.

The user-uploaded independent review is included verbatim in `audits/external_review_2026-11-20/`. Those findings are *reviewer analysis*, not verified real study-session durations, and the review did **not** include a running StudyDock importer or DB.

## Integration ledger

| Finding | V5 implementation | Effect on StudyDock data |
|---|---|---|
| Unreasonably uniform 16h budget | Added `audits/V5_51_WEEK_WORKLOAD_MODEL_AUDITOR_ESTIMATE.csv` and risk guidance. Highest-risk: CS50x W4–5, core W16, W19, W20–22, W24 and W26. | **No change to task `target_hours`**; estimate is advisory, not actual logged time. |
| Two CS50x buffer weeks | Allow 14 calendar weeks without making CS50x an abridged course. Maintain the official 10 problem sets and final project; require Gradebook proof. | No new IDs or week numbers. |
| Debugging underbudget | Core W16–33 drill guidance set to 30–45 minutes; document failing reproduction, root cause and a regression verification/commit. | Audit tracker only, no imported tasks changed. |
| Advanced design checkpoints underbudget | Core W17–19, W22, W26, W30–33 recommended 45–90 minutes. Explain why a pattern made a real change easier. | Audit tracker only. |
| Git and PR practice missing | Added 26-week `audits/V5_GIT_PR_REVIEW_CHECKLIST.csv` from core W8 onward; PR/review/CI gate is part of existing implementation work. | New **standalone audit checklist**, not mandatory imported task rows. |
| 11 optional-video sort-order collision groups (22 duplicate positions) | Applied supplied **33-row** patch to `core_33_weeks/plan_template.csv` and `ADDITIONS_ONLY_plan.csv`. No original 557 records changed. | Only `sort_order` on **33 new optional tasks**; do not re-import into a populated DB without staging. |
| FDE 12 unnamed DSA problems | Added `audits/V5_FDE_12_DSA_REVISITS_NOT_NEW.csv` with 12 named **revisits** from the 66 original LeetCode IDs. | FDE `dsa_target_count=2` is two practice attempts/week, **not 12 new unique solves**. No CSV import mutation. |
| Anthropic courses duplicate owned materials | Keep V4's 10 optional rows for ID/progress stability, but recommend only *selected MCP, model-choice tutorial, pilot scoping and adoption plan*; skip/defer others. | No task additions, deletions, or flag changes. No paid credits needed. |
| Epic React vs React v9 required-video inversion | Clarified **Epic React exercises** are the primary teaching activity; existing React v9 lesson requirements stay put pending a separate, safe curriculum migration. | No imported task changes; overlap is explicitly acknowledged. |
| Third-party-tagged video folders | Added provenance caveat and official/free substitutes; no accusation of unauthorized licensing. | No video path rewritten without verifying original licensing/source. |
| Stale V3-only validator | Archived `scripts/validate_fde_v3.py` under `scripts/historical/` unchanged. Canonical validator now V5. | Validator-only fix; avoids false V5 failure. |
| Outdated video counts in older prose | V5 authority is **350 scheduled local video references**: 247 required (40.70 measured hours), 103 optional (16.23 measured hours); 320 distinct video paths and 30 repeated assignments. | Source video rows unchanged. |

## Workload estimates

The reviewer-provided 51-week CSV differentiates **FFprobe-measured local viewing time** from **model-estimated** lecture, coding, pset, debugging, design, interview and evaluation work. It does not prove that the plan fits in 16 hours. The files explicitly report optimistic, likely and pessimistic ranges.

Reviewer's numerical summary recomputed from the uploaded CSV: **cs50x: 12 weeks, 188.0 h likely, 1 >18h weeks; core: 33 weeks, 489.0 h likely, 1 >18h weeks; elective: 6 weeks, 100.2 h likely, 0 >18h weeks**.

In the optimistic/central case 45 weeks could work. For an enjoyable pace with assignments and real debugging, **plan 47 calendar weeks for the required foundation + core** and extend further whenever a substantive gate is not met. Do not mistake 47 for a new number of StudyDock weeks or renumber any `week_id`.

Prioritize required problem sets, independently working code, tests and the FeedbackHub exit gate over optional videos or extra coding-challenge quotas.

## Evidence-driven completion rules

- **CS50x:** ten problem sets and final project at Harvard's published threshold, with Gradebook completion. Lecture viewing alone does not count. CS50x assessed code must follow Harvard's current academic-honesty policy; its official final-project exception must be checked when reached. CS50x PSet debugging should count as the weekly debugging exercise—do not double the workload.
- **Debugging:** record (1) reproduction/failing test or script, (2) one-sentence root cause, and (3) regression proof + commit. For CS50x, use the applicable official permitted evidence, not AI-written solution snippets.
- **Design:** demonstrate one real refactor/test or architecture decision and explain the *specific change it made easier*, without pattern-for-pattern's-sake. Use extended time only if the exercise warrants it.
- **Git:** once FeedbackHub begins, use issue → small branch → commit → PR or local draft → self-review note → green tests/CI → merge. A solo/self-reviewed PR is fine. Do not assume there is a real teammate or reviewer.
- **DSA:** the original 66 problem IDs are **planned assignments**, not already solved problems. Schedule +2/+6/+12 **weeks after actual first solves** using the attempts log; reviews and optional FDE revisit attempts are not new distinct problems.
- **FDE:** distinguish synthetic/simulated customer scenarios from consenting real deployments. Start with 20 smoke eval cases; expand to ~50 only if time allows, without significance claims. Enforce a spend cap and fallback; any paid LLM use requires explicit permission.

## Course decisions and cost

**No new paid courses.** Core resources already cover JS/TS/React/backend/databases/testing/architecture; CS50x and relevant public resources are free. Cloud/API inference may still incur charges; never treat a prepaid Claude Console credit or another provider bill as mandatory training. CS50P is optional gap-only in FDE W1, not an additional core prerequisite; the main integration work remains in TypeScript when appropriate.

**Anthropic prioritization:** selected *Introduction to MCP* (W4–5; translate Python examples to TS), short *Choosing the Right Claude Model* tutorial (W2, if accessible), plus the existing pilot methodology and enterprise adoption exercise (W5–6). Claude Platform 101, both Claude Code introductions, general AI fluency/limitations, and agent skills are optional **skip/defer** given owned alternatives. Keep all V4 rows to preserve auditability; full published course durations should be rechecked before committing weekly hours. Avoid vendor lock-in: use a provider adapter and mock/local fallback.

## Known limitations

1. No connection to a running StudyDock importer or production PostgreSQL database was provided; an import is **not certified safe** just because CSV validation passes. Back up and test on staging first.
2. The reviewer did not inspect local source media, live enrollment, or real course completion; one corrupt unscheduled MP4 remains a catalog note.
3. Some local folders include third-party aggregator tags. Filename alone cannot establish licensing. Check provenance; if uncertain, prefer official/free resources rather than relying on those videos as mandatory.
4. The older master roadmap prose and V4 course-goals percentage targets may overstate video coverage; lecture counts are not workshop completion. Avoid claiming that a course is complete just because a video fraction was assigned.
5. Course/lesson counts and external access may change; recheck official references when you reach each phase.

## Import safety

- **Plan CSVs:** `cs50x_12_weeks/plan_template.csv` = 101 rows; `core_33_weeks/plan_template.csv` = 595; `optional_ai_fde_6_weeks/plan_template.csv` = 70. **766 unique task IDs across all three.**
- **Course goals:** 1 + 20 + 13 = **34 unique IDs**. No new course or task goals were added in V5.
- **Core ordering patch:** only 33 optional lesson `sort_order` values are different from V4; originals and other fields preserved. Use for **new staged imports**; for an already-imported plan, any update mechanism needs tested upsert/migration semantics. Do not blindly import full CSV over existing progress.
- No task completion flags, week IDs, course IDs, required flags or original video references changed.
- **Validation:** `python3 scripts/validate_v5_integrated.py` is authoritative; original V4 scripts remain as historical compatibility checks. The archived V3 validator is not for the current elective.
