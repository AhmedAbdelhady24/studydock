# Product Engineer — Definitive 45-Week Learning Roadmap

> **Track order:** CS50x 2026 — 12 weeks → existing Product Engineer core — 33 weeks. Optional AI/FDE — separate 6-week track after the core. CS50x may take 14 weeks, making 47 core calendar weeks.


## V2: Independent engineering, DSA and design practice

This revision **does not add new mandatory StudyDock task IDs or course purchases**. It clarifies the existing weekly `quality`, `design`, `implementation` and `dsa` checkboxes. **Every core week has 2 distinct, named LeetCode problems** (66 assigned in total), a practical pattern checkpoint, and a short debugging drill. In CS50x, your official problem sets remain the primary challenge; extra interview problems are not required.

Use `audits/named_dsa_problem_registry.csv` to log distinct new problem solutions; the review schedule (+2, +6, +12 weeks) is *relative* and should be dated after you complete each initial solve, not treated as a fixed calendar date. A video, attempted problem, review attempt or CS50x problem set does not count as a distinct interview problem solved. The additional work is meant to be done **within existing coding, quality and design time allocations**; the measured-video workload has not changed.

- **Debug habit:** Reproduce → Hypothesize → Inspect evidence → Make minimal fix → Verify regression. See `audits/weekly_debugging_drills.csv`.
- **Pattern habit:** Solve a real design problem, build a small example in existing code, test it, and explain the tradeoff. See `audits/weekly_design_pattern_checkpoints.csv`.
- **StudyDock integrity:** Task IDs, week IDs, `plan_slug`, course IDs, required flags, and video assignments unchanged. Existing task descriptions were enriched; five previously empty DSA counts were set to 2. Stage and back up before reimporting; StudyDock upsert behavior is unverified.

## Milestones

1. **Weeks 1–12:** Complete official CS50x (10 problem sets + final project); enjoy programming again.
2. **Weeks 13–45:** Complete the existing 33-week full-stack learning core with its exact video lessons, 2 DSA-problem slots per week, design practice, architecture labs and FeedbackHub.
3. **Optional after Week 45:** AI/FDE six-week specialization (unchanged StudyDock IDs; legacy week labels 34–39 in that separate plan).

## Course expectations

- CS50x: **100% official assessment completion**, not 100% lecture attendance alone.
- 33-week core: keep the 18 existing course goals and their planned-coverage estimates; two TypeScript supplement goals are optional.
- All 38 additional Gemini-curated lessons are **optional** until you see that your workload allows them; original core requirements are unchanged.
- Do not buy additional courses. CS50x is free for the course certificate.
- Core interview DSA has **66 two-per-week slots**. Slots are not verified distinct solves until you record actual problem IDs. CS50 problem sets are separate.

## Honesty and measurement

- Video durations for local core files are measured with ffprobe; CS50 streaming lessons and hands-on tasks have **estimated**, not measured, duration.
- Distinguish planned coverage targets, scheduled-video coverage, and actual completed StudyDock tasks.
- All existing plan/course/task/week IDs remain unchanged and in a separate plan from the new CS50x phase.

## Phase 0 — CS50x 2026 (Roadmap Weeks 1–12)

### Foundation Week 01 — Scratch and computational thinking


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Scratch events / state:** On a separate Scratch practice project, reproduce a wrong event/loop outcome; isolate sprite state. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Abstraction:** Describe two Scratch blocks with single responsibilities; remove duplicated actions.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 0 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/0/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Algorithms, abstraction, loops, conditionals, events and visual programming.

**Milestone:** Scratch PSet 0 submitted and passing.


**Estimated hours:** lessons 2.5h + official implementation 8h + review 3.5h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 02 — C fundamentals


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — C compiler diagnostics:** On self-authored practice code, trigger and fix a C compiler warning with clear explanation. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Pure functions:** Split C input handling from calculation in an independent toy exercise.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 1 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/1/ | **Budget:** 16h (estimated, not measured).

**Concepts:** C types, functions, CLI, conditionals, loops, compilation and arithmetic.

**Milestone:** C PSet 1 submitted and passing.


**Estimated hours:** lessons 3h + official implementation 9h + review 3h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 03 — Arrays and strings


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Array bounds and strings:** With a standalone practice file, diagnose off-by-one indexing; use debugger/print tracing. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Single responsibility:** Extract one string-processing helper and articulate its invariant.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 2 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/2/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Arrays, strings, command-line parameters, memory layout and basic debugging.

**Milestone:** PSet 2 submitted and passing.


**Estimated hours:** lessons 3h + official implementation 9.5h + review 2.5h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 04 — Algorithms and recursion


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Search/sort traces:** Trace one incorrect sorting step on a tiny array and reason about the invariant. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Invariant-driven design:** Explain invariant, precondition, and termination for a toy search/sort routine.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 3 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/3/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Search and sort, Big-O, recursion and correctness.

**Milestone:** PSet 3 submitted and passing.


**Estimated hours:** lessons 3h + official implementation 10h + review 2h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 05 — Memory and pointers


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Pointers and memory:** Using a standalone toy program, find a memory error with available tools and explain lifetime. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Ownership and resource lifecycle:** Draw heap vs stack diagram for your own practice program; free acquired resources.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 4 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/4/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Pointers, address space, stack, heap, malloc/free and byte-level files.

**Milestone:** PSet 4 submitted and passing.


**Estimated hours:** lessons 3h + official implementation 10h + review 2h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 06 — Data structures in C


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Linked-list/hash-table memory:** On a self-authored toy node structure, trace missing free or a bad pointer. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Interface / Abstract data type:** Explain the contract and tradeoff of a hash-table interface, no extra implementation required.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 5 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/5/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Lists, stacks, queues, trees, hash tables, tries and memory ownership.

**Milestone:** PSet 5 submitted and passing.


**Estimated hours:** lessons 3h + official implementation 10h + review 2h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 07 — Python and problem decomposition


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Python exceptions / types:** Reproduce a ValueError or None-handling failure in a small separate script and fix. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Module boundaries:** Organize a separate toy Python script into small functions and input/output layer.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 6 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/6/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Python syntax, modules, exceptions, testing and translating from C.

**Milestone:** PSet 6 submitted and passing.


**Estimated hours:** lessons 3h + official implementation 9.5h + review 2.5h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 08 — SQL and relational data


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — SQLite query results:** Reproduce a join returning duplicates or missing rows; inspect query and test data. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Data modeling:** Describe constraints and relationships for a small independent schema.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 7 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/7/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Relational schema, SQL, joins, indexes, transactions and query integrity.

**Milestone:** PSet 7 submitted and passing.


**Estimated hours:** lessons 3h + official implementation 9h + review 3h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 09 — HTML, CSS, JavaScript


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Browser DevTools:** Diagnose a broken event handler or inaccessible button in a standalone demo page. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Separation of concerns:** Keep demo page structure, CSS, and JavaScript events separate.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 8 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/8/ | **Budget:** 16h (estimated, not measured).

**Concepts:** HTTP, DOM, semantic markup, CSS layout, JS events and browser debugging.

**Milestone:** PSet 8 submitted and passing.


**Estimated hours:** lessons 3h + official implementation 9h + review 3h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 10 — Flask and web applications


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Flask request lifecycle:** Reproduce a bad form submission or route mismatch in a separate toy app; trace request. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Controller/service separation:** Explain Flask request parsing vs domain decision in a toy app.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Week 9 | **Resource:** https://cs50.harvard.edu/x/2026/weeks/9/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Routes, templates, sessions, forms, SQL persistence and secure validation.

**Milestone:** PSet 9 submitted and passing.


**Estimated hours:** lessons 3h + official implementation 9.5h + review 2.5h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 11 — AI lecture, course wrap-up and final project design


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Final-project logging:** Identify a reproducible failure in your own final-project prototype, independently debug and log fix. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Tradeoff document:** Write a short independent final project decision record, scoped to your chosen project.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Final project / enrichment | **Resource:** https://cs50.harvard.edu/x/2026/project/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Understand permitted AI tools and course wrap-up; project scoping and technical design.

**Milestone:** All 10 problem sets passed; final project specification and working vertical slice.


**Estimated hours:** lessons 3h + official implementation 10h + review 2h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

### Foundation Week 12 — Final project, demonstration and certificate


**V2 practice checks (inside current study budget, not extra assignments):**

- [ ] **Debugging — Final-project regression test:** Reproduce and fix a final-project issue; demonstrate a retest before submission. Preserve a small bug report (reproduce → inspect → fix → verify). Work independently; no external AI assistance on assessed CS50x solutions.
- [ ] **Design thinking — Architecture explanation:** Explain one design tradeoff and a possible simpler alternative in final README.
- [ ] **Algorithms:** Apply the current CS50 concepts; external LeetCode problems remain optional until the core plan.


**Official unit:** Final project / enrichment | **Resource:** https://cs50.harvard.edu/x/2026/project/ | **Budget:** 16h (estimated, not measured).

**Concepts:** Integration, independent problem solving, debugging, documentation, testing and user demonstration.

**Milestone:** Final project submitted and passed; gradebook confirms completed course.


**Estimated hours:** lessons 0h + official implementation 13.5h + review 2.5h. Actual time varies; move a problem set into a buffer week if needed.

**Evidence:** gradebook / repo / screenshot link: __________________ | Actual hours: ____ | Reflection: __________________

## Optional buffer weeks 13–14 (not imported)

If either a challenging C assignment or the final project needs more time, extend the calendar by one or two weeks. These are **buffers**, not automatic extra requirements or imported tasks.

## After CS50x

Only after the CS50x gradebook milestone is satisfied, begin **Core Week 01** of the existing 33-week StudyDock plan. CS50 submissions never count as distinct LeetCode/NeetCode interview problems.

---

## Core Product Engineer Curriculum (Roadmap Weeks 13–45 / Core Weeks 1–33)

The following preserves your detailed 33-week source tracker, including its exact local lesson assignments. Its native **Core Week 01–33** numbering is intentionally unchanged for StudyDock.

### Core orientation and course-progress reference

**Original StudyDock core overview**

**Current professional background:** Technical Project Manager with prior engineering experience.  **Career goal:** Full-stack Product Engineer.  **Plan:** 33 core weeks at ~15–18 focused hours/week.  **Start date:** `__________`  **Target completion:** `__________`

> **Use this as a working checklist.** This file intentionally contains only the core learning path, course-coverage targets, weekly practice, portfolio milestones, and progress logs. No roadmap change history, optional AI/FDE track, or unrelated course inventory. Progress is a plan until you check it off yourself.

> **Optional resources update:** The original 33-week core tasks, exits, DSA and design-pattern requirements remain unchanged. Optional Harness Engineering lessons (Weeks 25–29) and *High Output Management* readings are tracked separately and never gate weekly completion. Their reading/project time is **not** included in measured-video workload totals. The six-week AI/FDE extension is a separate plan and import.

## Quick rules

- **Every week:** DSA/problem-solving, independent implementation, and at least one review of errors or prior problems.
- **Design patterns:** Weeks 1–7 focus on clean-code foundations (not rote pattern memorization). Weeks 8–19 apply small design principles; Weeks 20–22 deliberately practice DI/Factory/Strategy/Guards in NestJS; Weeks 23–29 reinforce architectural patterns; Weeks 30–33 provide explicit low-level design and pattern interview practice.
- **When a week is done:** all weekly checkboxes, a working artifact or demonstrable lab, and a short explanation in your own words. You may check a lesson as studied but not claim mastery until its exit test passes.
- **AI discipline:** independent labs, DSA and mocks without generated answers; AI explanations and post-attempt review allowed. In normal project work, tools may assist with boilerplate if you can verify and explain what ships.
- **No forced speed:** If the Week 2 JS or Week 12 React gate is not met, repeat the necessary practice before moving forward.

## Progress dashboard

- [ ] All 33 weeks complete
- [ ] JavaScript + TypeScript core checkpoint passed (Week 5)
- [ ] Frontend checkpoint passed (Week 12)
- [ ] Full-stack API and database checkpoint passed (Week 19)
- [ ] Dedicated NestJS checkpoint passed (Week 22)
- [ ] Deployment and security checkpoint passed (Week 26)
- [ ] Shipped product + real user iteration checkpoint passed (Week 29)
- [ ] Technical interview readiness checkpoint passed (Week 33)

