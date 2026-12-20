# 03 — CS50x Official Cross-check (retrieved 2026-11-20)

**Result: the roadmap's CS50x contract matches the official 2026 course. No rule changes needed.** One time-budget problem (pset hours) and a few items I could not verify.

## Sources actually read

| Source | URL | What it confirmed |
|---|---|---|
| Syllabus | https://cs50.harvard.edu/x/syllabus/ | Ten problem sets + final project expected; ≥70% on each problem submitted; scoring 3 × correctness (check50) + 1 × style (style50); course deadline **2027-06-30 23:59 UTC**; one-person project should take more effort than a pset |
| Certificate | https://cs50.harvard.edu/x/certificate/ | ≥70% on each problem set and the final project → free CS50 Certificate; verified edX certificate is a separate, paid path |
| Final project | https://cs50.harvard.edu/x/project/ | See "Final project" below |
| FAQs (search excerpt) | https://cs50.harvard.edu/x/2026/faqs/ | "Estimate between 10–20 hours for each week's problem sets" |
| Course weeks | syllabus menu | Week 0 Scratch, 1 C, 2 Arrays, 3 Algorithms, 4 Memory, 5 Data Structures, 6 Python, 7 SQL, **Artificial Intelligence** (separate lecture), 8 HTML/CSS/JS, 9 Flask, 10 The End |
| 2025 PSet 6 page (search excerpt) | https://cs50.harvard.edu/x/2025/psets/6 | Collaboration limits; web allowed for instruction/references, **not** outright solutions; violators lose certificates. *This is the 2025 page; I did not retrieve the 2026 honesty page (fetch failed), so treat the 2026 wording as "very likely unchanged, verify".* |

**Not retrieved:** the 2026 pset index and each pset's required problems/"less vs more comfortable" split. The roadmap does not claim pset-level content, so it doesn't conflict; I just can't certify it.

## Final project (verified line by line)

| Roadmap statement | Official |
|---|---|
| Demo ≤3 min, begins with identifying info | ✔ title, name, GitHub + edX usernames, city/country, date; YouTube (unlisted OK, not private) |
| Submit the form | ✔ Step 1 form |
| README with video URL and detailed description | ✔ `README.md` exactly named; ~750 words "likely sufficient" |
| `submit50` source | ✔ `submit50 cs50/problems/2026/x/project` |
| Gradebook check + green banner + claim free certificate | ✔ loading cs50.me/cs50x triggers the check; course "not considered complete" until the green banner |
| AI allowed only on the final project, cited | ✔ "for your final project (and your final project only!)"; must cite use in code comments; essence must be yours |

Your own rule ("no AI writing the app") is **stricter than CS50's**. That's fine as a personal gate, but label it "my rule" in the README so it isn't mistaken for a CS50 requirement.

## Crosswalk: official requirement → StudyDock task (IDs prefixed `cs50x-2026-foundation-12-week-`)

| Official requirement | Required StudyDock task | Exit checkpoint |
|---|---|---|
| PSet 0 (Scratch) | `w01-t03` | week 1 checkpoint |
| PSet 1 (C) | `w02-t02` | week 2 |
| PSet 2 | `w03-t02` | week 3 |
| PSet 3 | `w04-t02` | week 4 |
| PSet 4 | `w05-t02` | week 5 |
| PSet 5 | `w06-t02` | week 6 |
| PSet 6 (Python) | `w07-t02` | week 7 |
| PSet 7 (SQL) | `w08-t02` | week 8 |
| PSet 8 (HTML/CSS/JS) | `w09-t02` | week 9 |
| PSet 9 (Flask) | `w10-t02` | week 10 |
| All 10 passed in Gradebook | `w11-t02` (checkpoint), `w11-t03` | week 11 |
| Demo video + form | `w12-t03` | |
| README + `submit50` | `w12-t04` | |
| Final project passed; green banner; claim certificate | `w12-t02`, `w12-t05` (checkpoint) | |

All are `required=true`. Optional items are only the per-week `dsa` ("Algorithm reasoning") and `review` (enjoyment log) rows. ✔ Every official submission is an identifiable task and each week has a gate that says to verify in the Gradebook rather than infer completion from watching. The AI lecture has no pset, and the roadmap correctly makes it non-gating (it sits inside the `w11-t03` task text).

**One naming caution:** roadmap week numbers are one ahead of official week numbers (Roadmap W5 = official Week 4 "Memory" = PSet 4). The task titles use "PSet N" correctly; just don't mix "Week N" from the CS50 site with StudyDock week numbers.

## Time budget (the real finding)

Official guidance is 10–20 h/week for problem sets alone. The roadmap budgets 8–10 h of "coding_and_pset" in W2–W11 plus ~3 h of lectures (`cs50x_estimated_workload.csv`), so it sits at or below the **bottom** of Harvard's range for most weeks.

| Week | Roadmap estimate | My likely (opt–pess) | Comment |
|---|---|---|---|
| W2–3 (C basics, arrays) | 15.0–15.0 | 15.8–16.8 (11.7–22.5) | Tight |
| **W4 (algorithms)** | 15.0 | **18.8** (13.7–26.5) | Over 18 |
| **W5 (memory)** | 15.0 | **17.8** (13.7–25.5) | Over target |
| W6 (data structures) | 15.0 | 16.8 (12.7–24.5) | Tight |
| W7–8 (Python, SQL) | 15.0 | 14.8 (10.7–20.5) | Bank spare hours |
| W12 (final project) | 16.0 | 16.8 (13.2–23.0) | Allow overrun |

My psets-and-lectures splits are estimates; they're anchored to the official range, not to measured CS50 durations (those aren't in your catalog).

**Recommendation:** keep the 12-week structure in StudyDock (no ID change), but **plan 14 calendar weeks** by using the two existing non-imported buffer weeks (13–14) after W5 and W12, or wherever you stall. The prompt allows 14 "without penalty". The official deadline (2027-06-30) is far beyond any plausible finish, so there is no deadline pressure to compress.

## Honesty / completion evidence checklist (for the Gradebook gate)

1. Every problem ≥70% (check50 and style50 combined as 3:1); resubmit failing problems before moving on.
2. Work from `cs50.dev` or your own environment but submit via `submit50`; don't reuse code from solutions or other students.
3. Use CS50's own tools for help; external AI only on the final project, cited in code comments.
4. After the final `submit50`, **load the Gradebook** and wait for the green banner; claim the free certificate before 2027-06-30.
5. Screenshot the Gradebook as the evidence link in the week 11 and week 12 checkpoints.

## Not an issue

DSA is optional during CS50x (12 `dsa` rows, `required=false`, `dsa_target_count=0`); no CS50 task is counted as a new LeetCode problem. ✔
