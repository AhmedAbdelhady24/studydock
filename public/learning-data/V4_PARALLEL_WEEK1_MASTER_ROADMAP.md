# Product Engineer V4 — Parallel from Week 1

**Status:** planning overlay. No existing StudyDock records were changed. The original V3 bundle is preserved under `source_v3_unchanged/`.

## Weekly rule

- **CS50x: 8 hours per week** (timebox, not a 12-week completion promise).
- **Product Engineer companion: up to 8 hours per week from Week 1.** Start JavaScript fundamentals plus a light TypeScript introduction; do not start two complete video courses in parallel.
- **CS50x takes precedence if a problem set overruns.** Borrow 2–8 hours from the companion track without guilt; carry incomplete companion tasks forward. No PSet shortcuts.
- At the end of CS50x, reclaim those 8 hours for the engineering core; plan **16 core hours/week**.
- **No separate LeetCode requirement during CS50x.** Optional one short problem if you have surplus time; do not double count CS50 problem sets. Deferred DSA is NOT treated as complete and may require future hours beyond the nominal 31-unit budget. The 76-problem registry starts counting only on actual solves.
- Exit gates, not the calendar, control advancement. A hard 14-week CS50x ceiling is removed.

## Planning math and limitations

- Prior CS50x plan estimates **180 hours** over 12 content units (not measured). At 8 hours/week, that is **22.5 weeks**. CS50x might finish earlier or later.
- Proposed 31-unit core at 16 hours/unit equals **496 hours** (budget, **not verified** required practice time).
- During 23 overlapping weeks: **up to 184h CS50x budget** (180h estimated content, 4h spare) and **184h core budget**. Budgeted hours do not prove tasks completed.
- Remaining core budget after overlap: **312 hours**, or about **19.5 weeks** at 16 hours/week.
- Thus **~43 content calendar weeks + 3 flexible buffers = ~46 illustrative weeks**. This is optimistic budgeting, not a guaranteed completion date. Paused LeetCode, difficult PSets or compressed core exercises may extend the timeline.
- Buffers can be inserted when needed; if CS50x takes longer, downstream dates shift and the core schedule recalibrates.

## Overlap from Week 1 — what to do

**Week 1:** 8h CS50x Scratch (lecture, own Scratch build, submission progress). Companion 8h = 2h JavaScript syntax/arrays/functions from `javascript.info`, 1h strict TypeScript types/annotations in TS Playground or local `tsc`, 3h build array/grouping utilities from an empty editor, 1h debugger and tests, 1h short reflection / Git commit. Do **not** require advanced Hard Parts closures before fundamentals.

**Week 2:** finish CS50x Scratch and begin C if appropriate; companion practice JS functions/objects/iteration, TypeScript inference and basic type errors, finish a tiny CLI exercise.

**Weeks 3–8:** CS50x C/Arrays/Algorithms at its own pace; companion practice closures, async and TypeScript inference/union/error modelling. Stop companion videos whenever C PSet work is hard.

**Weeks 9–12:** CS50x Memory/Data Structures or next unit depending on actual pace; companion completes TS utilities and begins semantic HTML/CSS if typed utilities pass no-AI exit check.

**Weeks 13–20:** CS50x progression through Python, SQL and early web concepts as milestones permit; companion builds React UI, controlled forms and tests *only after JS/TS/CSS gates*.

**Weeks 21–23:** CS50x final-project work if reached; companion continues React or begins Node API fundamentals, depending on actual progress. CS50x remains the priority.

**After CS50x completion:** up to 16h/week on core, including DSA, system design, test/refactoring, FeedbackHub, deploy and interview work.

## 31 core competency units — proposed integration of audit decisions

