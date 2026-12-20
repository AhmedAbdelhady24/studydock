# V4 Validation Report

- Original V3 bundle preserved byte-identically: **PASS** (44 files).
- Original core plan: **595 rows**, untouched; SHA256 `69575da70194651859ec23d5da8f3ce80cf3ebfe532c37461971e80f3aa22372`.
- Original CS50x plan: **101 rows**, untouched in `source_v3_unchanged/`.
- Proposed CS50x target 8h rows: **101**; only `target_hours` differs from original, all IDs and remaining fields identical.
- StudyDock core crosswalk: **595 / 595 task IDs** preserved, covering **31 proposed competency units**.
- DSA: **76 distinct LeetCode IDs**, no repeats in registry, date-based review fields intentionally blank pending actual completion.
- Timeline: **46 calendar weeks** = 43 content weeks and 3 flex buffers, illustrative and not auto-importable.
- Planning math: **180h CS50x estimated** + **496h core unit budget** = **676h planned content** (no buffer use included). 8-hour CS50x timebox requires ~22.5 weeks if estimates prove accurate; no fixed completion deadline is asserted.
- CSVs: **33**, **all UTF-8 without BOM**.
- Original V3 task descriptions/required flags: untouched. The 13 V3 amendments remain review-only.
- **NOT VERIFIED:** StudyDock importer upsert/ordering behavior; competency-unit practical hours; completion pace; CS50 official assignment duration; whether all assigned work will fit 46 weeks.

**Result: file-integrity PASS; StudyDock import/migration NOT TESTED.**
