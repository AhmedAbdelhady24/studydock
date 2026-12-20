# StudyDock — Learning roadmap v18.1 (scope locked)

**Active planning specification: 19 December 2026. CS50x P1–P12 exclusive, then one product, F1–F4, and a second-team transfer. 15–20 focused hours a week. No work is marked complete.**

The locked source bundle lives in `data/v18.1/`. StudyDock import files are in `data/v18.1/import-ready/`. Delivery and practice plans stay archived until P12 passes. The active database plan is CS50x Stage 1.

Historical V4/V5 material below is retained for audit only.

---

# StudyDock — Product Engineer V4 Parallel Curriculum

**Historical planning specification: Week-1 CS50x + Companion Engineering Overlap.**

- **Parallel Foundation from Day 1**: 8h/week CS50x + up to 8h/week companion engineering from calendar Week 1. CS50x problem-set overflow takes precedence over companion hours.
- **31 Core Competency Units (C01–C31)**: Curricular compression model providing 496 budgeted hours mapped across all 595 immutable core tasks via an external schedule crosswalk.
- **3 Flexible Buffer Recovery Weeks**: Inserted at B1 (Week 24, post-CS50x recovery), B2 (Week 37, architecture/backend integration), and B3 (Week 46, interview consolidation & pooled DSA review).
- **76-Problem Curated DSA Bank**: 76 distinct LeetCode problems with assigned patterns and spaced reviews (+14, +42, +84 days) anchored to actual solve dates without last-week pileups.
- **Preserved Task Identifiers**: All original 595 core task IDs and 101 CS50x task IDs remain 100% immutable and non-destructive.
- **Additional courses to buy**: None recommended.

---

## V4 Learning Track Structure

| Path | Description |
|---|---|
| `V4_PARALLEL_WEEK1_MASTER_ROADMAP.md` | Authoritative 46-week parallel master roadmap with Week-1 overlap instructions |
| `V4_FIRST_FOUR_WEEKS.md` | Detailed Day 1 to Week 4 execution breakdown (Scratch + JS/TS basics from blank editor) |
| `V4_AUDIT_DECISIONS.md` | Adopted audit decisions, architectural boundaries, and curriculum rationales |
| `V4_SAFE_MIGRATION.md` | Staging verification rules, database backup guidelines, and safe import instructions |
| `v4/v4_schedule/46_WEEK_ILLUSTRATIVE_CALENDAR.csv` | Full 46-week calendar (23 parallel + 20 core acceleration + 3 flex buffers) |
| `v4/v4_schedule/CORE_31_UNITS_BUDGETS.csv` | 31 core competency units C01–C31 with hours budgets and exit criteria |
| `v4/v4_schedule/CORE_TASK_CROSSWALK_595_ROWS.csv` | 595 core tasks mapped to 31 competency units; zero ID mutations |
| `v4/v4_schedule/DSA_76_PROBLEM_REGISTRY_V4.csv` | 76 unique LeetCode problems with difficulty, pattern, and review schedules |
| `v4/v4_proposals/CS50X_8_HOURS_PER_WEEK_PROPOSED_ONLY.csv` | 101 CS50x tasks with `target_hours` set to 8h |
| `v4/v4_audits/VALIDATION.md` | File-integrity and schema validation report |

---

## Historical & Preserved Bundles

| Path | Description |
|---|---|
| `source_v3_unchanged/` | Full V3 overlay bundle preserved byte-identically |
| `core_33_weeks/` | 595 core task templates (557 original + 38 optional additions) |
| `cs50x_12_weeks/` | 101 CS50x task templates with updated 8h/week target hours |
| `optional_ai_fde_6_weeks/` | Unchanged 6-week optional AI/FDE track |
| `audit/` | Full video catalogs, media aliases, and workload verification reports |

---

## Validation

Run the automated V4 track test suite anytime:
```bash
python3 scripts/validate_v4.py
pnpm test
```
