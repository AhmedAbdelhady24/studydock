# V4 CSV / Stable ID / Video Reference Validation

Validated: 2026-11-20. CSVs UTF-8 no BOM. Old 60 FDE records and 5 course goals preserved at every field. No live StudyDock parser access; no reimport was run.

- **cs50x_tasks:** 101
- **core_tasks:** 595
- **fde_legacy_tasks:** 60
- **fde_v4_optional_tasks:** 10
- **fde_total_tasks:** 70
- **total_tasks:** 766
- **cs50x_course_goals:** 1
- **core_course_goals:** 20
- **fde_legacy_course_goals:** 5
- **fde_v4_optional_course_goals:** 8
- **fde_total_course_goals:** 13
- **total_course_goals:** 34

## Byte-identical core & CS50x file hashes (SHA-256)

- `cs50x_12_weeks/plan_template.csv`: `23dfb30fc73349c2bbfa1e81144f53a3ff3fc51b2c7b6441122bf62c37ca5f1e`
- `cs50x_12_weeks/courses_template.csv`: `b90a29fddfd9ac23e707bf2b0cc69382f91c0b241a6bd8ef88d0dbbc9d1fdb11`
- `core_33_weeks/plan_template.csv`: `69575da70194651859ec23d5da8f3ce80cf3ebfe532c37461971e80f3aa22372`
- `core_33_weeks/courses_template.csv`: `6c6482cb34281b090aced569db0b6d9f14f78b1d76e008b268481d7e9e084590`

`validate_v4_integrated.py` is provided for reproducibility. The original validation scripts validate the V2/V3 snapshots and may report older count mismatches on the modified V4 elective; they are retained as historical scripts.

## Notes

- The 8 optional Academy public items include 7 courses and 1 tutorial. 2 additional tasks replace partner-only methodology/adoption learning.
- Reported public lesson durations are **published** or screenshot-based, not ffprobe-measured. No new core video paths or work estimates were modified.
- No tasks are checked, no gradebook evidence is fabricated, no paid courses are mandated.