| Unit | Main outcome | Original core weeks | Approx. assigned required video (measured) |
|---|---|---|---:|
| C01 | JS fundamentals + first strict TS annotations | 1 | 1.53h |
| C02 | Closures, async, event loop + TS fundamentals | 2 | 1.64h |
| C03 | Strict TS: narrowing and domain models | 3 | 0.68h |
| C04 | TypeScript generics and tested domain library | 4,5 | 1.05h |
| C05 | Semantic HTML, accessible CSS, layout and responsive design | 6,7 | 1.07h |
| C06 | React fundamentals and components | 8 | 0.70h |
| C07 | React state, events and forms | 9 | 0.66h |
| C08 | Async React, data fetching and error states | 10 | 0.68h |
| C09 | React testing, accessibility and integration | 11 | 1.25h |
| C10 | Frontend consolidation and independent feature | 12 | 1.30h |
| C11 | Node runtime and basic Express | 13 | 1.31h |
| C12 | API design, validation and integration | 14 | 1.51h |
| C13 | AuthN/authZ and safe request handling | 15 | 1.44h |
| C14 | Backend reliability and ownership testing | 16 | 1.33h |
| C15 | PostgreSQL foundations, constraints and Docker | 17 | 1.45h |
| C16 | Postgres joins, indexes, query plans and transactions | 18 | 1.03h |
| C17 | Drizzle, integration, migrations and ADR | 19 | 1.90h |
| C18 | NestJS modules, DI and guards (limited lab) | 20 | 2.04h |
| C19 | NestJS webhook/notification architecture lab | 21,22 | 6.11h |
| C20 | Next.js App Router and public board lab | 23 | 1.17h |
| C21 | Next.js server/client boundary and validation lab | 24 | 1.89h |
| C22 | Playwright, security and observability | 25 | 1.29h |
| C23 | Docker/Compose and reproducible setup | 26 | 0.67h |
| C24 | CI, deployment, backups and rollback | 26 | 0.55h |
| C25 | Launch preparation and recruitment | 27 | 0.39h |
| C26 | User feedback, analytics and measurement | 28 | 0.35h |
| C27 | Iteration and portfolio case study | 29 | 0.89h |
| C28 | Timed frontend practice and design patterns | 30 | 0.56h |
| C29 | API interview practice and system design | 31 | 2.17h |
| C30 | Unfamiliar code debugging, behavioural interviews | 32 | 0.78h |
| C31 | Mock interviews and final competency gates | 33 | 1.31h |

The compressed core units are **planning targets**, not yet an importable 31-week StudyDock replacement. The source IDs and original week numbering are intentionally untouched. Concentrated units C04, C05 and C19 require selecting essentials and measuring actual exercise time before treating 16h as feasible.

## Example 46-week calendar (adaptive, not a due-date contract)

