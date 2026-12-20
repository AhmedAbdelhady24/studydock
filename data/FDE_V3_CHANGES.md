# V3 Enhancements — FDE Enterprise Deployment Track

**Motivation:** Align the existing optional six-week AI/FDE extension with the real responsibilities in the OpenAI Abu Dhabi Forward Deployed Engineer listing (reviewed 2026-11-08), without losing current StudyDock progress or buying courses.

## What changed (and what did not)

- The original **45-week mandatory plan is unchanged**: original 101 CS50x tasks, 595 core tasks, existing core course goals and scheduled media remain exactly as in V2.
- The six-week elective previously had **42 required-in-elective tasks**; they are preserved **byte-for-byte at the CSV row-field level**, with exactly the same IDs, descriptions, required flags and week metadata.
- Added **18 optional evidence checkpoints**: 3 per week, categorized as design/quality/implementation/checkpoint, with new namespaced `*-fde-v3-NN` IDs.
- Added a `courses_template.csv` for the elective using its original 4 course goals (from the earlier elective bundle) plus **1 optional applied case-study milestone**. Courses are learning resources; the fifth record is a tracking milestone, not a purchasable course.
- Added **the additions-only CSVs** for apps that support safe additive import, and preserved the original rows as snapshots.
- Updated elective Markdown, a role alignment matrix, a case study blueprint, a discovery template, evaluation starter cases and a workload estimate.
- No new paid courses. Hosted inference can have separate usage charges; local or mock providers can be used instead.

## Critical import warning

If the elective is already in StudyDock, **do not bulk re-import until you test the app's behavior with duplicate IDs on a staging copy**. `ADDITIONS_ONLY_FDE_CHECKPOINTS.csv` and `ADDITIONS_ONLY_course_goals.csv` are safer only if the importer explicitly supports additive/upsert semantics. Otherwise, track the extra work from Markdown and audit files, leaving live progress untouched.

## Timing

The elective retains internal week numbers 1–6, and legacy display labels 34–39; after a 12+33 week program, it is chronologically Weeks 46–51. Optional checkpoint work should replace or enrich existing implementation/test/documentation tasks—not add 18 extra mandatory workloads.

**Estimate:** 16 hours/week, not measured. See `audits/fde_weekly_estimated_workload.csv`.
