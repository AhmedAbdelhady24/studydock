# 04 — DSA, Debugging and Design Review

Evidence: `named_dsa_problem_registry.csv` (66 rows), `core_dsa_66_slot_registry.csv`, `weekly_debugging_drills.csv` (45), `weekly_design_pattern_checkpoints.csv` (33), `cs50x_design_checkpoints.csv` (12), plus the core plan CSV.

## 1. The 66 named problems

**Integrity: pass.** 66 unique LeetCode IDs, 66 unique titles, 66 unique URLs, every URL slug matches its title; two per core week (33 × 2); `dsa_target_count` = 2 on all 33 core DSA rows; CS50x DSA rows are optional with count 0, so no CS50 pset counts as a new problem. I did not browse LeetCode to re-verify each ID or difficulty label; they are internally consistent and match my knowledge of these problems, so treat the difficulty tags as unaudited.

**Difficulty mix:** 18 Easy / 48 Medium / 0 Hard. Reasonable for "interview readiness for Product Engineer"; Hard is correctly absent.

**Progression: sound.** Arrays/hash maps → two pointers/sliding window → stacks → binary search → sorting → recursion/DP intro → linked lists → trees/BST → heaps → intervals → grids/graphs/topological → backtracking → 1D DP → greedy → mixed review weeks.

**Findings**

| Item | Detail | Severity |
|---|---|---|
| No tries, union-find (as a named skill), 2D DP, bit manipulation, LRU-cache design | Only 66 slots; fine for product-engineer loops, but **LRU Cache (LC 146)** is a high-frequency "design a data structure" question that fits your design checkpoints. Swap candidate: none needed; add as an *optional* extra in W30. | Low |
| W8 introduces DP (Fibonacci, Climbing Stairs) before recursion is revisited | Easy-tier warm-ups; ok | Low |
| W31 pairs Network Delay Time (Dijkstra) with Min Cost Climbing Stairs (Easy) | Pattern label "weighted graphs and DP" is generous; Dijkstra after only graph-traversal practice is a jump. Consider doing it with a priority-queue refresher from W12. | Low |
| Elective weeks add 12 more problems (`dsa_target_count=2` × 6) that are **unnamed and not in the registry** | Not tracked for uniqueness. Either name them or treat as revisits. | Low-Med |
| Time budget | New problem 35/50/75 min (opt/likely/pess) plus reviews; my model gives 3.0–3.2 h/week DSA from W13. The roadmap template says 3 h; consistent. | OK |

**Spaced review:** `review_due_week_1/2/3` = +2/+6/+12 core weeks (e.g., W1 problems → W3, W7, W13). Good. The registry has review-completion columns but the StudyDock rows do not track reviews individually, so the review habit is only as strong as the registry/log discipline. Use `dsa_attempt_log_TEMPLATE.csv` with **actual solve dates** and recompute review dates from them, as the prompt says.

**Independence rule (keep):** a problem counts only if solved independently within a time box and logged with complexity; solutions viewed = "attempted", not "solved".

## 2. Weekly debugging drills (45)

Counts: 33 core + 12 CS50x; `status` all `not_started`; evidence fields (`reproduction_note`, `root_cause_note`, `regression_evidence`) are empty templates.

**Good:** the drills increase in realism: breakpoint tracing (W1) → React stale closure/key bug (W8) → IDOR/ownership bypass reproduced as a failing test (W16) → failed job retry/double processing (W22) → Docker/DB readiness (W26) → LLD hidden edge case (W30) → real FeedbackHub bug triage (W33).

**Problems**
1. **Budget is a flat 15–20 minutes for all 45 drills** (CSV `budget_minutes`). That fits W1–W8, not W16/W22/W26 where reproducing + writing a regression test is 30–60 min.
2. **"Reproducible evidence + regression test" is not enforced.** The drills are embedded as text inside the description of an existing "Independent coding and debugging lab" task (e.g., CS50 W5: "V2 DELIBERATE DEBUGGING — …"). StudyDock marks that task done without any evidence field. The evidence columns live only in the audit CSV.
3. CS50x drills are fine but are "free" only if the pset debugging itself is the drill; avoid doubling.

**Fix (no ID change):** keep the CSV; add a Markdown rule: *a drill is complete only when you have a failing test (or a reproducible script), a one-line root cause, and a commit that turns it green*. Raise guidance to 30–45 min from W16.

## 3. Applied design checkpoints (45)

33 core (each 20 min budget) + 12 CS50x (short). Content is well matched to the curriculum and tied to FeedbackHub code: pure functions (W1), Strategy for retry policy (W2), tagged-union state (W3, W9), compound components (W8), Controller→Service→Repository (W14), authorization guard (W16), Repository and Unit of Work (W17–18), Nest DI (W20), Observer/pub-sub (W22, W28), idempotency (W26) and the W30–W33 LLD loop.

**Problems**
- **20 minutes is too short for roughly a third of them.** Examples from the CSV: W17 (repository interface + two integration tests), W18 (simulate concurrent updates and prevent a lost update), W19 (swap mock repo for Drizzle), W26 (idempotent worker with duplicate-request test), W30 (notification-routing LLD), W31 (workflow with retries and idempotent consumers), W33 (45-minute mock). Those are 45–90 min exercises. Early checkpoints (W1–W12, e.g., tagged unions, retry strategy, semantic composition) fit in 20 min.
- **Patterns in context, not boilerplate:** mostly yes (each ties to FeedbackHub code or a CS50 artifact). Guard against pattern-for-pattern's-sake by requiring one sentence: *what concrete change did this make easier?*

## 4. OOP/SOLID/low-level design coverage

Weeks 30–33 cover SOLID, composition, Strategy/Factory/Adapter, Repository, Observer, State, DI, trade-offs, and LLD mocks. Adequate. Nest DI (W20–22) is the first practical DI exposure; good ordering.

## 5. Recommended minimal changes (all Markdown-only)

1. Raise guidance budgets: drills 30–45 min from W16; design checkpoints 45–90 min for W17–19, W22, W26 and W30–W33.
2. Define drill/checkpoint "done" evidence in one paragraph (failing test → fix → commit link).
3. Name the 12 elective problems or treat them as scheduled revisits.
4. Log actual solve dates and recompute +2/+6/+12 reviews from them.