| Calendar week | CS50x allocation | Companion/core allocation | Notes |
|---|---|---|---|
| 1 | 8h: CS50x-U01 (8h: Scratch and computational thinking) | 8h: C01 (8h: JS fundamentals + first strict TS annotations) | CS50x + Core |
| 2 | 8h: CS50x-U01 (6h: Scratch and computational thinking) + CS50x-U02 (2h: C fundamentals) | 8h: C01 (8h: JS fundamentals + first strict TS annotations) | CS50x + Core |
| 3 | 8h: CS50x-U02 (8h: C fundamentals) | 8h: C02 (8h: Closures, async, event loop + TS fundamentals) | CS50x + Core |
| 4 | 8h: CS50x-U02 (5h: C fundamentals) + CS50x-U03 (3h: Arrays and strings) | 8h: C02 (8h: Closures, async, event loop + TS fundamentals) | CS50x + Core |
| 5 | 8h: CS50x-U03 (8h: Arrays and strings) | 8h: C03 (8h: Strict TS: narrowing and domain models) | CS50x + Core |
| 6 | 8h: CS50x-U03 (4h: Arrays and strings) + CS50x-U04 (4h: Algorithms and recursion) | 8h: C03 (8h: Strict TS: narrowing and domain models) | CS50x + Core |
| 7 | 8h: CS50x-U04 (8h: Algorithms and recursion) | 8h: C04 (8h: TypeScript generics and tested domain library) | CS50x + Core |
| 8 | 8h: CS50x-U04 (3h: Algorithms and recursion) + CS50x-U05 (5h: Memory and pointers) | 8h: C04 (8h: TypeScript generics and tested domain library) | CS50x + Core |
| 9 | 8h: CS50x-U05 (8h: Memory and pointers) | 8h: C05 (8h: Semantic HTML, accessible CSS, layout and responsive design) | CS50x + Core |
| 10 | 8h: CS50x-U05 (2h: Memory and pointers) + CS50x-U06 (6h: Data structures in C) | 8h: C05 (8h: Semantic HTML, accessible CSS, layout and responsive design) | CS50x + Core |
| 11 | 8h: CS50x-U06 (8h: Data structures in C) | 8h: C06 (8h: React fundamentals and components) | CS50x + Core |
| 12 | 8h: CS50x-U06 (1h: Data structures in C) + CS50x-U07 (7h: Python and problem decomposition) | 8h: C06 (8h: React fundamentals and components) | CS50x + Core |
| 13 | 8h: CS50x-U07 (8h: Python and problem decomposition) | 8h: C07 (8h: React state, events and forms) | CS50x + Core |
| 14 | 8h: CS50x-U08 (8h: SQL and relational data) | 8h: C07 (8h: React state, events and forms) | CS50x + Core |
| 15 | 8h: CS50x-U08 (7h: SQL and relational data) + CS50x-U09 (1h: HTML, CSS, JavaScript) | 8h: C08 (8h: Async React, data fetching and error states) | CS50x + Core |
| 16 | 8h: CS50x-U09 (8h: HTML, CSS, JavaScript) | 8h: C08 (8h: Async React, data fetching and error states) | CS50x + Core |
| 17 | 8h: CS50x-U09 (6h: HTML, CSS, JavaScript) + CS50x-U10 (2h: Flask and web applications) | 8h: C09 (8h: React testing, accessibility and integration) | CS50x + Core |
| 18 | 8h: CS50x-U10 (8h: Flask and web applications) | 8h: C09 (8h: React testing, accessibility and integration) | CS50x + Core |
| 19 | 8h: CS50x-U10 (5h: Flask and web applications) + CS50x-U11 (3h: AI lecture, course wrap-up and final project design) | 8h: C10 (8h: Frontend consolidation and independent feature) | CS50x + Core |
| 20 | 8h: CS50x-U11 (8h: AI lecture, course wrap-up and final project design) | 8h: C10 (8h: Frontend consolidation and independent feature) | CS50x + Core |
| 21 | 8h: CS50x-U11 (4h: AI lecture, course wrap-up and final project design) + CS50x-U12 (4h: Final project, demonstration and certificate) | 8h: C11 (8h: Node runtime and basic Express) | CS50x + Core |
| 22 | 8h: CS50x-U12 (8h: Final project, demonstration and certificate) | 8h: C11 (8h: Node runtime and basic Express) | CS50x + Core |
| 23 | 4h: CS50x-U12 (4h: Final project, demonstration and certificate) | 8h: C12 (8h: API design, validation and integration) | CS50x + Core |
| 24 | 0–16 as neededh: — | 0–16 as neededh: B1: CS50x completion/recovery or engineering catch-up | FLEX BUFFER |
| 25 | 0h: — | 16h: C12 (8h: API design, validation and integration) + C13 (8h: AuthN/authZ and safe request handling) | Core only |
| 26 | 0h: — | 16h: C13 (8h: AuthN/authZ and safe request handling) + C14 (8h: Backend reliability and ownership testing) | Core only |
| 27 | 0h: — | 16h: C14 (8h: Backend reliability and ownership testing) + C15 (8h: PostgreSQL foundations, constraints and Docker) | Core only |
| 28 | 0h: — | 16h: C15 (8h: PostgreSQL foundations, constraints and Docker) + C16 (8h: Postgres joins, indexes, query plans and transactions) | Core only |
| 29 | 0h: — | 16h: C16 (8h: Postgres joins, indexes, query plans and transactions) + C17 (8h: Drizzle, integration, migrations and ADR) | Core only |
| 30 | 0h: — | 16h: C17 (8h: Drizzle, integration, migrations and ADR) + C18 (8h: NestJS modules, DI and guards (limited lab)) | Core only |
| 31 | 0h: — | 16h: C18 (8h: NestJS modules, DI and guards (limited lab)) + C19 (8h: NestJS webhook/notification architecture lab) | Core only |
| 32 | 0h: — | 16h: C19 (8h: NestJS webhook/notification architecture lab) + C20 (8h: Next.js App Router and public board lab) | Core only |
| 33 | 0h: — | 16h: C20 (8h: Next.js App Router and public board lab) + C21 (8h: Next.js server/client boundary and validation lab) | Core only |
| 34 | 0h: — | 16h: C21 (8h: Next.js server/client boundary and validation lab) + C22 (8h: Playwright, security and observability) | Core only |
| 35 | 0h: — | 16h: C22 (8h: Playwright, security and observability) + C23 (8h: Docker/Compose and reproducible setup) | Core only |
| 36 | 0h: — | 16h: C23 (8h: Docker/Compose and reproducible setup) + C24 (8h: CI, deployment, backups and rollback) | Core only |
| 37 | 0–16 as neededh: — | 0–16 as neededh: B2: backend/architecture integration recovery | FLEX BUFFER |
| 38 | 0h: — | 16h: C24 (8h: CI, deployment, backups and rollback) + C25 (8h: Launch preparation and recruitment) | Core only |
| 39 | 0h: — | 16h: C25 (8h: Launch preparation and recruitment) + C26 (8h: User feedback, analytics and measurement) | Core only |
| 40 | 0h: — | 16h: C26 (8h: User feedback, analytics and measurement) + C27 (8h: Iteration and portfolio case study) | Core only |
| 41 | 0h: — | 16h: C27 (8h: Iteration and portfolio case study) + C28 (8h: Timed frontend practice and design patterns) | Core only |
| 42 | 0h: — | 16h: C28 (8h: Timed frontend practice and design patterns) + C29 (8h: API interview practice and system design) | Core only |
| 43 | 0h: — | 16h: C29 (8h: API interview practice and system design) + C30 (8h: Unfamiliar code debugging, behavioural interviews) | Core only |
| 44 | 0h: — | 16h: C30 (8h: Unfamiliar code debugging, behavioural interviews) + C31 (8h: Mock interviews and final competency gates) | Core only |
| 45 | 0h: — | 8h: C31 (8h: Mock interviews and final competency gates) | Core only |
| 46 | 0–16 as neededh: — | 0–16 as neededh: B3: interview consolidation, failed problem revisits | FLEX BUFFER |