| Week | Focus | Completed | Actual hours | PR / evidence |
|---|---|:---:|---:|---|
| [W01](#week-01) | JavaScript reboot: syntax, functions and debugging | ☐ | ___ | — |
| [W02](#week-02) | JavaScript mechanics: closures and async | ☐ | ___ | — |
| [W03](#week-03) | Strict TypeScript: types and inference | ☐ | ___ | — |
| [W04](#week-04) | Practical TypeScript: functions and generics | ☐ | ___ | — |
| [W05](#week-05) | TypeScript in application code | ☐ | ___ | — |
| [W06](#week-06) | HTML and CSS browser fundamentals | ☐ | ___ | — |
| [W07](#week-07) | CSS layouts and responsive design | ☐ | ___ | — |
| [W08](#week-08) | React fundamentals and components | ☐ | ___ | — |
| [W09](#week-09) | React state, forms and UI accessibility | ☐ | ___ | — |
| [W10](#week-10) | React effects, data fetching and shared state | ☐ | ___ | — |
| [W11](#week-11) | Testing React and TypeScript | ☐ | ___ | — |
| [W12](#week-12) | Frontend MVP and first practical interview | ☐ | ___ | — |
| [W13](#week-13) | Node.js runtime and developer tools | ☐ | ___ | — |
| [W14](#week-14) | REST API basics with Express | ☐ | ___ | — |
| [W15](#week-15) | Validation, reliability and API testing | ☐ | ___ | — |
| [W16](#week-16) | Authentication and authorization | ☐ | ___ | — |
| [W17](#week-17) | PostgreSQL fundamentals | ☐ | ___ | — |
| [W18](#week-18) | PostgreSQL concurrency and indexing | ☐ | ___ | — |
| [W19](#week-19) | Drizzle and complete full-stack integration | ☐ | ___ | — |
| [W20](#week-20) | NestJS fundamentals: controllers, modules and DI | ☐ | ___ | — |
| [W21](#week-21) | NestJS authentication, guards and persistence | ☐ | ___ | — |
| [W22](#week-22) | NestJS testing, background work and architecture | ☐ | ___ | — |
| [W23](#week-23) | Next.js App Router fundamentals | ☐ | ___ | — |
| [W24](#week-24) | Next.js mutations, caching and security | ☐ | ___ | — |
| [W25](#week-25) | Browser E2E, web security and observability | ☐ | ___ | — |
| [W26](#week-26) | Docker, CI/CD and production deployment | ☐ | ___ | — |
| [W27](#week-27) | Launch a narrow MVP and conduct discovery | ☐ | ___ | — |
| [W28](#week-28) | Measure real behavior and prioritize | ☐ | ___ | — |
| [W29](#week-29) | Ship an iteration and write the case study | ☐ | ___ | — |
| [W30](#week-30) | OOP, SOLID, and low-level design | ☐ | ___ | — |
| [W31](#week-31) | System design: practical backend systems | ☐ | ___ | — |
| [W32](#week-32) | Practical coding and debugging interviews | ☐ | ___ | — |
| [W33](#week-33) | Full interview loop and portfolio readiness | ☐ | ___ | — |

## Core course completion targets

**Meaning:** Targets describe intended **topic/learning-outcome coverage by Week 33**; they are not percentages of local catalog video files and do not represent actual course completion. The supplemental `course_coverage_audit.csv` reports the precise scheduled-versus-cataloged video counts. Your actual percentage must be entered after checking the course itself. Reaching an exit criterion matters more than hitting a percentage.

| Course | Planned weeks | Expected coverage | Actual coverage | Finished assigned exercises? |
|---|---|---:|---:|:---:|
| JavaScript: The Hard Parts v3 | 1–2 | 80–100% | ___% | ☐ |
| Total TypeScript Pro Essentials | 3–5 | 40–65% | ___% | ☐ |
| CSS for JavaScript Developers | 6–10 | 50–70% | ___% | ☐ |
| Epic React v2 | 8–12 | 30–45% | ___% | ☐ |
| Complete Intro to React v9 | 8–12 | 15–30% | ___% | ☐ |
| Testing Fundamentals — Steve Kinney | 11–12 | 80–100% | ___% | ☐ |
| Introduction to Node.js v3 — Scott Moss | 13–14 | 90–100% | ___% | ☐ |
| API Design in Node.js v5 — Scott Moss | 14–19 | 75–95% | ___% | ☐ |
| Complete Intro to SQL & PostgreSQL — Brian Holt | 17–19 | 80–100% | ___% | ☐ |
| Tom Ray: Master NestJS by Building Real-World Projects | 20–22 | 35–60% | ___% | ☐ |
| Next.js Fundamentals v4 | 23–24 | 70–90% | ___% | ☐ |
| Playwright: Automated Testing & AI Workflows | 25 | 60–80% | ___% | ☐ |
| Web Security v2 | 16, 25 | 50–75% | ___% | ☐ |
| The Last Algorithms Course You’ll Need — ThePrimeagen | 1–19 + review | 75–100% | ___% | ☐ |
| NeetCode 150 / Grind 75 | Every week | ~65–85 distinct problems | ___% | ☐ |
| Ultimate Design Patterns + Refactoring.Guru | 15–33 | 20–40% | ___% | ☐ |

### Optional parallel resources (do not gate core completion)

| Resource | Weeks | Trackable target | Required? |
|---|---|---|---|
| [Learn Harness Engineering](https://github.com/walkinglabs/learn-harness-engineering) | 25–29 | 9 selected lectures and P05 experiment; actual progress tracked item by item | No |
| *High Output Management*, Andrew S. Grove | 13, 20, 27, 30 | Four short reading and reflection sessions, not whole-book completion | No |
| [CS50P](https://cs50.harvard.edu/python/) | Optional separate Weeks 34–39 | Selected lessons, no full beginner track | No |
| [Maxime Labonne LLM Engineer](https://github.com/mlabonne/llm-course) | Optional separate Weeks 34–39 | Selected engineer modules only | No |
| [Andrew Ng Machine Learning Specialization](https://www.coursera.org/specializations/machine-learning-introduction) | Deferred | 0% scheduled; not needed for core product-engineering exit | No |

### Exact syllabus focus for the courses

- **JavaScript: The Hard Parts v3** (Weeks 1–2): Core execution context, closure and async exercises.
- **Total TypeScript Pro Essentials** (Weeks 3–5): Strict types, narrowing, generics and reusable types.
- **CSS for JavaScript Developers** (Weeks 6–10): Layout, responsive, Flexbox, Grid, positioning.
- **Epic React v2** (Weeks 8–12): Fundamentals, Hooks, targeted advanced practice.
- **Complete Intro to React v9** (Weeks 8–12): Beginner fallback and selected ecosystem modules.
- **Testing Fundamentals — Steve Kinney** (Weeks 11–12): Unit/component/integration and mocks.
- **Introduction to Node.js v3 — Scott Moss** (Weeks 13–14): Modules, runtime, I/O and HTTP.
- **API Design in Node.js v5 — Scott Moss** (Weeks 14–19): TypeScript, REST, validation, auth and tests.
- **Complete Intro to SQL & PostgreSQL — Brian Holt** (Weeks 17–19): SQL, joins, relational design and transactions.
- **Tom Ray: Master NestJS by Building Real-World Projects** (Weeks 20–22): Project 1 plus selected DB, security and testing modules.
- **Next.js Fundamentals v4** (Weeks 23–24): App Router, server features, actions and caching.
- **Playwright: Automated Testing & AI Workflows** (Weeks 25): Browser regression and auth tests.
- **Web Security v2** (Weeks 16, 25): Session safety, XSS, CSRF, SQLi, auth boundaries.
- **The Last Algorithms Course You’ll Need — ThePrimeagen** (Weeks 1–19 + review): DSA basics and implementation; not equivalent to LeetCode proficiency.
- **NeetCode 150 / Grind 75** (Weeks Every week): Problem-solving target, NOT percentage of course completed.
- **Ultimate Design Patterns + Refactoring.Guru** (Weeks 15–33): Strategy, Factory, Adapter, Observer, State, DI, refactoring.

## Weekly effort template

| Workstream | Guideline (16h baseline) |
|---|---:|
| Guided lessons + course exercises | 4 h |
| Independently building, testing and debugging | 7 h |
| DSA including reviewing mistakes | 3 h |
| Design/architecture, interview communication, user feedback and review | 2 h |
| **Total** | **16 h** |

At 15–18 hours weekly, **33 weeks = 495–594 planned hours** (16h baseline = 528h). In early fundamentals weeks, shift more time toward guided exercises as needed; during Weeks 30–33, move course time toward timed mocks.

## Measured video workload + provisional practice time (20 October 2026)

All **312 scheduled video assignments** match measured local media durations: **247 required**, **65 optional**, using **282 unique video files** and **30 repeated assignments**. Videos repeated in different weeks are counted once per assignment for study-time budgeting. The local catalog includes **2,176** videos, with **2,175** successfully probed. One invalid, unscheduled MP4 is reported in `scan_failures.csv`. `ffprobe` validates container metadata, not complete end-to-end playback.

**Critical distinction:** Video hours below are measured at 1× playback speed. The **9.25 hours per week for practice** is a *proposed scenario*, not measured learner effort. It allocates 4h implementation, 2h DSA, 1h design, 0.75h quality/review, 0.5h exit check, and 1h course/concept work. The report classifies all 33 weeks as **UNVERIFIED** for full workload, until that practice allowance is validated. With this assumption, all 33 fit within 16h, even including optional viewing. This **does not mean every week is guaranteed to fit**; hands-on course workshops and implementation may demand more time than budgeted. 

| Week | Required videos | Required measured video h | Optional measured video h | Proposed required total h | 16h budget check |
|---|---:|---:|---:|---:|---|
| 01 | 8 | 1.53 | 0.00 | 10.78 | **UNVERIFIED** (scenario fits) |
| 02 | 10 | 1.64 | 0.00 | 10.89 | **UNVERIFIED** (scenario fits) |
| 03 | 10 | 0.68 | 0.27 | 9.93 | **UNVERIFIED** (scenario fits) |
| 04 | 9 | 0.47 | 0.05 | 9.72 | **UNVERIFIED** (scenario fits) |
| 05 | 9 | 0.58 | 0.09 | 9.83 | **UNVERIFIED** (scenario fits) |
| 06 | 7 | 0.38 | 0.26 | 9.63 | **UNVERIFIED** (scenario fits) |
| 07 | 7 | 0.69 | 0.32 | 9.94 | **UNVERIFIED** (scenario fits) |
| 08 | 8 | 0.70 | 0.31 | 9.95 | **UNVERIFIED** (scenario fits) |
| 09 | 7 | 0.66 | 0.31 | 9.91 | **UNVERIFIED** (scenario fits) |
| 10 | 5 | 0.68 | 0.46 | 9.93 | **UNVERIFIED** (scenario fits) |
| 11 | 8 | 1.25 | 0.53 | 10.50 | **UNVERIFIED** (scenario fits) |
| 12 | 8 | 1.30 | 0.31 | 10.55 | **UNVERIFIED** (scenario fits) |
| 13 | 8 | 1.31 | 0.48 | 10.56 | **UNVERIFIED** (scenario fits) |
| 14 | 8 | 1.51 | 0.27 | 10.76 | **UNVERIFIED** (scenario fits) |
| 15 | 9 | 1.44 | 0.21 | 10.69 | **UNVERIFIED** (scenario fits) |
| 16 | 10 | 1.33 | 0.23 | 10.58 | **UNVERIFIED** (scenario fits) |
| 17 | 8 | 1.45 | 0.33 | 10.70 | **UNVERIFIED** (scenario fits) |
| 18 | 7 | 1.03 | 0.37 | 10.28 | **UNVERIFIED** (scenario fits) |
| 19 | 9 | 1.90 | 0.33 | 11.15 | **UNVERIFIED** (scenario fits) |
| 20 | 8 | 2.04 | 0.54 | 11.29 | **UNVERIFIED** (scenario fits) |
| 21 | 8 | 2.16 | 0.88 | 11.41 | **UNVERIFIED** (scenario fits) |
| 22 | 8 | 3.95 | 0.79 | 13.20 | **UNVERIFIED** (scenario fits) |
| 23 | 7 | 1.17 | 0.40 | 10.42 | **UNVERIFIED** (scenario fits) |
| 24 | 9 | 1.89 | 0.71 | 11.14 | **UNVERIFIED** (scenario fits) |
| 25 | 8 | 1.29 | 0.14 | 10.54 | **UNVERIFIED** (scenario fits) |
| 26 | 7 | 1.22 | 0.43 | 10.47 | **UNVERIFIED** (scenario fits) |
| 27 | 3 | 0.39 | 0.23 | 9.64 | **UNVERIFIED** (scenario fits) |
| 28 | 3 | 0.35 | 0.33 | 9.60 | **UNVERIFIED** (scenario fits) |
| 29 | 4 | 0.89 | 0.27 | 10.14 | **UNVERIFIED** (scenario fits) |
| 30 | 7 | 0.56 | 0.26 | 9.81 | **UNVERIFIED** (scenario fits) |
| 31 | 8 | 2.17 | 0.37 | 11.42 | **UNVERIFIED** (scenario fits) |
| 32 | 6 | 0.78 | 0.37 | 10.03 | **UNVERIFIED** (scenario fits) |
| 33 | 6 | 1.31 | 0.36 | 10.56 | **UNVERIFIED** (scenario fits) |

The 16-hour target is preserved. If your actual independent practice consistently needs more than the 9.25h allowance, extend a week instead of skipping required exit checks or silently moving imported task IDs. See `weekly_workload_verified.csv` and `practice_allocations_proposed.csv` for evidence and assumptions.


> **External-work caveat (optional additions):** The video durations and 312 scheduled local-video assignments below were measured before this optional-resource update and are unchanged. The newly assigned 10 online Harness Engineering lectures/project items plus four book sessions have **unknown, unmeasured** effort; fit them into spare time by dropping optional viewing/reading first, not by dropping required independent exercises. No weekly budget has been re-certified.

## Phase map

| Phase | Weeks | Outcome | Primary resources |
|---|---|---|---|
| I | 01–02 | JavaScript and debugging | JavaScript: The Hard Parts v3 |
| II | 03–05 | TypeScript | Total TypeScript Pro Essentials |
| III | 06–07 | Web and CSS fundamentals | CSS for JavaScript Developers |
| IV | 08–12 | React and frontend testing | Epic React v2 + targeted React v9 + Testing Fundamentals |
| V | 13–16 | Node and Express API development | Introduction to Node.js v3 + API Design v5 |
| VI | 17–19 | SQL, PostgreSQL and full-stack integration | Complete Intro to SQL & PostgreSQL + Drizzle |
| VII | 20–22 | Dedicated NestJS training | Tom Ray: Master NestJS by Building Real-World Projects |
| VIII | 23–24 | Full-stack Next.js learning | Next.js Fundamentals v4 |
| IX | 25–26 | Testing, security and deployment | Playwright + Web Security v2 + Docker/CI |
| X | 27–29 | Product launch, measurement, iteration | PostHog documentation + product handbook |
| XI | 30–33 | Engineering and interview sprint | NeetCode + design patterns + System Design Primer |

## Project scope: FeedbackHub

Build **one narrow, production-quality feedback-management product**: collect feedback, list/filter it, update status with an audit trail, authorize organization members, and track important actions. **Never invent real-user traction.**

- **Frontend:** React + TypeScript, Vite, Tailwind, accessible UI primitives, Vitest/React Testing Library.
- **Main backend:** Standalone TypeScript/Express API + PostgreSQL + Drizzle. Do not unnecessarily mix Next.js server actions into this application.
- **NestJS learning service:** Separate small API built during Weeks 20–22 to understand DI, guards, validation, persistence and testing; *not* a mandatory rewrite of FeedbackHub.
- **Next.js learning slice:** Separate small full-stack exercise during Weeks 23–24 with its own clear data-access boundary; compare the two architectures in your notes.
- **Quality:** Playwright E2E, secure auth/authorization, migrations, Docker, CI, deployments, monitoring, user feedback and PostHog analytics.

---

## Inventory-mapped video lessons

This edition adds **specific video assignments** grounded in the uploaded `full-title-catalog.csv` (20 October 2026). The verified local catalog lists **2,176 video paths** (2,175 measured durations; one invalid, unscheduled file). These are inventory/probing facts, **not evidence that lessons were watched, exercised, or completed**. Its source and metadata-check fields are preserved in the companion catalog. Resource selections below refer to paths relative to your course library root, not to files uploaded to this chat.

- Lessons are **curated**, not a promise to complete every video. Prioritize labs over video hours.
- If a listed course video is unavailable or truncated, use the linked official documentation/course page for the same concept; do not guess a missing video title.
- Every week continues to require DSA problem-solving and design/architecture practice, **in addition** to watching relevant videos. A DSA explainer video does not count as a solved problem.
- Keep your pre-existing task IDs and evidence. New video tasks have stable IDs derived from inventory paths.
- **StudyDock import:** You confirmed that the prior plan and course CSVs imported successfully after removing the UTF-8 BOM. This revision writes **UTF-8 without BOM** and preserves the exact previously imported columns and IDs. Back up your progress before importing the revision.

### Catalog boundaries and learning limitations

- Total TypeScript Pro Essentials now has **369 listed videos**. Only curated lessons are mandatory; do not mistake the original estimated course percentages for a measured fraction of these 369 videos.
- Complete Intro to React v9 now has **50 listed videos**, including its previously unlisted middle lessons. Use TanStack Query/Router and Vitest lessons selectively, as scheduled.
- The full-title catalog enumerates the video files recorded in the supplied library, but lesson count alone does not guarantee the entire publisher curriculum is present. NeetCode problem practice is still mandatory every week.
- Web Security v2, Docker, GitHub Actions and PostHog dedicated course videos are not individually listed in this inventory. Use official resources instead until files are supplied/located.
- The course completion percentages above are **aspirational topic-coverage targets**, not ratios of the local catalog. Use `course_coverage_audit.csv` for required/optional video assignments, unique files, repeats, and scheduled-file coverage. Watching assigned videos is never equivalent to passing an exit test.

## Learning video catalog — how to use it

The companion `full_video_catalog.csv` contains **2,176 full-title entries** and the precise local relative file paths from the uploaded catalog. Use `study_priority=required` to filter core video lessons, `optional` for reinforcement, and `reference_only` to browse your wider library without expanding your workload. The `assigned_weeks` column lets you locate every selected video.

**Source confidence:** The uploaded catalog includes `title_source`, `evidence`, `title_status`, and `metadata_check`. The refreshed `full_video_catalog.csv` has `duration_seconds` measured via ffprobe on 2,175 files; one corrupt MP4 is still excluded. Successful container probing does not certify end-to-end playback. No student progress is pre-checked.

**Completion interpretation:** Week completion requires the exit check, independent exercises, DSA, and design-principle practice. Course-level target percentages are rough planning goals, **not** a validated estimate of the percentage of available local videos assigned. Use `course_coverage_audit.csv` for the actual counts.

**App import compatibility:** `plan_template.csv` and `courses_template.csv` retain the *previous* StudyDock CSV column layout and stable task IDs. They are **not validated against your app's exact `public/templates/` templates**, which were not uploaded. Do not blindly import into a production database; upload the actual templates for a schema check first.

## Verified inventory interpretation and remaining tasks

- **Video files (all resources):** 2,176 paths; 2,175 `ffprobe` duration successes, one invalid unscheduled file. Catalog counts represent local paths, not unique educational lectures or publisher completeness.
- **NeetCode algorithms:** 57 algorithm course videos. The additional 20 system-design and 22 full-stack videos are separate areas and are **not** counted as algorithm/problem completions.
- **ThePrimeagen original algorithms course:** 8 original video paths, plus 26 additional Part 2 videos cataloged separately. One original unscheduled file cannot be probed.
- **StudyDock imports:** Stable IDs, all 543 tasks and 16 course goals preserved. Plan import header/rows unchanged; course-goal **notes alone** updated to reflect verified counts. Both import CSV files use UTF-8 without BOM. Existing completion records remain unverified because no progress export was supplied.
- **Course targets versus scheduling:** Course targets are aspirations for learning outcomes, while scheduled video coverage is a count of cataloged paths selected. Small curated selections do **not** prove 80–100% literal video-course completion. `course_coverage_verified.csv` has both values and no inferred actual learner completion.
- **DSA:** 56 structured solve slots versus 66 in 33 weekly descriptions. No task text or ID was changed. A five-field metadata correction and a 75-slot problem registry are proposals outside the import.

## Detailed weekly checklists

<a id="week-01"></a>

## Detailed 33-week core checklists

### Roadmap Week 13 — Core Week 01: JavaScript reboot: syntax, functions and debugging


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Two Sum (LC 1)](https://leetcode.com/problems/two-sum/) and [Contains Duplicate (LC 217)](https://leetcode.com/problems/contains-duplicate/). Pattern: Arrays / Big-O. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — JS breakpoint tracing:** Reproduce a wrong loop boundary or stale reference; stop at breakpoints and inspect variables. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Pure functions and separation of concerns:** Refactor one JS utility so input/output and side effects are separate; demonstrate deterministic tests. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.53h required (8 assignments); 0.00h optional (0 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** JavaScript: The Hard Parts v3 + targeted javascript.info refresh  
**Concepts to learn:** Variables/const/let, functions, arrays, objects, control flow, references, debugger breakpoints

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `2. Execution Context.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/2. Execution Context.mp4`
- [ ] **Video lesson:** `3. Call Stack.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/3. Call Stack.mp4`
- [ ] **Video lesson:** `4. Callbacks & Higher Order Functions.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/4. Callbacks & Higher Order Functions.mp4`
- [ ] **Video lesson:** `5. Copy and Change an Array.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/5. Copy and Change an Array.mp4`
- [ ] **Video lesson:** `7. Declarative & Readable Code.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/7. Declarative & Readable Code.mp4`
- [ ] **Video lesson:** `9. Non-Mutating Array Methods.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/9. Non-Mutating Array Methods.mp4`
- [ ] **Video lesson:** `04. Variable Declarations & Inference.mp4`  
  - Library path: `./FE/TypeScript/Frontend Masters - TypeScript 5+ Fundamentals/04. Variable Declarations & Inference.mp4`
- [ ] **Video lesson:** `03 STATIC ARRAYS.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/02 ARRAYS/03 STATIC ARRAYS.mp4`

**Complementary reference (when relevant):**
- [javascript.info — targeted topics](https://javascript.info/) or selected *Eloquent JavaScript* 4e chapters (choose one reading supplement)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Variables/const/let, functions, arrays, objects, control flow, references, debugger breakpoints.
- [ ] **Independent coding:** Implement array sum, filtering, grouping and deduplication without library helpers.
- [ ] **Independent coding:** Build a tiny CLI task manager with pure functions and simple validation.
- [ ] **DSA (required this week):** Big O basics; solve 2 EASY array problems, then redo at least 1 without notes.
- [ ] **Design / patterns (required this week):** Clean function boundaries, inputs/outputs, pure vs impure functions; no GoF patterns yet.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Explain and trace code, write 5 small functions with edge cases, and run them without AI.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-02"></a>

### Roadmap Week 14 — Core Week 02: JavaScript mechanics: closures and async


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Valid Anagram (LC 242)](https://leetcode.com/problems/valid-anagram/) and [Group Anagrams (LC 49)](https://leetcode.com/problems/group-anagrams/). Pattern: Hash maps and frequency. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Promise rejection ordering:** Reproduce an unhandled promise rejection or stale async race; inspect the event loop and error chain. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Composition / Strategy for retry policy:** Split HTTP request transport from retry policy; compare two interchangeable retry implementations. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.64h required (10 assignments); 0.00h optional (0 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** JavaScript: The Hard Parts v3  
**Concepts to learn:** Execution context, closure, callbacks, promises, async/await, event loop, error propagation, prototypes at a high level

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `11. Closure.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/11. Closure.mp4`
- [ ] **Video lesson:** `14. Function Scope Backpack.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/14. Function Scope Backpack.mp4`
- [ ] **Video lesson:** `16. Closure Scope.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/16. Closure Scope.mp4`
- [ ] **Video lesson:** `19. Closure Use Cases.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/19. Closure Use Cases.mp4`
- [ ] **Video lesson:** `30. Asynchronous Code Overview.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/30. Asynchronous Code Overview.mp4`
- [ ] **Video lesson:** `33. Event Loop.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/33. Event Loop.mp4`
- [ ] **Video lesson:** `34. Promises Overview.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/34. Promises Overview.mp4`
- [ ] **Video lesson:** `35. Promises and the Fetch API.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/35. Promises and the Fetch API.mp4`
- [ ] **Video lesson:** `38. Microtask Queue.mp4`  
  - Library path: `./FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/38. Microtask Queue.mp4`
- [ ] **Video lesson:** `27 Hash Usage.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/10 HASHING/27 Hash Usage.mp4`

**Complementary reference (when relevant):**
- [javascript.info — targeted topics](https://javascript.info/) or selected *Eloquent JavaScript* 4e chapters (choose one reading supplement)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Execution context, closure, callbacks, promises, async/await, event loop, error propagation, prototypes at a high level.
- [ ] **Independent coding:** Implement debounce and throttle with usage examples.
- [ ] **Independent coding:** Implement fetchJson with timeout, retry and exponential backoff using mocked fetch.
- [ ] **DSA (required this week):** Maps/Sets and frequency counters; solve 2 EASY hashing problems; review Week 1.
- [ ] **Design / patterns (required this week):** Separation of concerns: transport, transformation, retry policy; discuss composition.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Explain a closure and event-loop ordering; independently debug an asynchronous failure.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-03"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 24. Stack Memory vs. Heap Memory — FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/24. Stack Memory vs. Heap Memory.mp4


### Roadmap Week 15 — Core Week 03: Strict TypeScript: types and inference


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Valid Palindrome (LC 125)](https://leetcode.com/problems/valid-palindrome/) and [Two Sum II - Input Array Is Sorted (LC 167)](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/). Pattern: Two pointers. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — TypeScript narrowing:** Reproduce an invalid union narrowing; use tsc diagnostics and a failing test to fix it. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Discriminated unions / State pattern foundation:** Model ready/loading/error as a tagged TypeScript union; show one impossible state rejected by TypeScript. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.68h required (10 assignments); 0.27h optional (5 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Total TypeScript Pro Essentials  
**Concepts to learn:** tsconfig strict, inference, unknown vs any, unions, literal types, narrowing, optional properties

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `001 TypeScript's Relationship with JavaScript.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/001 TypeScript's Relationship with JavaScript.mp4`
- [ ] **Video lesson:** `009 Convert a TypeScript File into a JavaScript File.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/009 Convert a TypeScript File into a JavaScript File.mp4`
- [ ] **Video lesson:** `010 Compile TypeScript to JavaScript with the TypeScript CLI.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/010 Compile TypeScript to JavaScript with the TypeScript CLI.mp4`
- [ ] **Video lesson:** `018 TypeScript as a Linter.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/018 TypeScript as a Linter.mp4`
- [ ] **Video lesson:** `021 Quickly Create Scripts with tsx.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/021 Quickly Create Scripts with tsx.mp4`
- [ ] **Video lesson:** `025 Annotating Function Parameters.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/025 Annotating Function Parameters.mp4`
- [ ] **Video lesson:** `026 Basic Types in TypeScript.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/026 Basic Types in TypeScript.mp4`
- [ ] **Video lesson:** `032 Typing Object Literals.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/032 Typing Object Literals.mp4`
- [ ] **Video lesson:** `12. Union Types.mp4`  
  - Library path: `./FE/TypeScript/Frontend Masters - TypeScript 5+ Fundamentals/12. Union Types.mp4`
- [ ] **Video lesson:** `30. Type Guards.mp4`  
  - Library path: `./FE/TypeScript/Frontend Masters - TypeScript 5+ Fundamentals/30. Type Guards.mp4`
- [ ] **DSA explanation:** `3. Two Pointers.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/1. Arrays/3. Two Pointers.mp4`

**Newly clarified optional video titles (supplement, not extra mandatory work):**

- [ ] `023 Fixing Errors in the add Function.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/023 Fixing Errors in the add Function.mp4`
- [ ] `037 Creating type Aliases.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/037 Creating type Aliases.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Handling Null Values in TypeScript`
  - Path: `FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/081 Handling Null Values in TypeScript.mp4`
- [ ] `Narrowing Unions with typeof`
  - Path: `FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/091 Narrowing Unions with typeof.mp4`

**Complementary reference (when relevant):**
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: tsconfig strict, inference, unknown vs any, unions, literal types, narrowing, optional properties.
- [ ] **Independent coding:** Convert the Week 2 utilities to strict TypeScript.
- [ ] **Independent coding:** Model success/error HTTP results with discriminated unions and type-safe error handling.
- [ ] **DSA (required this week):** Two pointers; solve 2 EASY problems in TypeScript; revisit earlier hashing.
- [ ] **Design / patterns (required this week):** Model valid states: prefer a tagged union to conflicting boolean flags.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Typecheck without suppressions or blanket any; explain narrowing and trade-offs.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-04"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 16. Interface extends & implements — FE/TypeScript/Frontend Masters - TypeScript 5+ Fundamentals/16. Interface extends & implements.mp4


### Roadmap Week 16 — Core Week 04: Practical TypeScript: functions and generics


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Best Time to Buy and Sell Stock (LC 121)](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) and [Maximum Average Subarray I (LC 643)](https://leetcode.com/problems/maximum-average-subarray-i/). Pattern: Sliding window. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Generic inference:** Reproduce a generic parameter inference bug; reduce it to a minimal failing type test. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Interface segregation and generics:** Use a small typed interface and generic transform; demonstrate why a huge configurable abstraction is unnecessary. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.47h required (9 assignments); 0.05h optional (2 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Total TypeScript Pro Essentials  
**Concepts to learn:** Function overloads vs unions, generics, keyof, indexed access, utility types, reusable API types

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `028 Optional Function Parameters.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/028 Optional Function Parameters.mp4`
- [ ] **Video lesson:** `034 Making Object Property Types Optional.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/034 Making Object Property Types Optional.mp4`
- [ ] **Video lesson:** `039 Two Syntaxes for Arrays.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/039 Two Syntaxes for Arrays.mp4`
- [ ] **Video lesson:** `044 Tuples for Precise Array Structures in TypeScript.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/044 Tuples for Precise Array Structures in TypeScript.mp4`
- [ ] **Video lesson:** `356 Inference in Generic Functions.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/356 Inference in Generic Functions.mp4`
- [ ] **Video lesson:** `358 Type Parameter Constraints with Generic Functions.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/358 Type Parameter Constraints with Generic Functions.mp4`
- [ ] **Video lesson:** `360 Combining Generic Types with Generic Functions.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/360 Combining Generic Types with Generic Functions.mp4`
- [ ] **Video lesson:** `31. When to Use Generics.mp4`  
  - Library path: `./FE/TypeScript/Frontend Masters - TypeScript 5+ Fundamentals/31. When to Use Generics.mp4`
- [ ] **Video lesson:** `1. Sliding Window Fixed.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/1. Arrays/1. Sliding Window Fixed.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Introduction to Generic Types`
  - Path: `FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/332 Introduction to Generic Types.mp4`
- [ ] `Add Constraints to a Type Parameter`
  - Path: `FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/339 Add Constraints to a Type Parameter.mp4`

**Complementary reference (when relevant):**
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Function overloads vs unions, generics, keyof, indexed access, utility types, reusable API types.
- [ ] **Independent coding:** Build generic paginate, groupBy and typed event-emitter helpers.
- [ ] **Independent coding:** Write type checks and runtime unit tests for incorrect and correct inputs.
- [ ] **DSA (required this week):** Sliding window; solve 2 EASY problems and compare naive vs linear-time solutions.
- [ ] **Design / patterns (required this week):** Interface segregation and reusable abstractions; avoid speculative generic frameworks.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Create two useful generic helpers and explain why the type constraints are safe.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-05"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 19. Generic Constraints — FE/TypeScript/Frontend Masters - Intermediate TypeScript/19. Generic Constraints.mp4
- [ ] Watch: 20. satisfies — FE/TypeScript/Frontend Masters - Intermediate TypeScript/20. satisfies.mp4
- [ ] Watch: 23. Utility Types — FE/TypeScript/Frontend Masters - Intermediate TypeScript/23. Utility Types.mp4


### Roadmap Week 17 — Core Week 05: TypeScript in application code


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Valid Parentheses (LC 20)](https://leetcode.com/problems/valid-parentheses/) and [Min Stack (LC 155)](https://leetcode.com/problems/min-stack/). Pattern: Stacks. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Runtime vs static types:** Reproduce a runtime failure from an unchecked JSON input; repair with schema validation. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Single Responsibility / Adapter basics:** Extract parsing and mapping from domain logic; write one adapter for incoming feedback DTOs. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.58h required (9 assignments); 0.09h optional (2 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Total TypeScript Pro Essentials + selected Effective TypeScript  
**Concepts to learn:** Mapped/conditional types at working level, type guards, runtime validation boundaries, module interfaces

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `130 Extending Interfaces to Create Hierarchies in TypeScript.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/130 Extending Interfaces to Create Hierarchies in TypeScript.mp4`
- [ ] **Video lesson:** `361 Refactoring for Generic Types and Functions.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/361 Refactoring for Generic Types and Functions.mp4`
- [ ] **Video lesson:** `364 Using Type Predicates to Create Reusable Type Guards.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/364 Using Type Predicates to Create Reusable Type Guards.mp4`
- [ ] **Video lesson:** `366 Understanding Assertion Functions in TypeScript.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/366 Understanding Assertion Functions in TypeScript.mp4`
- [ ] **Video lesson:** `368 Adapt a Function to Handle Different Types of Arguments.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/368 Adapt a Function to Handle Different Types of Arguments.mp4`
- [ ] **Video lesson:** `369 Implement Function Overloads.mp4`  
  - Library path: `./FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/369 Implement Function Overloads.mp4`
- [ ] **Video lesson:** `13. Union Type Control Flow.mp4`  
  - Library path: `./FE/TypeScript/Frontend Masters - TypeScript 5+ Fundamentals/13. Union Type Control Flow.mp4`
- [ ] **Video lesson:** `26. Explicit Function Return Types.mp4`  
  - Library path: `./FE/TypeScript/Frontend Masters - TypeScript 5+ Fundamentals/26. Explicit Function Return Types.mp4`
- [ ] **Video lesson:** `05 STACKS.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/02 ARRAYS/05 STACKS.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Improving Type Safety with Discriminated Unions in TypeScript`
  - Path: `FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/114 Improving Type Safety with Discriminated Unions in TypeScript.mp4`
- [ ] `Typing Fetch API Responses in Async Functions`
  - Path: `FE/TypeScript/Total Type Script - TypeScript Pro Essentials 2024-7/060 Typing Fetch API Responses in Async Functions.mp4`

**Complementary reference (when relevant):**
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Mapped/conditional types at working level, type guards, runtime validation boundaries, module interfaces.
- [ ] **Independent coding:** Build a small typed feedback-domain library with validation and test fixtures.
- [ ] **Independent coding:** Refactor earlier utilities into independently testable modules.
- [ ] **DSA (required this week):** Stacks; solve 2 EASY problems and revisit sliding-window errors.
- [ ] **Design / patterns (required this week):** Single responsibility and domain vs transport types; state modeling.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Pass strict compilation and explain where runtime validation remains necessary.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-06"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 40. Object-Oriented JavaScript — FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/40. Object-Oriented JavaScript.mp4
- [ ] Watch: 43. Prototype Chain — FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/43. Prototype Chain.mp4
- [ ] Watch: 49. The class Keyword — FE/JavaScript/Frontend Masters - JavaScript The Hard Parts, v3 2025-9/49. The class Keyword.mp4
- [ ] Watch: 28. Access Modifiers — FE/TypeScript/Frontend Masters - TypeScript 5+ Fundamentals/28. Access Modifiers.mp4
- [ ] Optional: 24. Inference with Conditional Types — FE/TypeScript/Frontend Masters - Intermediate TypeScript/24. Inference with Conditional Types.mp4
- [ ] Watch: 4- Coupling — CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/02 - The Essentials (33m)/4- Coupling.mp4
- [ ] Watch: 5- Interfaces — CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/02 - The Essentials (33m)/5- Interfaces.mp4


### Roadmap Week 18 — Core Week 06: HTML and CSS browser fundamentals


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Binary Search (LC 704)](https://leetcode.com/problems/binary-search/) and [Search Insert Position (LC 35)](https://leetcode.com/problems/search-insert-position/). Pattern: Binary search. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — CSS box model:** Use DevTools to diagnose a box-sizing/overflow issue and document the computed-style fix. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Semantic composition:** Replace a div-based pseudo-control with proper HTML semantics; verify keyboard behavior. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.38h required (7 assignments); 0.26h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** CSS for JavaScript Developers + MDN  
**Concepts to learn:** Semantic HTML, forms, accessibility labels, cascade, specificity, inheritance, box model, block/inline layout

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `02 inheritance.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 1 Rendering Logic I/02 inheritance.mp4`
- [ ] **Video lesson:** `06 box-model-devtools.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 1 Rendering Logic I/06 box-model-devtools.mp4`
- [ ] **Video lesson:** `07 box-sizing.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 1 Rendering Logic I/07 box-sizing.mp4`
- [ ] **Video lesson:** `34 width-algorithm.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 1 Rendering Logic I/34 width-algorithm.mp4`
- [ ] **Video lesson:** `42 margin-collapse.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 1 Rendering Logic I/42 margin-collapse.mp4`
- [ ] **Video lesson:** `28 stacking-contexts-intro-fixed.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 2 Rendering Logic II/28 stacking-contexts-intro-fixed.mp4`
- [ ] **Video lesson:** `43 hidden-content-accessibility.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 2 Rendering Logic II/43 hidden-content-accessibility.mp4`
- [ ] **DSA explanation:** `15 SEARCH ARRAY.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/06 BINARY SEARCH/15 SEARCH ARRAY.mp4`

**Complementary reference (when relevant):**
- [MDN Learn Web Development](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Semantic HTML, forms, accessibility labels, cascade, specificity, inheritance, box model, block/inline layout.
- [ ] **Independent coding:** Build a semantic feedback submission form with accessible validation.
- [ ] **Independent coding:** Reproduce a simple UI reference using plain CSS and no component library.
- [ ] **DSA (required this week):** Binary search basics; solve 2 EASY problems with complexity analysis.
- [ ] **Design / patterns (required this week):** Component boundaries in HTML; contrast semantic markup with div-only layouts.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Form works by keyboard; layout does not overflow; can explain the box model.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-07"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 35 01-10-max-width-wrapper-refilm.mp4 — FE/CSS/CSS for JavaScript Developers 2021-1/Module 1 Rendering Logic I/35 01-10-max-width-wrapper-refilm.mp4
- [ ] Watch: 1. Introduction — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You’ll Need 2022-9/1. Introduction/1. Introduction.mp4


### Roadmap Week 19 — Core Week 07: CSS layouts and responsive design


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Merge Sorted Array (LC 88)](https://leetcode.com/problems/merge-sorted-array/) and [Sort Colors (LC 75)](https://leetcode.com/problems/sort-colors/). Pattern: Sorting and in-place updates. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Flex/grid responsive layout:** Reproduce layout overflow at a narrow viewport and use the layout panel to isolate it. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Design tokens and composition:** Extract shared spacing/color tokens without building a premature design system. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.69h required (7 assignments); 0.32h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** CSS for JavaScript Developers + Tailwind official docs  
**Concepts to learn:** Flexbox, Grid, positioning, stacking contexts, responsive sizing, media/container query basics, mobile-first design

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `2 04-01-hello-flex.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 4 Flexbox/2 04-01-hello-flex.mp4`
- [ ] **Video lesson:** `12 04-04-grow-shrink-basis.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 4 Flexbox/12 04-04-grow-shrink-basis.mp4`
- [ ] **Video lesson:** `23 04-08-wrap-intro.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 4 Flexbox/23 04-08-wrap-intro.mp4`
- [ ] **Video lesson:** `27 04-09-gap.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 4 Flexbox/27 04-09-gap.mp4`
- [ ] **Video lesson:** `32 05-14-fluid-vs-responsive.mp4.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 5 Responsive and Behavioural CSS/32 05-14-fluid-vs-responsive.mp4.mp4`
- [ ] **Video lesson:** `34 07-06-when-to-use-each.mp4.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 7 CSS Grid/34 07-06-when-to-use-each.mp4.mp4`
- [ ] **Video lesson:** `38 07-06-grid-areas.mp4.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 7 CSS Grid/38 07-06-grid-areas.mp4.mp4`
- [ ] **DSA explanation:** `11 INSERTION SORT.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/05 SORTING/11 INSERTION SORT.mp4`

**Complementary reference (when relevant):**
- [MDN Learn Web Development](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [Tailwind documentation](https://tailwindcss.com/docs/installation/using-vite)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Flexbox, Grid, positioning, stacking contexts, responsive sizing, media/container query basics, mobile-first design.
- [ ] **Independent coding:** Build a responsive dashboard with CSS Grid and Flexbox.
- [ ] **Independent coding:** Redo one part with Tailwind; compare utilities with the raw CSS version.
- [ ] **DSA (required this week):** Sorting fundamentals; solve 2 EASY problems and review binary search.
- [ ] **Design / patterns (required this week):** Consistency through tokens/spacing conventions; avoid premature custom design systems.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Responsive dashboard works at mobile/tablet/desktop sizes; explain layout choices.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-08"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 04 04-02-cardinality — FE/CSS/CSS for JavaScript Developers 2021-1/Module 4 Flexbox/04 04-02-cardinality.mp4
- [ ] Watch: 41 07-07-tracks-and-lines.mp4 — FE/CSS/CSS for JavaScript Developers 2021-1/Module 7 CSS Grid/41 07-07-tracks-and-lines.mp4


### Roadmap Week 20 — Core Week 08: React fundamentals and components


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Fibonacci Number (LC 509)](https://leetcode.com/problems/fibonacci-number/) and [Climbing Stairs (LC 70)](https://leetcode.com/problems/climbing-stairs/). Pattern: Recursion and memoization. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — React rendering / stale closure:** Reproduce a stale callback or wrong key, inspect render behavior, and test the correction. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Composition over inheritance:** Build compound React components and demonstrate a typed props contract. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.70h required (8 assignments); 0.31h optional (3 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Epic React v2 Fundamentals + Complete Intro to React v9 only if stuck  
**Concepts to learn:** JSX/TSX, components, props, events, local state, list keys, rendering, composition; Tailwind setup

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `015 Intro to Using JSX _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/015 Intro to Using JSX _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `027 Intro to Custom Components _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/027 Intro to Custom Components _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `039 Props _ Epic React by Kent C. Dodds (3).mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/039 Props _ Epic React by Kent C. Dodds (3).mp4`
- [ ] **Video lesson:** `042 Derive Types _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/042 Derive Types _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `051 Intro to Styling _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/051 Intro to Styling _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `07. Vite.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/07. Vite.mp4`
- [ ] **Video lesson:** `08. JSX.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/08. JSX.mp4`
- [ ] **Video lesson:** `16. Keys.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/16. Keys.mp4`
- [ ] **DSA explanation:** `09 FACTORIAL.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/04 RECURSION/09 FACTORIAL.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Intro to Rendering Arrays _ Epic React by Kent C. Dodds`
  - Path: `FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/091 Intro to Rendering Arrays _ Epic React by Kent C. Dodds.mp4`
- [ ] `Key prop _ Epic React by Kent C. Dodds`
  - Path: `FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/092 Key prop _ Epic React by Kent C. Dodds.mp4`

**Complementary reference (when relevant):**
- [React Learn](https://react.dev/learn)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: JSX/TSX, components, props, events, local state, list keys, rendering, composition; Tailwind setup.
- [ ] **Independent coding:** Scaffold FeedbackHub in Vite + React + strict TypeScript.
- [ ] **Independent coding:** Build feedback list, empty state and filter panel with mock data.
- [ ] **DSA (required this week):** Recursion fundamentals; solve 2 EASY recursion problems.
- [ ] **Design / patterns (required this week):** Component composition over inheritance; props/contracts and unidirectional flow.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Implement typed components, interactive filters and correct React list keys independently.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-09"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Optional: 2 03-01-intro — FE/CSS/CSS for JavaScript Developers 2021-1/Module 3 Modern Component Architecture/2 03-01-intro.mp4


### Roadmap Week 21 — Core Week 09: React state, forms and UI accessibility


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Reverse Linked List (LC 206)](https://leetcode.com/problems/reverse-linked-list/) and [Merge Two Sorted Lists (LC 21)](https://leetcode.com/problems/merge-two-sorted-lists/). Pattern: Linked-list pointers. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Controlled form regression:** Reproduce a form that fails validation/focus restoration, fix and write a regression test. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — State pattern / finite-state modeling:** Implement idle/submitting/success/error UI states with explicit transitions and an invalid-transition test. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.66h required (7 assignments); 0.31h optional (4 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Epic React v2 Fundamentals/Hooks + targeted CSS modules  
**Concepts to learn:** Controlled inputs, state updates, lifting state, reusable hooks, focus management, aria semantics, validation

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `003 useState _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/2 React Hooks/003 useState _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `009 Initialize State _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/2 React Hooks/009 Initialize State _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `021 Lift State _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/2 React Hooks/021 Lift State _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `036 Intro to Unique IDs _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/2 React Hooks/036 Intro to Unique IDs _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `08 05-05-accessible-modals.mp4.mp4`  
  - Library path: `./FE/CSS/CSS for JavaScript Developers 2021-1/Module 5 Responsive and Behavioural CSS/08 05-05-accessible-modals.mp4.mp4`
- [ ] **Video lesson:** `13. useState Hook.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/13. useState Hook.mp4`
- [ ] **Video lesson:** `18. Custom Hooks.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/18. Custom Hooks.mp4`
- [ ] **DSA explanation:** `06 SINGLY LINKED LISTS.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/03 LINKED LISTS/06 SINGLY LINKED LISTS.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Intro to Forms _ Epic React by Kent C. Dodds`
  - Path: `FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/059 Intro to Forms _ Epic React by Kent C. Dodds.mp4`
- [ ] `Intro to Inputs _ Epic React by Kent C. Dodds`
  - Path: `FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/071 Intro to Inputs _ Epic React by Kent C. Dodds.mp4`
- [ ] `Form Action _ Epic React by Kent C. Dodds`
  - Path: `FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/062 Form Action _ Epic React by Kent C. Dodds.mp4`

**Complementary reference (when relevant):**
- [MDN Learn Web Development](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [Tailwind documentation](https://tailwindcss.com/docs/installation/using-vite)
- [React Learn](https://react.dev/learn)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Controlled inputs, state updates, lifting state, reusable hooks, focus management, aria semantics, validation.
- [ ] **Independent coding:** Add create/edit feedback flow with typed form validation.
- [ ] **Independent coding:** Build one small accessible dialog learning exercise, then use shadcn/ui or Radix primitives in app.
- [ ] **DSA (required this week):** Linked lists; solve 2 EASY problems, including pointer updates.
- [ ] **Design / patterns (required this week):** State machine thinking: loading/ready/error and action boundaries.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Form errors, keyboard navigation, focus restoration and tests behave correctly.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-10"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 12. Traditional Reducer _ solution — FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/3 Advanced React APIs/12. Traditional Reducer _ solution.mp4
- [ ] Optional: 31 02-10-portals-revised.mp4 — FE/CSS/CSS for JavaScript Developers 2021-1/Module 2 Rendering Logic II/31 02-10-portals-revised.mp4


### Roadmap Week 22 — Core Week 10: React effects, data fetching and shared state


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Maximum Depth of Binary Tree (LC 104)](https://leetcode.com/problems/maximum-depth-of-binary-tree/) and [Binary Tree Level Order Traversal (LC 102)](https://leetcode.com/problems/binary-tree-level-order-traversal/). Pattern: Trees DFS/BFS. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Effect dependency or race:** Reproduce a duplicate fetch or stale response, inspect React effects and cancel safely. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Observer vs effects / Adapter:** Wrap an external API response in a typed adapter and explain when subscriptions should trigger an effect. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.68h required (5 assignments); 0.46h optional (4 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Epic React v2 Hooks + selected Complete Intro React v9 TanStack lessons  
**Concepts to learn:** Effect dependencies, lifecycle mental model, async race conditions, custom hooks, server vs client state

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `015 useEffect _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/2 React Hooks/015 useEffect _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `033 Primitive Dependencies _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/2 React Hooks/033 Primitive Dependencies _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `14. useEffect Hook.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/14. useEffect Hook.mp4`
- [ ] **Video lesson:** `18. Custom Hooks.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/18. Custom Hooks.mp4`
- [ ] **Video lesson:** `17. Strict Mode & Dev Tools.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/17. Strict Mode & Dev Tools.mp4`
- [ ] **DSA explanation:** `20 Depth-First Search.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/07 TREES/20 Depth-First Search.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Effect Cleanup _ Epic React by Kent C. Dodds`
  - Path: `FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/2 React Hooks/017 Effect Cleanup _ Epic React by Kent C. Dodds.mp4`
- [ ] `Intro to Error Boundaries _ Epic React by Kent C. Dodds`
  - Path: `FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/083 Intro to Error Boundaries _ Epic React by Kent C. Dodds.mp4`
- [ ] `Intro to Shared Context`
  - Path: `FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/3 Advanced React APIs/26. Intro to Shared Context.mp4`

**Complementary reference (when relevant):**
- [React Learn](https://react.dev/learn)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Effect dependencies, lifecycle mental model, async race conditions, custom hooks, server vs client state.
- [ ] **Independent coding:** Add mocked API fetch with loading/error/retry states and cancellation safety.
- [ ] **Independent coding:** Introduce TanStack Query for server state; keep UI-only state local.
- [ ] **DSA (required this week):** Tree traversals; solve 2 EASY tree BFS/DFS problems.
- [ ] **Design / patterns (required this week):** Adapter for API data mapping; prevent data-fetch concerns leaking into presentation.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Handle error, retry and stale data without unsafe effects or duplicate fetch logic.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-11"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 27. TanStack Query — FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/27. TanStack Query.mp4
- [ ] Watch: 1. Intro to Data fetching — FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/4 React Suspense/1. Intro to Data fetching.mp4
- [ ] Watch: 1. Breadth-First Search — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You’ll Need 2022-9/10. Tree Search/1. Breadth-First Search.mp4
- [ ] Watch: 2. Implement Breadth-First Search — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You’ll Need 2022-9/10. Tree Search/2. Implement Breadth-First Search.mp4


### Roadmap Week 23 — Core Week 11: Testing React and TypeScript


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Search in a Binary Search Tree (LC 700)](https://leetcode.com/problems/search-in-a-binary-search-tree/) and [Validate Binary Search Tree (LC 98)](https://leetcode.com/problems/validate-binary-search-tree/). Pattern: BST validation. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — React testing diagnosis:** Start from a failing React Testing Library test; identify mock or accessibility mismatch. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Dependency inversion for tests:** Inject a lightweight data-fetch dependency and test success, error, and retry without real network. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.25h required (8 assignments); 0.53h optional (2 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Testing Fundamentals + Epic React testing sections  
**Concepts to learn:** Vitest, React Testing Library, user interactions, assertions, mocking network, integration vs unit

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `03.-Anatomy-of-a-Test.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/03.-Anatomy-of-a-Test.mp4`
- [ ] **Video lesson:** `04.-Writing-Your-First-Test.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/04.-Writing-Your-First-Test.mp4`
- [ ] **Video lesson:** `07.-Testing-for-Invalid-Input.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/07.-Testing-for-Invalid-Input.mp4`
- [ ] **Video lesson:** `08.-Testing-for-Edge-Cases-Exercise.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/08.-Testing-for-Edge-Cases-Exercise.mp4`
- [ ] **Video lesson:** `12.-BeforeAfter-Hooks-_-Async-Code.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/12.-BeforeAfter-Hooks-_-Async-Code.mp4`
- [ ] **Video lesson:** `13.-DOM-Testing-Tools.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/13.-DOM-Testing-Tools.mp4`
- [ ] **Video lesson:** `15.-Using-Testing-Library-Utilities.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/15.-Using-Testing-Library-Utilities.mp4`
- [ ] **Video lesson:** `22.-Mocks.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/22.-Mocks.mp4`
- [ ] **DSA explanation:** `18 BINARY SEARCH TREES.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/07 TREES/18 BINARY SEARCH TREES.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Write a Unit Test with Vitest`
  - Path: `FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/37. Write a Unit Test with Vitest.mp4`

**Complementary reference (when relevant):**
- [React Learn](https://react.dev/learn)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Vitest, React Testing Library, user interactions, assertions, mocking network, integration vs unit.
- [ ] **Independent coding:** Test submission validation, list filtering and server failure paths.
- [ ] **Independent coding:** Refactor one difficult-to-test React component and cover its behavior.
- [ ] **DSA (required this week):** BST search/traversal; solve 2 problems (EASY first), review trees.
- [ ] **Design / patterns (required this week):** Dependency seams and test doubles; how design affects testability.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Run tests deterministically and explain why each test adds value.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-12"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 2. Intro to Composition — FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/5 Advanced React Patterns/2. Intro to Composition.mp4
- [ ] Watch: 10. Intro to Compound Components — FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/5 Advanced React Patterns/10. Intro to Compound Components.mp4
- [ ] Watch: 5. Depth-First Find — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You’ll Need 2022-9/10. Tree Search/5. Depth-First Find.mp4
- [ ] Watch: 02. Binary Search Tree Overview — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You'll Want (Part 2) fx 2024-1/02. Binary Search Tree Overview.mp4
- [ ] Watch: 03. Traversals — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You'll Want (Part 2) fx 2024-1/03. Traversals.mp4


### Roadmap Week 24 — Core Week 12: Frontend MVP and first practical interview


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Kth Largest Element in a Stream (LC 703)](https://leetcode.com/problems/kth-largest-element-in-a-stream/) and [Kth Largest Element in an Array (LC 215)](https://leetcode.com/problems/kth-largest-element-in-an-array/). Pattern: Heaps / priority queues. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Frontend integration:** Reproduce an empty state or API error and trace UI state, request, and test failure. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Component boundaries / Facade (light):** Create one simple UI facade for coordinating filters and display; document why it reduces prop-drilling. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.30h required (8 assignments); 0.31h optional (2 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Epic React selective exercises + Complete Intro React v9 targeted ecosystem  
**Concepts to learn:** Routing fundamentals, client-side navigation, performance, accessibility audit, component architecture

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `38. Test-Driven Development on a Component.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/38. Test-Driven Development on a Component.mp4`
- [ ] **Video lesson:** `39. Mocking.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/39. Mocking.mp4`
- [ ] **Video lesson:** `40. Testing Custom Hooks.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/40. Testing Custom Hooks.mp4`
- [ ] **Video lesson:** `46. React 19.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/46. React 19.mp4`
- [ ] **Video lesson:** `47. Form Actions.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/47. Form Actions.mp4`
- [ ] **Video lesson:** `045 Add Game History Feature _ Epic React by Kent C. Dodds.mp4`  
  - Library path: `./FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/2 React Hooks/045 Add Game History Feature _ Epic React by Kent C. Dodds.mp4`
- [ ] **Video lesson:** `19.-Searching-DOM.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/19.-Searching-DOM.mp4`
- [ ] **Video lesson:** `24.-Mocking-Dependencies.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/24.-Mocking-Dependencies.mp4`
- [ ] **DSA explanation:** `25 Push and Pop.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/09 HEAP PRIORITY  QUEUE/25 Push and Pop.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Composition _ Epic React by Kent C. Dodds`
  - Path: `FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/1 React Fundamentals/084 Composition _ Epic React by Kent C. Dodds.mp4`

**Complementary reference (when relevant):**
- [React Learn](https://react.dev/learn)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Routing fundamentals, client-side navigation, performance, accessibility audit, component architecture.
- [ ] **Independent coding:** Finish the FeedbackHub frontend with mocked persistence and accessible flows.
- [ ] **Independent coding:** Complete a 60–90 minute timed frontend feature exercise with no AI.
- [ ] **DSA (required this week):** Heaps/priority queues intro; solve 2 EASY problems, revisit a weak topic.
- [ ] **Design / patterns (required this week):** Review modular boundaries and component composition; sketch frontend module graph.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Demonstrate frontend end-to-end without AI and explain state and testing decisions.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-13"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 1. React Performance Intro — FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/6 React Performance/1. React Performance Intro.mp4
- [ ] Watch: 18. Priority Queues — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You'll Want (Part 2) fx 2024-1/18. Priority Queues.mp4


### Roadmap Week 25 — Core Week 13: Node.js runtime and developer tools


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Top K Frequent Elements (LC 347)](https://leetcode.com/problems/top-k-frequent-elements/) and [Longest Consecutive Sequence (LC 128)](https://leetcode.com/problems/longest-consecutive-sequence/). Pattern: Hash maps mixed. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Node async IO:** Reproduce ENOENT or event-loop unexpected ordering; inspect stack trace and add graceful handling. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Module boundaries / error taxonomy:** Separate CLI IO from parsing; implement typed errors and a single top-level error handler. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.31h required (8 assignments); 0.48h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Introduction to Node.js v3 — Scott Moss  
**Concepts to learn:** Node runtime, CommonJS/ESM, process/env, fs, async I/O, streams basics, error handling

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `3. Non-Blocking IO.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/2. Node Basics/3. Non-Blocking IO.mp4`
- [ ] **Video lesson:** `4. Hello World.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/2. Node Basics/4. Hello World.mp4`
- [ ] **Video lesson:** `5. Browser vs Node.js.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/2. Node Basics/5. Browser vs Node.js.mp4`
- [ ] **Video lesson:** `6. Process & Environment.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/3. Creating a CLI/6. Process & Environment.mp4`
- [ ] **Video lesson:** `9. Modules Overview.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/4. Modules/9. Modules Overview.mp4`
- [ ] **Video lesson:** `10. Importing & Exporting Modules.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/4. Modules/10. Importing & Exporting Modules.mp4`
- [ ] **Video lesson:** `15. Async Code.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/5. File IO/15. Async Code.mp4`
- [ ] **Video lesson:** `16. FS Module.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/5. File IO/16. FS Module.mp4`
- [ ] **DSA explanation:** `28 Hash Implementation.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/10 HASHING/28 Hash Implementation.mp4`

**Complementary reference (when relevant):**
- [Node.js docs](https://nodejs.org/en/learn)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Node runtime, CommonJS/ESM, process/env, fs, async I/O, streams basics, error handling.
- [ ] **Independent coding:** Create a Node data-import CLI reading and validating JSON/CSV.
- [ ] **Independent coding:** Write a small HTTP server and inspect requests/responses in Postman or curl.
- [ ] **DSA (required this week):** Hash maps/sets mixed review; solve 2 problems, at least one timed.
- [ ] **Design / patterns (required this week):** Module boundaries, error taxonomy and dependency direction.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Optional resources (not required for this week):**

- [ ] **High Output Management — output and leverage** — Optional 20–30 min reading session. Read introductory chapters on outputs and managerial leverage; relate one idea to FeedbackHub planning. Do not add to required weekly hours. [Resource](https://books.google.com/books/about/High_Output_Management.html?id=lJuZAAAAQBAJ).
  - StudyDock ID: `product-engineer-33-week-w13-opt-book-grove-ch1`

**Exit test:** Explain Node event loop, module imports and asynchronous file operations.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-14"></a>

### Roadmap Week 26 — Core Week 14: REST API basics with Express


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Container With Most Water (LC 11)](https://leetcode.com/problems/container-with-most-water/) and [Longest Substring Without Repeating Characters (LC 3)](https://leetcode.com/problems/longest-substring-without-repeating-characters/). Pattern: Two pointers and sliding window mixed. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Express middleware order:** Reproduce a middleware route-order failure and verify the request/response path. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Controller → Service → Repository:** Refactor one Express route to a thin controller, service logic, and repository seam; test service independently. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.51h required (8 assignments); 0.27h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Introduction to Node.js v3 completion + API Design in Node.js v5  
**Concepts to learn:** HTTP verbs/status codes, routes, middleware, REST resource modeling, query/body/path inputs

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `25. Creating a Basic Server.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/7. Servers/25. Creating a Basic Server.mp4`
- [ ] **Video lesson:** `27. Sending Notes to the Client.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - Introduction to Node.js, v3 2023-8/7. Servers/27. Sending Notes to the Client.mp4`
- [ ] **Video lesson:** `3. Node js Servers Overview.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/3. Node js Servers Overview.mp4`
- [ ] **Video lesson:** `4. Create an Express Application.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/4. Create an Express Application.mp4`
- [ ] **Video lesson:** `10. HTTP Verbs RESTful Route Patterns.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/10. HTTP Verbs RESTful Route Patterns.mp4`
- [ ] **Video lesson:** `11. Requests and Responses.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/11. Requests and Responses.mp4`
- [ ] **Video lesson:** `12. Subrouters.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/12. Subrouters.mp4`
- [ ] **Video lesson:** `14. Mounting Routes with use Middleware.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/14. Mounting Routes with use Middleware.mp4`
- [ ] **DSA explanation:** `2. Sliding Window Variable.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/1. Arrays/2. Sliding Window Variable.mp4`

**Complementary reference (when relevant):**
- [Node.js docs](https://nodejs.org/en/learn)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: HTTP verbs/status codes, routes, middleware, REST resource modeling, query/body/path inputs.
- [ ] **Independent coding:** Implement feedback CRUD endpoints using Express + TypeScript.
- [ ] **Independent coding:** Add pagination and filtering and document example API requests.
- [ ] **DSA (required this week):** Two pointers/sliding window mixed review; solve 2 timed problems.
- [ ] **Design / patterns (required this week):** Controller/service/repository responsibilities and thin route handlers.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** API can be exercised from curl and has predictable validation and error responses.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-15"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 8- Inheritance — CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/02 - The Essentials (33m)/8- Inheritance.mp4


### Roadmap Week 27 — Core Week 15: Validation, reliability and API testing


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Merge Intervals (LC 56)](https://leetcode.com/problems/merge-intervals/) and [Insert Interval (LC 57)](https://leetcode.com/problems/insert-interval/). Pattern: Intervals and sorting. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — API validation failure:** Reproduce invalid input silently accepted and a thrown exception; add 400 response + test. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Strategy pattern:** Implement two validation/prioritization strategies behind one interface; test rule swapping. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.44h required (9 assignments); 0.21h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** API Design in Node.js v5  
**Concepts to learn:** Zod validation, centralized errors, input normalization, security basics, integration testing

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `16. Express Middleware.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/16. Express Middleware.mp4`
- [ ] **Video lesson:** `18. Understanding the next Argument.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/18. Understanding the next Argument.mp4`
- [ ] **Video lesson:** `19. Global Middleware.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/19. Global Middleware.mp4`
- [ ] **Video lesson:** `20. Validation Middleware.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/20. Validation Middleware.mp4`
- [ ] **Video lesson:** `22. Async Middleware Pitfalls.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/22. Async Middleware Pitfalls.mp4`
- [ ] **Video lesson:** `50. Error Handling in Express.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/50. Error Handling in Express.mp4`
- [ ] **Video lesson:** `51. Error Handler Middleware.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/51. Error Handler Middleware.mp4`
- [ ] **Video lesson:** `52. Testing with Vitest.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/52. Testing with Vitest.mp4`
- [ ] **Video lesson:** `56. Integration Testing Overview.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/56. Integration Testing Overview.mp4`
- [ ] **DSA explanation:** `4. Prefix Sums.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/1. Arrays/4. Prefix Sums.mp4`

**Complementary reference (when relevant):**
- [Node.js docs](https://nodejs.org/en/learn)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Zod validation, centralized errors, input normalization, security basics, integration testing.
- [ ] **Independent coding:** Add validation/error handling and integration tests for feedback create/update.
- [ ] **Independent coding:** Implement request limits or a basic rate-limit middleware and test boundary cases.
- [ ] **DSA (required this week):** Intervals and sorting; solve 2 EASY/MEDIUM transition problems.
- [ ] **Design / patterns (required this week):** Strategy pattern exercise for interchangeable validation/prioritization rules.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Endpoints reject invalid input safely; tests cover success and failure cases.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-16"></a>

### Roadmap Week 28 — Core Week 16: Authentication and authorization


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Number of Islands (LC 200)](https://leetcode.com/problems/number-of-islands/) and [Rotting Oranges (LC 994)](https://leetcode.com/problems/rotting-oranges/). Pattern: Grid BFS/DFS. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Authorization regression:** Reproduce IDOR/ownership bypass in a local test fixture; make a denial regression test. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Guard / authorization policy:** Enforce authorization before service calls; test a forbidden update and a permitted owner update. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.33h required (10 assignments); 0.23h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** API Design in Node.js v5 + Web Security v2 selected auth lessons  
**Concepts to learn:** Sessions vs tokens, password hashing, authN vs authZ, access control, least privilege, CSRF/CORS

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `35. User Registration Workflow.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/35. User Registration Workflow.mp4`
- [ ] **Video lesson:** `36. Registration Controller.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/36. Registration Controller.mp4`
- [ ] **Video lesson:** `37. Create a JWT.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/37. Create a JWT.mp4`
- [ ] **Video lesson:** `39. User Sign-In Workflow.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/39. User Sign-In Workflow.mp4`
- [ ] **Video lesson:** `41. JWT Verification Utility.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/41. JWT Verification Utility.mp4`
- [ ] **Video lesson:** `42. Authentication Middleware.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/42. Authentication Middleware.mp4`
- [ ] **Video lesson:** `43. Protected Routes.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/43. Protected Routes.mp4`
- [ ] **Video lesson:** `44. Security Best Practices.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/44. Security Best Practices.mp4`
- [ ] **Video lesson:** `57. Auth Registration Test.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/57. Auth Registration Test.mp4`
- [ ] **Video lesson:** `58. Auth Login Test.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/58. Auth Login Test.mp4`
- [ ] **DSA explanation:** `31 Matrix BFS.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/11 GRAPHS/31 Matrix BFS.mp4`

**Complementary reference (when relevant):**
- [Node.js docs](https://nodejs.org/en/learn)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Sessions vs tokens, password hashing, authN vs authZ, access control, least privilege, CSRF/CORS.
- [ ] **Independent coding:** Implement sign-in, protected endpoints, and per-user/organization ownership checks.
- [ ] **Independent coding:** Write tests proving unauthorized users cannot read or update others’ feedback.
- [ ] **DSA (required this week):** BFS grid problems; solve 2 problems and narrate your approach.
- [ ] **Design / patterns (required this week):** Middleware/guard pattern; separate access control from business operations.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** A second account cannot access first account data; explain security model.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-17"></a>

### Roadmap Week 29 — Core Week 17: PostgreSQL fundamentals


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Clone Graph (LC 133)](https://leetcode.com/problems/clone-graph/) and [Course Schedule (LC 207)](https://leetcode.com/problems/course-schedule/). Pattern: Graph traversal and topological sorting. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — SQL constraint failure:** Reproduce a foreign-key violation or duplicate row and trace SQLSTATE and transaction. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Repository pattern:** Write a repository interface and DB implementation with two integration tests and typed return values. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.45h required (8 assignments); 0.33h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Complete Intro to SQL & PostgreSQL — Brian Holt  
**Concepts to learn:** Tables, keys, constraints, normalization, INSERT/UPDATE/DELETE, SELECT, joins, GROUP BY

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `1. SQL Overview & Creating a Database.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/2. Databases and Tables/1. SQL Overview & Creating a Database.mp4`
- [ ] **Video lesson:** `2. Creating & Populating a Table.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/2. Databases and Tables/2. Creating & Populating a Table.mp4`
- [ ] **Video lesson:** `3. Altering a Table & Postgres Data Types.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/2. Databases and Tables/3. Altering a Table & Postgres Data Types.mp4`
- [ ] **Video lesson:** `3. Selecting, Paginating, & Using Where Clauses.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/3. SQL Commands/3. Selecting, Paginating, & Using Where Clauses.mp4`
- [ ] **Video lesson:** `1. Understanding Relationships & Joins.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/4. Joins and Constraints/1. Understanding Relationships & Joins.mp4`
- [ ] **Video lesson:** `4. Foreign Keys & Managing References.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/4. Joins and Constraints/4. Foreign Keys & Managing References.mp4`
- [ ] **Video lesson:** `5. Many-to-Many Relationship.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/4. Joins and Constraints/5. Many-to-Many Relationship.mp4`
- [ ] **Video lesson:** `1. Understanding Aggregation.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/6. Aggregation/1. Understanding Aggregation.mp4`
- [ ] **DSA explanation:** `32 Adjacency List.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/11 GRAPHS/32 Adjacency List.mp4`

**Complementary reference (when relevant):**
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Tables, keys, constraints, normalization, INSERT/UPDATE/DELETE, SELECT, joins, GROUP BY.
- [ ] **Independent coding:** Model feedback, organizations, memberships, status history and create raw SQL schema.
- [ ] **Independent coding:** Write JOIN/GROUP BY queries for reports; add seed data.
- [ ] **DSA (required this week):** Graphs adjacency lists and traversal; solve 2 problems.
- [ ] **Design / patterns (required this week):** Repository/data-access interface; translate domain requirements into relational constraints.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Write required CRUD and aggregate queries by hand, without ORM assistance.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-18"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 13. Graphs Overview — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You'll Want (Part 2) fx 2024-1/13. Graphs Overview.mp4
- [ ] Watch: 14. Adjacency Lists & Matrices — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You'll Want (Part 2) fx 2024-1/14. Adjacency Lists & Matrices.mp4


### Roadmap Week 30 — Core Week 18: PostgreSQL concurrency and indexing


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Subsets (LC 78)](https://leetcode.com/problems/subsets/) and [Permutations (LC 46)](https://leetcode.com/problems/permutations/). Pattern: Backtracking. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Concurrent update anomaly:** Reproduce a lost update under concurrent transactions and prove the chosen fix. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Unit of Work / transaction boundaries:** Simulate concurrent updates; use a transaction or constraint to prevent a lost update. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.03h required (7 assignments); 0.37h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Complete Intro to SQL & PostgreSQL + selected DDIA indexing/transactions chapters  
**Concepts to learn:** Indexes, EXPLAIN, ACID, isolation, lost updates, transactions, unique constraints, migrations

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `1. Transactions.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/11. Transactions, Window Functions, and Self Join/1. Transactions.mp4`
- [ ] **Video lesson:** `1. Analyzing Queries with EXPLAIN.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/9. Query Performance/1. Analyzing Queries with EXPLAIN.mp4`
- [ ] **Video lesson:** `2. Identifying what to Index.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/9. Query Performance/2. Identifying what to Index.mp4`
- [ ] **Video lesson:** `3. Creating an Index.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/9. Query Performance/3. Creating an Index.mp4`
- [ ] **Video lesson:** `5. Creating a Partial Index.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/9. Query Performance/5. Creating a Partial Index.mp4`
- [ ] **Video lesson:** `6. Using the CHECK Constraint.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/4. Joins and Constraints/6. Using the CHECK Constraint.mp4`
- [ ] **Video lesson:** `2. Window Functions.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/11. Transactions, Window Functions, and Self Join/2. Window Functions.mp4`
- [ ] **DSA explanation:** `1. Subsets.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/5. Backtracking/1. Subsets.mp4`

**Complementary reference (when relevant):**
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Indexes, EXPLAIN, ACID, isolation, lost updates, transactions, unique constraints, migrations.
- [ ] **Independent coding:** Implement transaction-safe status changes + audit events.
- [ ] **Independent coding:** Reproduce a concurrent write conflict and compare corrected transaction behavior.
- [ ] **DSA (required this week):** Backtracking basics; solve 2 problems and rework prior graph challenge.
- [ ] **Design / patterns (required this week):** Unit of Work / transactional boundary; distinguish application invariant from DB constraint.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Demonstrate reliable concurrent update and explain chosen isolation behavior.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-19"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 1- The Problem — CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/05 - Iterator Pattern (21m)/1- The Problem.mp4


### Roadmap Week 31 — Core Week 19: Drizzle and complete full-stack integration


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [House Robber (LC 198)](https://leetcode.com/problems/house-robber/) and [Coin Change (LC 322)](https://leetcode.com/problems/coin-change/). Pattern: Dynamic programming 1D. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — ORM mismatch:** Reproduce an incorrect Drizzle join or migration mismatch, inspect generated SQL. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Adapter and persistence boundary:** Swap a mock feedback repository for Drizzle persistence without changing core service tests. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.90h required (9 assignments); 0.33h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** API Design v5 / SQL review + Drizzle official documentation  
**Concepts to learn:** ORM schema/migrations, parameterized queries, pagination indexes, frontend/API integration, data ownership

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `23. Database Schemas.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/23. Database Schemas.mp4`
- [ ] **Video lesson:** `25. Database Migrations.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/25. Database Migrations.mp4`
- [ ] **Video lesson:** `26. Create Tables with Drizzle ORM.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/26. Create Tables with Drizzle ORM.mp4`
- [ ] **Video lesson:** `27. Establish Table Relationships.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/27. Establish Table Relationships.mp4`
- [ ] **Video lesson:** `32. Seed the Database.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/32. Seed the Database.mp4`
- [ ] **Video lesson:** `46. Create Habit Controller.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/46. Create Habit Controller.mp4`
- [ ] **Video lesson:** `49. Testing the CRUD Routes.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/49. Testing the CRUD Routes.mp4`
- [ ] **Video lesson:** `56. Integration Testing Overview.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/56. Integration Testing Overview.mp4`
- [ ] **Video lesson:** `5. node-postgres & SQL Injection.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/3. SQL Commands/5. node-postgres & SQL Injection.mp4`
- [ ] **DSA explanation:** `33 1-Dimension DP.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/12 DYNAMIC PROGRAMMING/33 1-Dimension DP.mp4`

**Complementary reference (when relevant):**
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: ORM schema/migrations, parameterized queries, pagination indexes, frontend/API integration, data ownership.
- [ ] **Independent coding:** Connect Vite React to Express + PostgreSQL/Drizzle and remove mock service.
- [ ] **Independent coding:** Test major user flows end to end against disposable database.
- [ ] **DSA (required this week):** Dynamic programming introduction; solve 2 easy recurrence problems.
- [ ] **Design / patterns (required this week):** Adapter layer and repository trade-offs; choose boundaries you can justify.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** FeedbackHub MVP works with persisted data and no cross-account leaks.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-20"></a>

### Roadmap Week 32 — Core Week 20: NestJS fundamentals: controllers, modules and DI


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Product of Array Except Self (LC 238)](https://leetcode.com/problems/product-of-array-except-self/) and [Search a 2D Matrix (LC 74)](https://leetcode.com/problems/search-a-2d-matrix/). Pattern: Hashing and binary search. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Nest provider resolution:** Reproduce an injection-token/provider resolution error and inspect module wiring. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Dependency Injection / Factory:** Compose a NestJS service using provider injection; swap a fake provider in tests. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 2.04h required (8 assignments); 0.54h optional (6 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Tom Ray — Master NestJS by Building Real-World Projects, Project 1  
**Concepts to learn:** Nest CLI, modules, controllers, providers, dependency injection, DTO validation, pipes

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `2.-Project-pre-requisites-_-set-up.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/2.-Project-pre-requisites-_-set-up.mp4`
- [ ] **Video lesson:** `3.-The-NestJS-lifecycle.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/3.-The-NestJS-lifecycle.mp4`
- [ ] **Video lesson:** `4.-Middleware.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/4.-Middleware.mp4`
- [ ] **Video lesson:** `5.-Guards.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/5.-Guards.mp4`
- [ ] **Video lesson:** `7.-Pipes.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/7.-Pipes.mp4`
- [ ] **Video lesson:** `10.-Exception-filters.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/10.-Exception-filters.mp4`
- [ ] **Video lesson:** `11.-Dependency-Injection.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/11.-Dependency-Injection.mp4`
- [ ] **Video lesson:** `12.-E2e-testing.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/12.-E2e-testing.mp4`
- [ ] **DSA explanation:** `3. Two Pointers.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/1. Arrays/3. Two Pointers.mp4`

**Newly clarified optional video titles (supplement, not extra mandatory work):**

- [ ] `001 Introduction to NestJS.mp4`  
  - Library path: `./BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/001 Introduction to NestJS.mp4`
- [ ] `007 Creating a Basic Controller.mp4`  
  - Library path: `./BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/007 Creating a Basic Controller.mp4`
- [ ] `016 Introduction to Data Transfer Objects.mp4`  
  - Library path: `./BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/016 Introduction to Data Transfer Objects.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Understand Dependency Injection`
  - Path: `BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/033 Understand Dependency Injection.mp4`
- [ ] `Control NestJS Module Encapsulation`
  - Path: `BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/034 Control NestJS Module Encapsulation.mp4`

**Complementary reference (when relevant):**
- [NestJS official docs](https://docs.nestjs.com/)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Nest CLI, modules, controllers, providers, dependency injection, DTO validation, pipes.
- [ ] **Independent coding:** Create a separate NestJS learning service for notifications or feedback summaries.
- [ ] **Independent coding:** Build CRUD endpoints and test request/response validation independently.
- [ ] **DSA (required this week):** Hash maps, binary search and arrays mixed; solve 2 timed problems.
- [ ] **Design / patterns (required this week):** Dependency Injection + Factory/Provider patterns; contrast Nest services with Express handlers.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Optional resources (not required for this week):**

- [ ] **High Output Management — meetings and decisions** — Optional 20–30 min session. Contrast high-leverage meetings and structured decisions with design/architecture reviews. [Resource](https://books.google.com/books/about/High_Output_Management.html?id=lJuZAAAAQBAJ).
  - StudyDock ID: `product-engineer-33-week-w20-opt-book-grove-meetings`

**Exit test:** Explain Nest request lifecycle and DI; isolated Nest API passes tests.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-21"></a>

### Roadmap Week 33 — Core Week 21: NestJS authentication, guards and persistence


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Binary Tree Right Side View (LC 199)](https://leetcode.com/problems/binary-tree-right-side-view/) and [Course Schedule II (LC 210)](https://leetcode.com/problems/course-schedule-ii/). Pattern: Tree view and graph topological sort. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Nest guard/pipe order:** Reproduce a guard rejection or DTO validation issue; trace lifecycle and test. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Guard / Decorator / Strategy:** Implement one Nest guard and one validation pipe; explain their responsibility and tests. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 2.16h required (8 assignments); 0.88h optional (6 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Tom Ray — Master NestJS, Project 1 + relevant database lessons  
**Concepts to learn:** Guards, interceptors, middleware, exception filters, roles, authN/authZ, Prisma/Drizzle choices

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `16.-Project-set-up.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/16.-Project-set-up.mp4`
- [ ] **Video lesson:** `17.-Adding-a-Core-module-with-ConfigModule-set-up.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/17.-Adding-a-Core-module-with-ConfigModule-set-up.mp4`
- [ ] **Video lesson:** `18.-Using-an-interceptor-to-enforce-a-consistent-HTTP-response-structure.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/18.-Using-an-interceptor-to-enforce-a-consistent-HTTP-response-structure.mp4`
- [ ] **Video lesson:** `19.-Security-considerations-_Helmet-_-validation-pipes_.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/19.-Security-considerations-_Helmet-_-validation-pipes_.mp4`
- [ ] **Video lesson:** `21.-Docker-Compose-set-up-for-Postgres-_-Redis.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/21.-Docker-Compose-set-up-for-Postgres-_-Redis.mp4`
- [ ] **Video lesson:** `22.-Interacting-with-the-database-_using-Prisma_.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/22.-Interacting-with-the-database-_using-Prisma_.mp4`
- [ ] **Video lesson:** `23.-Interacting-with-the-cache-_using-Redis_.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/23.-Interacting-with-the-cache-_using-Redis_.mp4`
- [ ] **Video lesson:** `35.-API-key-authentication.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/35.-API-key-authentication.mp4`
- [ ] **DSA explanation:** `30 Matrix DFS.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/11 GRAPHS/30 Matrix DFS.mp4`

**Newly clarified optional video titles (supplement, not extra mandatory work):**

- [ ] `017 Validate Input Data with Data Transfer Objects.mp4`  
  - Library path: `./BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/017 Validate Input Data with Data Transfer Objects.mp4`
- [ ] `022 Running PostgreSQL.mp4`  
  - Library path: `./BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/022 Running PostgreSQL.mp4`
- [ ] `032 Setting up Migrations.mp4`  
  - Library path: `./BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/032 Setting up Migrations.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Protect Routes with Guards`
  - Path: `BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/054 Protect Routes with Guards.mp4`
- [ ] `Creating Custom Pipes`
  - Path: `BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/058 Creating Custom Pipes.mp4`

**Complementary reference (when relevant):**
- [NestJS official docs](https://docs.nestjs.com/)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Guards, interceptors, middleware, exception filters, roles, authN/authZ, Prisma/Drizzle choices.
- [ ] **Independent coding:** Add protected Nest endpoints and role/ownership rules.
- [ ] **Independent coding:** Connect Nest learning service to a database with migration and repository/service boundaries.
- [ ] **DSA (required this week):** Trees and graph traversal mixed; solve 2 timed problems.
- [ ] **Design / patterns (required this week):** Guard/Decorator/Adapter/Strategy in framework use; explain trade-offs, do not just name decorators.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Unauthorized and edge-case requests are tested; design boundaries explained.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-22"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 1- The Problem — CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/11 - Chain of Responsibility (20m)/1- The Problem.mp4
- [ ] Watch: 2- Solution — CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/11 - Chain of Responsibility (20m)/2- Solution.mp4


### Roadmap Week 34 — Core Week 22: NestJS testing, background work and architecture


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [K Closest Points to Origin (LC 973)](https://leetcode.com/problems/k-closest-points-to-origin/) and [Non-overlapping Intervals (LC 435)](https://leetcode.com/problems/non-overlapping-intervals/). Pattern: Heaps and intervals. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Nest job retry:** Reproduce a failed background job; instrument its retry and double-processing risk. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Observer / pub-sub:** Publish a domain event from a Nest service and test that a subscriber reacts without tight coupling. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 3.95h required (8 assignments); 0.79h optional (5 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Tom Ray — Master NestJS, selected testing and project lessons  
**Concepts to learn:** Testing modules, provider mocks, lifecycle hooks, queues/jobs overview, structured errors, dependency inversion

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `24.-Unit-testing.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/24.-Unit-testing.mp4`
- [ ] **Video lesson:** `25.-Integration-_-e2e-testing.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/25.-Integration-_-e2e-testing.mp4`
- [ ] **Video lesson:** `26.-Setting-up-the-CICD-pipeline.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/26.-Setting-up-the-CICD-pipeline.mp4`
- [ ] **Video lesson:** `30.-Adding-the-CRUD-endpoints.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/30.-Adding-the-CRUD-endpoints.mp4`
- [ ] **Video lesson:** `36.-Unit-testing-_2_.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/36.-Unit-testing-_2_.mp4`
- [ ] **Video lesson:** `37.-Integration-testing.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/37.-Integration-testing.mp4`
- [ ] **Video lesson:** `44.-Setting-up-the-queue-with-Bull.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/44.-Setting-up-the-queue-with-Bull.mp4`
- [ ] **Video lesson:** `46.-Sending-files-to-the-queue-for-processing.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/46.-Sending-files-to-the-queue-for-processing.mp4`
- [ ] **DSA explanation:** `1. Heaps.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/4. Heaps/1. Heaps.mp4`

**Newly clarified optional video titles (supplement, not extra mandatory work):**

- [ ] `070 Creating our First e2e Test.mp4`  
  - Library path: `./BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/070 Creating our First e2e Test.mp4`
- [ ] `071 Implementing e2e Test Logic.mp4`  
  - Library path: `./BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/071 Implementing e2e Test Logic.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Adding Unit Tests`
  - Path: `BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/068 Adding Unit Tests.mp4`
- [ ] `Diving Into e2e Tests`
  - Path: `BE/NestJS/Learn NestJS - NestJS Fundamentals 2025-5/069 Diving Into e2e Tests.mp4`

**Complementary reference (when relevant):**
- [NestJS official docs](https://docs.nestjs.com/)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Testing modules, provider mocks, lifecycle hooks, queues/jobs overview, structured errors, dependency inversion.
- [ ] **Independent coding:** Add unit and integration tests to Nest learning service.
- [ ] **Independent coding:** Implement a queued notification simulation or retry-safe worker and document failure paths.
- [ ] **DSA (required this week):** Heaps/intervals mixed; solve 2 problems and revisit weak pattern.
- [ ] **Design / patterns (required this week):** Observer/pub-sub, Strategy and DI; compare NestJS to Express and when each fits.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Nest service is demonstrably tested; publish architecture trade-off note.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-23"></a>

### Roadmap Week 35 — Core Week 23: Next.js App Router fundamentals


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Max Area of Island (LC 695)](https://leetcode.com/problems/max-area-of-island/) and [Pacific Atlantic Water Flow (LC 417)](https://leetcode.com/problems/pacific-atlantic-water-flow/). Pattern: Graph flood-fill and traversal. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Next Server/Client boundary:** Reproduce an invalid server/client import and identify the boundary causing it. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Data Access Layer / server boundary:** Build one Next.js server-side DAL function and explain difference from using your existing Express API. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.17h required (7 assignments); 0.40h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Next.js Fundamentals v4 + official Next.js Learn  
**Concepts to learn:** Server vs Client Components, routes/layouts, SSR, data access on server, environment boundaries

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `03. Create a Next.js App from Scratch.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/03. Create a Next.js App from Scratch.mp4`
- [ ] **Video lesson:** `04. Project Structure & Config.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/04. Project Structure & Config.mp4`
- [ ] **Video lesson:** `05. Static vs Dynamic Routes and Layouts.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/05. Static vs Dynamic Routes and Layouts.mp4`
- [ ] **Video lesson:** `06. Pages and Routing Exercise.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/06. Pages and Routing Exercise.mp4`
- [ ] **Video lesson:** `08. Static Pages.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/08. Static Pages.mp4`
- [ ] **Video lesson:** `14. Data Access Layer.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/14. Data Access Layer.mp4`
- [ ] **Video lesson:** `17. Dashboard UI & Layout.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/17. Dashboard UI & Layout.mp4`
- [ ] **DSA explanation:** `4. Iterative DFS.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/3. Tries/4. Iterative DFS.mp4`

**Complementary reference (when relevant):**
- [Next.js App Router docs](https://nextjs.org/docs/app)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Server vs Client Components, routes/layouts, SSR, data access on server, environment boundaries.
- [ ] **Independent coding:** Create a separate Next.js feature slice with its own data access layer.
- [ ] **Independent coding:** Implement server-rendered feedback read views and typed form inputs.
- [ ] **DSA (required this week):** Graph BFS/DFS review; solve 2 timed problems.
- [ ] **Design / patterns (required this week):** Server-side DAL vs API boundary; compare unified Next.js with decoupled SPA + Express.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** No unintentional duplicated business logic; can explain data-flow boundaries.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-24"></a>


**Optional Gemini-selected reinforcement (does not gate completion; exact filenames catalog-verified):**

- [ ] Watch: 6. Intro to Server Components — FE/React/Epic React - Learn React 19 with Epic React v2 2024-9/7 React Server Components/6. Intro to Server Components.mp4
- [ ] Optional: 09. B-Trees — CS Fundamentals/Algorithms/Frontend Masters - The Last Algorithms Course You'll Want (Part 2) fx 2024-1/09. B-Trees.mp4


### Roadmap Week 36 — Core Week 24: Next.js mutations, caching and security


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Jump Game (LC 55)](https://leetcode.com/problems/jump-game/) and [Gas Station (LC 134)](https://leetcode.com/problems/gas-station/). Pattern: Greedy. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Next cache stale state:** Reproduce stale data after mutation and inspect revalidation + ownership. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Command vs query separation:** Implement one server mutation with validation; document cache invalidation and data ownership. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.89h required (9 assignments); 0.71h optional (3 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Next.js Fundamentals v4 + official documentation  
**Concepts to learn:** Server Actions, Route Handlers, authorization on server, caching/revalidation, streaming basics

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `09. Server Actions.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/09. Server Actions.mp4`
- [ ] **Video lesson:** `10. Auth Server Actions.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/10. Auth Server Actions.mp4`
- [ ] **Video lesson:** `11. Auth Forms with Server Actions.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/11. Auth Forms with Server Actions.mp4`
- [ ] **Video lesson:** `13. Testing Auth Server Actions.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/13. Testing Auth Server Actions.mp4`
- [ ] **Video lesson:** `15. Authenticating Users.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/15. Authenticating Users.mp4`
- [ ] **Video lesson:** `16. Caching with dynamicIO & Suspense.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/16. Caching with dynamicIO & Suspense.mp4`
- [ ] **Video lesson:** `18. Creating Issues with Server Actions.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/18. Creating Issues with Server Actions.mp4`
- [ ] **Video lesson:** `20. Editing Issues with Server Actions.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/20. Editing Issues with Server Actions.mp4`
- [ ] **Video lesson:** `21. Updating Issues with useTransition.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/21. Updating Issues with useTransition.mp4`
- [ ] **DSA explanation:** `0. Kadanes Algo.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/1. Arrays/0. Kadanes Algo.mp4`

**New full-catalog lessons (optional, NOT required for the weekly checkpoint):**

- [ ] `Caching`
  - Path: `FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/23. Caching.mp4`
- [ ] `Q&A Updating Issues with Server Actions`
  - Path: `FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/22. Q&A Updating Issues with Server Actions.mp4`

**Complementary reference (when relevant):**
- [Next.js App Router docs](https://nextjs.org/docs/app)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Server Actions, Route Handlers, authorization on server, caching/revalidation, streaming basics.
- [ ] **Independent coding:** Build create/update action with server validation and auth checks in Next.js slice.
- [ ] **Independent coding:** Test revalidation behavior and failure states; document architecture alternatives.
- [ ] **DSA (required this week):** Greedy basics; solve 2 problems, reattempt a previous medium.
- [ ] **Design / patterns (required this week):** Command/query separation (pragmatic), data ownership, API vs server action trade-offs.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Understand the lifecycle of a mutation and demonstrate correct auth and refresh behavior.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-25"></a>

### Roadmap Week 37 — Core Week 25: Browser E2E, web security and observability


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Longest Repeating Character Replacement (LC 424)](https://leetcode.com/problems/longest-repeating-character-replacement/) and [3Sum (LC 15)](https://leetcode.com/problems/3sum/). Pattern: Sliding window and two pointers. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Playwright flaky selector:** Reproduce a flaky E2E test; fix accessibility selector/wait conditions. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Adapter / security boundary:** Isolate one third-party API behind an adapter; test timeout/error mapping and avoid leaking credentials. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.29h required (8 assignments); 0.14h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Playwright: Automated Testing & AI Workflows + Web Security v2  
**Concepts to learn:** Browser E2E, fixtures, roles/auth, XSS, CSRF, SQL injection, secret handling, structured logging

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `2. End-to-End Testing with Playwright.mp4`  
  - Library path: `./Testing/FrontendMasters - Playwright Automated Testing & AI Workflows 2026-6/2. End-to-End Testing with Playwright.mp4`
- [ ] **Video lesson:** `4. Understanding Playwright Tests.mp4`  
  - Library path: `./Testing/FrontendMasters - Playwright Automated Testing & AI Workflows 2026-6/4. Understanding Playwright Tests.mp4`
- [ ] **Video lesson:** `5. Creating Your First Test.mp4`  
  - Library path: `./Testing/FrontendMasters - Playwright Automated Testing & AI Workflows 2026-6/5. Creating Your First Test.mp4`
- [ ] **Video lesson:** `7. Playwright Locators Exercise.mp4`  
  - Library path: `./Testing/FrontendMasters - Playwright Automated Testing & AI Workflows 2026-6/7. Playwright Locators Exercise.mp4`
- [ ] **Video lesson:** `11. Authentication with Playwright.mp4`  
  - Library path: `./Testing/FrontendMasters - Playwright Automated Testing & AI Workflows 2026-6/11. Authentication with Playwright.mp4`
- [ ] **Video lesson:** `13. Saving & Loading State.mp4`  
  - Library path: `./Testing/FrontendMasters - Playwright Automated Testing & AI Workflows 2026-6/13. Saving & Loading State.mp4`
- [ ] **Video lesson:** `17. Route-Based Network Interception.mp4`  
  - Library path: `./Testing/FrontendMasters - Playwright Automated Testing & AI Workflows 2026-6/17. Route-Based Network Interception.mp4`
- [ ] **Video lesson:** `19. Traces, Screenshots, & Videos.mp4`  
  - Library path: `./Testing/FrontendMasters - Playwright Automated Testing & AI Workflows 2026-6/19. Traces, Screenshots, & Videos.mp4`
- [ ] **DSA explanation:** `1. Sliding Window Fixed.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/1. Arrays/1. Sliding Window Fixed.mp4`

**Complementary reference (when relevant):**
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [Playwright documentation](https://playwright.dev/docs/intro)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Browser E2E, fixtures, roles/auth, XSS, CSRF, SQL injection, secret handling, structured logging.
- [ ] **Independent coding:** Add Playwright tests for login, create/edit feedback and unauthorized access.
- [ ] **Independent coding:** Run threat checklist, remove sensitive logs and add basic diagnostic logging.
- [ ] **DSA (required this week):** Sliding window, recursion and intervals mixed; solve 2 timed problems.
- [ ] **Design / patterns (required this week):** Fault boundaries, secure defaults, appropriate adapters for third-party integrations.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Optional resources (not required for this week):**

- [ ] **Harness Engineering L09 — evidence-based verification** — Read L09, then write a completion checklist requiring test output and commit evidence. External text resource; no verified local video duration. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w25-opt-harness-l09`
- [ ] **Harness Engineering L10 — end-to-end verification** — Read L10; compare unit tests with an end-to-end smoke run. Optional, non-gating; do not displace Playwright. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w25-opt-harness-l10`

**Exit test:** E2E checks reliable in CI-like environment; no known critical auth/data leakage.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-26"></a>

### Roadmap Week 38 — Core Week 26: Docker, CI/CD and production deployment


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Kth Smallest Element in a BST (LC 230)](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) and [Search in Rotated Sorted Array (LC 33)](https://leetcode.com/problems/search-in-rotated-sorted-array/). Pattern: BST and rotated binary search. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Docker readiness:** Reproduce app failure when DB is not ready; diagnose logs and health checks. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Idempotency / retry / graceful shutdown:** Build and test an idempotent worker or scheduled job; ensure duplicate requests cannot duplicate effects. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.22h required (7 assignments); 0.43h optional (3 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Docker and GitHub Actions official docs + targeted Full Stack Open container/CI lessons  
**Concepts to learn:** Dockerfiles, Compose, build vs runtime config, secrets, migrations, CI checks, rollback basics

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `30. Deploying to Vercel.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/30. Deploying to Vercel.mp4`
- [ ] **Video lesson:** `31. Updating a Vercel App.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/31. Updating a Vercel App.mp4`
- [ ] **Video lesson:** `32. Testing Next.js Apps with Vitest.mp4`  
  - Library path: `./FE/Next.js/FrontendMasters - Next.js Fundamentals, v4 2025-4/32. Testing Next.js Apps with Vitest.mp4`
- [ ] **Video lesson:** `59. Setup Production Database.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/59. Setup Production Database.mp4`
- [ ] **Video lesson:** `60. Production Environment Variables.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/60. Production Environment Variables.mp4`
- [ ] **Video lesson:** `61. Deploying to Render.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/61. Deploying to Render.mp4`
- [ ] **Video lesson:** `13.-CICD-set-up-with-Github-Actions.mp4`  
  - Library path: `./BE/NestJS/Tomray - Master NestJS by Building Real-World Projects/13.-CICD-set-up-with-Github-Actions.mp4`
- [ ] **DSA explanation:** `25 Push and Pop.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/09 HEAP PRIORITY  QUEUE/25 Push and Pop.mp4`

**Newly clarified optional video titles (supplement, not extra mandatory work):**

- [ ] `006 Managing Your Claude Code Session.mp4`  
  - Library path: `./AI Tools/Claude Code for Real Engineers/006 Managing Your Claude Code Session.mp4`
- [ ] `011 Permissions.mp4`  
  - Library path: `./AI Tools/Claude Code for Real Engineers/011 Permissions.mp4`

**Complementary reference (when relevant):**
- [Docker docs](https://docs.docker.com/)
- [GitHub Actions docs](https://docs.github.com/en/actions)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Dockerfiles, Compose, build vs runtime config, secrets, migrations, CI checks, rollback basics.
- [ ] **Independent coding:** Containerize React/Express/PostgreSQL local stack and run migrations.
- [ ] **Independent coding:** Create CI to lint, typecheck, test, build and run a minimal deployment smoke test.
- [ ] **DSA (required this week):** Trees, heaps and binary search mixed; solve 2 problems.
- [ ] **Design / patterns (required this week):** Reliability patterns: health checks, graceful shutdown, idempotency and timeouts.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Optional resources (not required for this week):**

- [ ] **Harness Engineering L03 — repository as source of truth** — Read L03 and inspect whether AGENTS.md, install steps, and tests are discoverable from repo root. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w26-opt-harness-l03`
- [ ] **Harness Engineering L06 — explicit initialization** — Read L06; optionally write or verify a reproducible bootstrap command and preflight checks. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w26-opt-harness-l06`

**Exit test:** Fresh checkout can run via documented commands and CI passes.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-27"></a>

### Roadmap Week 39 — Core Week 27: Launch a narrow MVP and conduct discovery


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Accounts Merge (LC 721)](https://leetcode.com/problems/accounts-merge/) and [Minimum Number of Arrows to Burst Balloons (LC 452)](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/). Pattern: Graphs and intervals. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Production configuration:** Reproduce a missing secret/config in a safe test environment; verify observability. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Product domain boundaries:** Draw one product data-flow diagram covering events, privacy boundaries and minimum required context. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.39h required (3 assignments); 0.23h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** PostHog Product Engineer Handbook + practical user discovery notes  
**Concepts to learn:** MVP scope, customer interviews, activation metrics, privacy-aware event instrumentation

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `06.-Testing-Guidelines.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/06.-Testing-Guidelines.mp4`
- [ ] **Video lesson:** `17. Strict Mode & Dev Tools.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/17. Strict Mode & Dev Tools.mp4`
- [ ] **Video lesson:** `49. Testing the CRUD Routes.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/49. Testing the CRUD Routes.mp4`
- [ ] **DSA explanation:** `31 Matrix BFS.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/11 GRAPHS/31 Matrix BFS.mp4`

**Complementary reference (when relevant):**
- [PostHog product engineering handbook](https://posthog.com/product-engineer/what-is-a-product-engineer)
- [PostHog docs](https://posthog.com/docs)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: MVP scope, customer interviews, activation metrics, privacy-aware event instrumentation.
- [ ] **Independent coding:** Deploy FeedbackHub and complete smoke-test + rollback plan.
- [ ] **Independent coding:** Speak to 2–3 prospective users and record specific observed pain points.
- [ ] **DSA (required this week):** Graphs/intervals timed practice; solve 2 problems, revisit earlier weak areas.
- [ ] **Design / patterns (required this week):** Product design trade-offs; event naming and data privacy boundaries.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Optional resources (not required for this week):**

- [ ] **Harness Engineering L07 — one feature at a time** — Read L07; turn one real FeedbackHub improvement into an explicit scope boundary and definition of done. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w27-opt-harness-l07`
- [ ] **Harness Engineering L08 — machine-readable feature list** — Read L08; optionally define a minimal machine-readable feature/acceptance checklist. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w27-opt-harness-l08`
- [ ] **High Output Management — performance and feedback** — Optional 20–30 min session. Apply a coaching/feedback concept to user interviews or peer review. [Resource](https://books.google.com/books/about/High_Output_Management.html?id=lJuZAAAAQBAJ).
  - StudyDock ID: `product-engineer-33-week-w27-opt-book-grove-feedback`

**Exit test:** User can submit and process feedback on a deployed app; observations documented.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-28"></a>

### Roadmap Week 40 — Core Week 28: Measure real behavior and prioritize


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Longest Increasing Subsequence (LC 300)](https://leetcode.com/problems/longest-increasing-subsequence/) and [Jump Game II (LC 45)](https://leetcode.com/problems/jump-game-ii/). Pattern: DP and greedy. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Analytics event mismatch:** Reproduce duplicate or misnamed event emission; inspect analytics properties. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Observer / analytics events:** Emit one typed product event through an analytics adapter and test for accidental PII. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.35h required (3 assignments); 0.33h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** PostHog docs: events, funnels, feature flags + feedback interviews  
**Concepts to learn:** Instrumentation, funnels, activation, cohorts basics, qualitative/quantitative synthesis, prioritization

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `1. Understanding Aggregation.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/6. Aggregation/1. Understanding Aggregation.mp4`
- [ ] **Video lesson:** `2. Filtering Aggregates with HAVING.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/6. Aggregation/2. Filtering Aggregates with HAVING.mp4`
- [ ] **Video lesson:** `2. Window Functions.mp4`  
  - Library path: `./BE/Databases/Frontend Masters - Complete Intro to SQL & PostgreSQL 2023-1/11. Transactions, Window Functions, and Self Join/2. Window Functions.mp4`
- [ ] **DSA explanation:** `33 1-Dimension DP.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/12 DYNAMIC PROGRAMMING/33 1-Dimension DP.mp4`

**Complementary reference (when relevant):**
- [PostHog product engineering handbook](https://posthog.com/product-engineer/what-is-a-product-engineer)
- [PostHog docs](https://posthog.com/docs)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Instrumentation, funnels, activation, cohorts basics, qualitative/quantitative synthesis, prioritization.
- [ ] **Independent coding:** Track useful events for submit/review/update and create an activation funnel.
- [ ] **Independent coding:** Perform at least 2 additional user sessions and decide next change with rationale.
- [ ] **DSA (required this week):** Basic DP and greedy mixed; solve 2 problems, review corrections.
- [ ] **Design / patterns (required this week):** Publish/subscribe mental model for event tracking; avoid noisy metrics and PII.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Optional resources (not required for this week):**

- [ ] **Harness Engineering L05 — cross-session continuity** — Read L05; try a durable handoff/progress log for one small development task. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w28-opt-harness-l05`
- [ ] **Harness Engineering L11 — observability** — Read L11; design traceable logs for one agent-assisted task without retaining secrets. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w28-opt-harness-l11`

**Exit test:** Analytics events demonstrably fire; iteration hypothesis and measurement plan documented.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-29"></a>

### Roadmap Week 41 — Core Week 29: Ship an iteration and write the case study


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Daily Temperatures (LC 739)](https://leetcode.com/problems/daily-temperatures/) and [Subarray Sum Equals K (LC 560)](https://leetcode.com/problems/subarray-sum-equals-k/). Pattern: Monotonic stack and prefix sums. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Release regression:** Investigate a reported user issue end-to-end and record a reproduction and fix. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Refactoring to remove a smell:** Use a before/after commit to demonstrate one pattern reducing coupling; avoid pattern-for-pattern's-sake. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.89h required (4 assignments); 0.27h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** PostHog docs + project refactoring / selected Refactoring chapters  
**Concepts to learn:** Iteration, performance/accessibility pass, operations checklist, architecture storytelling

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `22.-Mocks.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/22.-Mocks.mp4`
- [ ] **Video lesson:** `24.-Mocking-Dependencies.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/24.-Mocking-Dependencies.mp4`
- [ ] **Video lesson:** `40. Testing Custom Hooks.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/40. Testing Custom Hooks.mp4`
- [ ] **Video lesson:** `50. Error Handling in Express.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/50. Error Handling in Express.mp4`
- [ ] **DSA explanation:** `2. Sliding Window Variable.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/1. Arrays/2. Sliding Window Variable.mp4`

**Complementary reference (when relevant):**
- [PostHog product engineering handbook](https://posthog.com/product-engineer/what-is-a-product-engineer)
- [PostHog docs](https://posthog.com/docs)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Iteration, performance/accessibility pass, operations checklist, architecture storytelling.
- [ ] **Independent coding:** Implement the most important validated user improvement and write regression tests.
- [ ] **Independent coding:** Write a case study: discovery → trade-offs → code → release → outcome/unknowns.
- [ ] **DSA (required this week):** Mixed easy/medium problems; solve 2 timed problems, revisit top weak pattern.
- [ ] **Design / patterns (required this week):** Refactor one code smell using a concrete pattern only if it simplifies code.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Optional resources (not required for this week):**

- [ ] **Harness Engineering L12 — clean handoff state** — Read L12 and write the tests/checklist that must pass before handing off a branch. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w29-opt-harness-l12`
- [ ] **Harness Engineering P05 — self-verification experiment** — Optional selected exercise: apply P05 self-verification on a small existing repo change; compare claimed completion with observed test/evidence. Do not start a second flagship app. [Resource](https://github.com/walkinglabs/learn-harness-engineering).
  - StudyDock ID: `product-engineer-33-week-w29-opt-harness-p05`

**Exit test:** Show before/after behavior and evidence; no fabricated business metrics.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-30"></a>

### Roadmap Week 42 — Core Week 30: OOP, SOLID, and low-level design


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Valid Sudoku (LC 36)](https://leetcode.com/problems/valid-sudoku/) and [Count Good Nodes in Binary Tree (LC 1448)](https://leetcode.com/problems/count-good-nodes-in-binary-tree/). Pattern: Array/Hash/Tree mixed. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — LLD test failure:** Identify a hidden edge case in the LLD mock, revise state/invariants, rerun tests. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — SOLID / Strategy + Factory + Adapter:** Implement a small notification-routing LLD and justify each chosen pattern. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.56h required (7 assignments); 0.26h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Ultimate Design Patterns + Refactoring.Guru + NestJS notes  
**Concepts to learn:** OOP, composition, SOLID, Strategy, Factory, Adapter, Dependency Injection

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `6- Encapsulation.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/02 - The Essentials (33m)/6- Encapsulation.mp4`
- [ ] **Video lesson:** `7- Abstraction.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/02 - The Essentials (33m)/7- Abstraction.mp4`
- [ ] **Video lesson:** `9- Polymorphism.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/02 - The Essentials (33m)/9- Polymorphism.mp4`
- [ ] **Video lesson:** `1- The Problem.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/06 - Strategy Pattern (13m)/1- The Problem.mp4`
- [ ] **Video lesson:** `2- Solution.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/06 - Strategy Pattern (13m)/2- Solution.mp4`
- [ ] **Video lesson:** `3- Implementation.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/06 - Strategy Pattern (13m)/3- Implementation.mp4`
- [ ] **Video lesson:** `3- Implementation.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/04 - State Pattern (25m)/3- Implementation.mp4`
- [ ] **DSA explanation:** `15 SEARCH ARRAY.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/06 BINARY SEARCH/15 SEARCH ARRAY.mp4`

**Complementary reference (when relevant):**
- [Refactoring.Guru TypeScript patterns](https://refactoring.guru/design-patterns/typescript)
- [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: OOP, composition, SOLID, Strategy, Factory, Adapter, Dependency Injection.
- [ ] **Independent coding:** Design and implement a testable notification service using two patterns.
- [ ] **Independent coding:** Explain why each pattern is appropriate and when a plain function would be better.
- [ ] **DSA (required this week):** Mixed arrays, maps, trees; solve 2 new problems + 1 review under time limit.
- [ ] **Design / patterns (required this week):** Strategy/Factory/Adapter exercise, refactor and trade-off review.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Optional resources (not required for this week):**

- [ ] **High Output Management — systems and outcomes** — Optional 20–30 min session. Summarize an output metric versus an activity metric and apply it to portfolio storytelling. [Resource](https://books.google.com/books/about/High_Output_Management.html?id=lJuZAAAAQBAJ).
  - StudyDock ID: `product-engineer-33-week-w30-opt-book-grove-systems`

**Exit test:** Pass a 45-minute LLD mock and discuss complexity and extensibility.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-31"></a>

### Roadmap Week 43 — Core Week 31: System design: practical backend systems


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Network Delay Time (LC 743)](https://leetcode.com/problems/network-delay-time/) and [Min Cost Climbing Stairs (LC 746)](https://leetcode.com/problems/min-cost-climbing-stairs/). Pattern: Weighted graphs and DP. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — System design fault injection:** Simulate downstream timeout or duplicate message and explain retry/idempotency. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — State / Observer / queue worker:** Design a workflow with state transitions, event delivery, retries, and idempotent consumers. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 2.17h required (8 assignments); 0.37h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** System Design Primer + selected DDIA and project architecture docs  
**Concepts to learn:** Requirements/SLAs, database indexes, caches, queues, event delivery, trade-offs, failure recovery

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `02 - Design Requirements.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/02 - Design Requirements.mp4`
- [ ] **Video lesson:** `09 - API Design.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/09 - API Design.mp4`
- [ ] **Video lesson:** `10 - Caching.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/10 - Caching.mp4`
- [ ] **Video lesson:** `12 - Proxies and Load Balancing.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/12 - Proxies and Load Balancing.mp4`
- [ ] **Video lesson:** `14 - SQL.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/14 - SQL.mp4`
- [ ] **Video lesson:** `16 - Replication and Sharding.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/16 - Replication and Sharding.mp4`
- [ ] **Video lesson:** `19 - Message Queues.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/19 - Message Queues.mp4`
- [ ] **Video lesson:** `3- Implementation.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/09 - Observer Pattern (18m)/3- Implementation.mp4`
- [ ] **DSA explanation:** `34 2-Dimension DP.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/12 DYNAMIC PROGRAMMING/34 2-Dimension DP.mp4`

**Complementary reference (when relevant):**
- [Refactoring.Guru TypeScript patterns](https://refactoring.guru/design-patterns/typescript)
- [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Requirements/SLAs, database indexes, caches, queues, event delivery, trade-offs, failure recovery.
- [ ] **Independent coding:** Design a notification and webhook delivery system with retries/idempotency.
- [ ] **Independent coding:** Run a 45-minute system-design mock and write architecture decisions.
- [ ] **DSA (required this week):** Graph/heap/DP mixed; solve 2 new + 1 review problems.
- [ ] **Design / patterns (required this week):** Observer/pub-sub, state transitions, queue worker and retry patterns.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Present a coherent 45-minute design and defend consistency/reliability choices.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-32"></a>

### Roadmap Week 44 — Core Week 32: Practical coding and debugging interviews


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Remove Nth Node From End of List (LC 19)](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) and [Word Break (LC 139)](https://leetcode.com/problems/word-break/). Pattern: Linked lists and DP. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Timed debugging interview:** Take a failing code snippet, isolate root cause in 20 min, add regression test. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — Facade / State / Decorator:** Explain 2 patterns used by your own code; refactor one interface boundary and defend trade-offs. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 0.78h required (6 assignments); 0.37h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** Front End Interview Handbook + existing app/test suites  
**Concepts to learn:** Time-boxing, clarifying requirements, test-driven debugging, React feature and Node endpoint practice

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `38. Test-Driven Development on a Component.mp4`  
  - Library path: `./FE/React/FrontendMasters - Complete Intro to React, v9 2024-11/38. Test-Driven Development on a Component.mp4`
- [ ] **Video lesson:** `13.-DOM-Testing-Tools.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/13.-DOM-Testing-Tools.mp4`
- [ ] **Video lesson:** `22.-Mocks.mp4`  
  - Library path: `./Testing/Frontend Masters - Testing Fundamentals fix 2024-10/22.-Mocks.mp4`
- [ ] **Video lesson:** `17. Route-Based Network Interception.mp4`  
  - Library path: `./Testing/FrontendMasters - Playwright Automated Testing & AI Workflows 2026-6/17. Route-Based Network Interception.mp4`
- [ ] **Video lesson:** `3- Implementation.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/04 - State Pattern (25m)/3- Implementation.mp4`
- [ ] **Video lesson:** `3- Implementation.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/08 - Command Pattern (28m)/3- Implementation.mp4`
- [ ] **DSA explanation:** `1. Subsets.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Advanced Algorithms/5. Backtracking/1. Subsets.mp4`

**Complementary reference (when relevant):**
- [Refactoring.Guru TypeScript patterns](https://refactoring.guru/design-patterns/typescript)
- [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Time-boxing, clarifying requirements, test-driven debugging, React feature and Node endpoint practice.
- [ ] **Independent coding:** Complete one 90-minute React practical and one 90-minute Node API exercise without AI.
- [ ] **Independent coding:** Debug failing tests on an unfamiliar small codebase and explain fixes.
- [ ] **DSA (required this week):** Two mixed new problems + 2 previously missed problems under time pressure.
- [ ] **Design / patterns (required this week):** Facade/State/Decorator review using existing project code, not textbook memorization.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Complete a working scoped feature under time pressure with sensible trade-offs.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---

<a id="week-33"></a>

### Roadmap Week 45 — Core Week 33: Full interview loop and portfolio readiness


**V2 weekly execution checkpoints (integrated into existing tasks; no extra course hours):**

- [ ] **Named DSA — 2 new problems:** [Word Search (LC 79)](https://leetcode.com/problems/word-search/) and [Task Scheduler (LC 621)](https://leetcode.com/problems/task-scheduler/). Pattern: Backtracking and scheduling. Solve independently; log complexity and initial result. Revisit on roughly +2/+6/+12-week cadence (not new-problem credit).
- [ ] **Debugging — Final portfolio bug triage:** Pick a real issue from FeedbackHub, reproduce, fix, test and explain diagnosis. Capture reproduction → hypothesis → debugger/log evidence → fix → regression. ~15–20 minutes within existing review time.
- [ ] **Design checkpoint — LLD synthesis and pattern choice:** Complete a 45-minute mock that chooses between Strategy, State, Repository, Adapter and DI based on requirements. Save one commit/test or diagram with a 3-sentence trade-off.


**Measured viewing time:** 1.31h required (6 assignments); 0.36h optional (1 assignments). **Independent practice estimate:** 9.25h proposed, not observed.

**Primary course(s):** NeetCode/Tech Interview Handbook + your portfolio documentation  
**Concepts to learn:** Mock coding, systems, low-level design, behavioral/product stories, CV and project narrative

**Assigned videos (local library inventory):**

- [ ] **Video lesson:** `02 - Design Requirements.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/02 - Design Requirements.mp4`
- [ ] **Video lesson:** `09 - API Design.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/09 - API Design.mp4`
- [ ] **Video lesson:** `19 - Message Queues.mp4`  
  - Library path: `./CS Fundamentals/System Design/[FreeCoursesOnline.Me] NeetCode - System Design for Beginners/19 - Message Queues.mp4`
- [ ] **Video lesson:** `3- Implementation.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/06 - Strategy Pattern (13m)/3- Implementation.mp4`
- [ ] **Video lesson:** `3- Implementation.mp4`  
  - Library path: `./CS Fundamentals/Design Patterns/The Ultimate Design Patterns Part 1/09 - Observer Pattern (18m)/3- Implementation.mp4`
- [ ] **Video lesson:** `56. Integration Testing Overview.mp4`  
  - Library path: `./BE/Node.js/Frontend Masters - API Design in Node.js, v5 2025-9/56. Integration Testing Overview.mp4`
- [ ] **DSA explanation:** `30 Matrix DFS.mp4`  
  - Library path: `./CS Fundamentals/Algorithms/neetcode/[FreeCoursesOnline.Me] NeetCode - Algorithms & Data Structures for Beginners/11 GRAPHS/30 Matrix DFS.mp4`

**Complementary reference (when relevant):**
- [Refactoring.Guru TypeScript patterns](https://refactoring.guru/design-patterns/typescript)
- [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [NeetCode roadmap](https://neetcode.io/roadmap) (practice problems, not just videos)

**How to finish the video section:** Watch assigned core lessons selectively, implement related labs without generated solutions, and check off individual lesson tasks in StudyDock.

**Weekly checklist**

- [ ] **Course and concepts:** Study the relevant lessons, take brief notes, and explain: Mock coding, systems, low-level design, behavioral/product stories, CV and project narrative.
- [ ] **Independent coding:** Run complete simulated interview loop: coding, frontend/backend, design and product.
- [ ] **Independent coding:** Polish portfolio README, demo, decision log and 8 truthful STAR stories.
- [ ] **DSA (required this week):** Two new mixed questions + 2 review problems; record weak patterns.
- [ ] **Design / patterns (required this week):** Revisit Strategy/Adapter/DI/State plus system design and requirements clarification.
- [ ] **Quality and evidence:** Run typecheck/tests or manual smoke test as appropriate; record a commit/PR, one mistake you fixed, and one concept to revisit.

**Exit test:** Demonstrate readiness against the final skills rubric; start/continue targeted applications.

- **Status:** ☐ Not started / ☐ In progress / ☐ Complete
- **Time spent:** ____ / 16 h
- **DSA solved (new / review):** ____ / ____
- **Code/demo/PR:** ______________________
- **Blocker or follow-up:** ______________________

---


## Checkpoint rubric (only advance when you can demonstrate these)

- [ ] **Week 02:** Write debounce, typed-ready data manipulation and an async retry utility; explain closures and event loop scheduling.
- [ ] **Week 05:** Pass strict TypeScript checks on a typed utilities library and explain unions, generics and runtime-validation boundaries.
- [ ] **Week 07:** Build an accessible, responsive HTML/CSS layout and use basic Tailwind without relying on generated CSS.
- [ ] **Week 12:** Build a tested React feature with state, async flows, forms and error handling without copying an agent implementation.
- [ ] **Week 19:** Run a secure, tested full-stack app with a separate Express API and PostgreSQL; explain indexing, transactions and data isolation.
- [ ] **Week 22:** Build and test a NestJS service with DI, guards, validation and a data persistence layer; articulate Nest vs Express trade-offs.
- [ ] **Week 24:** Use Server/Client Components, actions, a DAL and cache invalidation correctly in a separate Next.js full-stack slice.
- [ ] **Week 26:** Run CI, containers, E2E checks, smoke tests and a basic security review reproducibly.
- [ ] **Week 29:** Show an actual release, user observations, measured events and an iterated improvement; avoid unsupported outcome claims.
- [ ] **Week 33:** Pass timed coding/practical/LLD/system design mocks; explain your architecture and 8 true STAR stories.

## DSA and design-pattern tracking logs

**DSA is weekly from Week 1.** Start with ~2 new problems/week plus review. The target across the track is **65–85 distinct problems**, but independent solution quality matters more than raw count. Each of 33 weekly descriptions names 2 primary solve slots (66 total). Structured `dsa_target_count` currently sums to only 56 because five rows are blank; the recommended metadata fill is in `dsa_count_metadata_patch_PROPOSAL_ONLY.csv`. No unique problem IDs have been assigned, so distinctness remains unverified. Use `dsa_problem_registry_PROPOSAL_ONLY.csv` to assign real problem IDs and separate new problems from reviews. Log every attempted problem in a separate `DSA_LOG.md` or extend the template below.

| Date | Week | Problem + link | Pattern | Solved independently? | Complexity | Retry date |
|---|---|---|---|:---:|---|---|
|  |  |  |  | ☐ |  |  |
|  |  |  |  | ☐ |  |  |
|  |  |  |  | ☐ |  |  |
|  |  |  |  | ☐ |  |  |
|  |  |  |  | ☐ |  |  |

**Design patterns:** Small design/refactoring exercises weekly; named GoF patterns ramp up during Node/Express, three NestJS weeks, and Week 30–33 mocks. Avoid memorizing catalogs without practical use.

| Week | Pattern / principle | Where you applied it | Why useful | Alternative / trade-off |
|---|---|---|---|---|
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

## Resource links (only resources used by this core tracker)

- [JavaScript: The Hard Parts v3](https://frontendmasters.com/)
- [Total TypeScript Pro Essentials](https://www.totaltypescript.com/workshops/typescript-pro-essentials)
- [CSS for JavaScript Developers](https://www.joshwcomeau.com/courses/css-for-js/)
- [Epic React](https://www.epicreact.dev/)
- [Official React Learn](https://react.dev/learn)
- [Introduction to Node.js v3](https://frontendmasters.com/courses/node-js-v3/)
- [API Design in Node.js v5](https://frontendmasters.com/courses/api-design-nodejs-v5/)
- [Complete Intro to SQL & PostgreSQL](https://frontendmasters.com/courses/sql/)
- [Tom Ray NestJS](https://www.tomray.dev/nestjs-course)
- [NestJS documentation](https://docs.nestjs.com/)
- [Next.js Learn](https://nextjs.org/learn)
- [Testing Fundamentals](https://frontendmasters.com/courses/testing/)
- [Playwright documentation](https://playwright.dev/docs/intro)
- [Web Security v2](https://frontendmasters.com/courses/web-security-v2/)
- [The Last Algorithms Course You’ll Need](https://frontendmasters.com/courses/algorithms/)
- [NeetCode roadmap](https://neetcode.io/roadmap)
- [Grind 75](https://www.techinterviewhandbook.org/grind75/)
- [Refactoring.Guru TypeScript patterns](https://refactoring.guru/design-patterns/typescript)
- [System Design Primer](https://github.com/donnemartin/system-design-primer)
- [PostHog product engineering](https://posthog.com/product-engineer/what-is-a-product-engineer)

---

**Definition of success:** Independent full-stack engineering, sensible product decisions, secure/reliable shipping, and interview performance—not an inflated video-completion percentage.


## After Week 33 (entirely optional)

Use the separately imported `optional_ai_fde_6_weeks/` plan for conceptual Weeks **34–39**. It selectively uses Harvard CS50P for Python, AI SDK v6 for structured outputs, and Maxime Labonne’s **LLM Engineer** roadmap for retrieval, tools, deployment and security. **Do not add Andrew Ng’s 95-hour machine-learning specialization to the core plan.**

## Optional AI/FDE extension

Use `optional_ai_fde_6_weeks/` as a **separate existing plan** with six study weeks after roadmap Week 45 (or after Week 47 if taking CS50x buffers). Its StudyDock week IDs and legacy labels are not renumbered.

## Source links

- [CS50x 2026 official course](https://cs50.harvard.edu/x/2026/)
- [CS50x official academic honesty](https://cs50.harvard.edu/x/2026/honesty/)
- [CS50x final project](https://cs50.harvard.edu/x/2026/project/)
- [CS50 gradebook](https://cs50.me/cs50x)


## V3 optional career target — Forward Deployed Engineer (OpenAI UAE)

The **CS50x-first foundation and 33-week core remain unchanged**. After finishing them, the separate AI/FDE elective can be used to prepare a **customer-facing enterprise deployment case study**: workflow discovery → OAuth/webhook integration → schema-bound AI suggestions → permission-aware retrieval → safe tools/evaluation → operations, adoption and reusable learnings. This is **not an additional mandatory course**. Legacy elective week labels 34–39 map to chronological Weeks 46–51 in this 45-week-first plan.

- [Optional AI/FDE tracker](optional_ai_fde_6_weeks/Optional_AI_FDE_Weeks_34_to_39_Tracker.md)
- [Case study blueprint](optional_ai_fde_6_weeks/FDE_ENTERPRISE_DELIVERY_CAPSTONE.md)
- [Role alignment and evidence matrix](optional_ai_fde_6_weeks/ROLE_ALIGNMENT.md)
- [Safe import guide](MIGRATION_GUIDE.md)

Source: https://openai.com/careers/forward-deployed-engineer-uae-abu-dhabi-uae/ (reviewed 2026-11-08). FDE readiness requires real independent coding and delivery evidence; these exercises do not guarantee any hiring outcome.
