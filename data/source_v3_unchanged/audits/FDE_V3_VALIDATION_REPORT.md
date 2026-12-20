# V3 FDE Specialization — Validation Summary

**Prepared 2026-11-08.** This is a filesystem/data audit; it does **not** assert successful import into the user running StudyDock database.

## Base learning plan integrity

- 12 CS50x weeks; **101** unchanged CS50x task rows.
- 33 Product Engineer core weeks; **595** unchanged task rows (including 557 original and 38 optional supplemental lessons).
- Source core and CS50x CSV files are byte-for-byte identical to the prior V2 bundle.
- Original core task IDs, DSA assignments, measured-video references and course-goal IDs remain unchanged.

## Elective integrity

- Existing AI/FDE plan: **42** task rows; every original row preserved exactly.
- V3 adds **18** new rows, 3 per elective week, each `required=false`, all with namespaced IDs.
- Elective total: **60** task rows; unchanged `plan_slug` and `week_id` values.
- Elective course goals: **4 previous learning-resource goals** restored + **1 applied case-study goal**.
- All CSVs use UTF-8 without BOM. No duplicate task or course IDs across CS50x, core and elective.
- No existing user progress files, gradebook state or completion records were edited or inferred.

## Evidence vs. estimates

- The OpenAI role matrix lists 10 capabilities and intentionally marks progress `NOT_ASSESSED`.
- The FDE evidence tracker lists 18 checkpoints; none are marked complete.
- The evaluation starter includes 20 **unexecuted** synthetic scenario templates with blank outcome cells.
- The 16-hour weekly elective allocation is **estimated**; external lesson durations and real delivery practice time are not ffprobe-measured.
- This package does not demonstrate production experience, customer adoption, job eligibility or deployment uptime.

## Import safety

- The companion `MIGRATION_GUIDE.md` requires a PostgreSQL backup and staging import before updating any live plan.
- Additions-only CSVs are valid only where the importer supports additive/upsert semantics.
- Legacy elective labels 34–39 reflect the earlier pre-CS50x core; chronologically the elective starts after Week 45.

## Unchanged base CSV checksums

| File | SHA-256 |
|---|---|
| `cs50x_12_weeks/plan_template.csv` | `23dfb30fc73349c2bbfa1e81144f53a3ff3fc51b2c7b6441122bf62c37ca5f1e` |
| `cs50x_12_weeks/courses_template.csv` | `b90a29fddfd9ac23e707bf2b0cc69382f91c0b241a6bd8ef88d0dbbc9d1fdb11` |
| `core_33_weeks/plan_template.csv` | `69575da70194651859ec23d5da8f3ce80cf3ebfe532c37461971e80f3aa22372` |
| `core_33_weeks/courses_template.csv` | `6c6482cb34281b090aced569db0b6d9f14f78b1d76e008b268481d7e9e084590` |

## Validation script results

### `validate_bundle.py`
```text
PASS: 12 CS50 weeks; 33 core weeks; original IDs and required flags unchanged; descriptions enhanced; no BOM; no media mismatches; separate safe plan slugs
CS50x tasks: 101 | core tasks: 595 = 557 original + 38 optional | course goals: 20 core + 1 CS50x
```

### `validate_v2.py`
```text
PASS: 45-week enhancements; stable IDs; 66 distinct DSA assignments; 45 debugging drills; UTF-8 no BOM
```

### `validate_fde_v3.py`
```text
PASS: V3 elective 42 original + 18 optional; 6 weeks; 5 course goals; separate IDs; 10 role competencies; 20 blank-evidence eval cases; no BOM.
```