## How to use these files in StudyDock

1. Keep the **existing 595 core tasks and their IDs**. Do not import the V3 overlay as if it were a fully integrated 31-week plan.
2. `v4_proposals/CS50X_8_HOURS_PER_WEEK_PROPOSED_ONLY.csv` is a **proposal** to change `target_hours` from 16 to 8 while preserving all CS50 IDs. Do not re-import over live progress until upsert semantics have been confirmed in staging.
3. **A calendar row does not mark a source core week or DSA task complete.** Use `v4_schedule/46_WEEK_ILLUSTRATIVE_CALENDAR.csv` and `CORE_TASK_CROSSWALK_595_ROWS.csv` as the **source of truth for chronological scheduling**. The existing StudyDock importer may not understand an external schedule; implementing a view/schedule layer requires inspecting the actual app schema.
4. The V3 original overlay `source_v3_unchanged/v3_overlay/plan_template.csv` is archival/optional. Importing it as another mandatory learning plan would double-count work.
5. Use `DSA_76_PROBLEM_REGISTRY_V4.csv` for named exercises, with review dates based on actual solves rather than a large end buffer.
6. Track actual hours for four weeks. If you need 12–15h for CS50x regularly, accept a 2–5h companion week or reduce companion intensity rather than claiming the 8h allocation can satisfy every PSet.
7. Use Git and meaningful PR-style self-review, begin Docker when PostgreSQL is introduced, practice backup/restore and rollback before launch, recruit feedback users before deployment, and produce 3 small architecture write-ups along the way.

## Guarantees and non-guarantees

- **Verified:** all 595 existing core `task_id`s and 101 CS50 `task_id`s survive unchanged in this package; all CSVs are UTF-8 without BOM. The original V3 data is preserved.
- **Not verified:** actual live StudyDock import/upsert behavior, CS50 assignment time, coding/DSA completion time, or exact viability of each compressed competency unit.
- There is no automatic calendar mutation, no live Jira/StudyDock write, and no purchase recommendation.
