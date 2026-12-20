# 02 — Course Matrix and Buying Decision

**Purchase verdict: buy nothing.** Every skill gap the roadmap names is already covered by a library item or a free official source. I found no proven, essential, uncovered gap, so no purchase meets your own bar. Do not add ByteByteGo, another React/TS course, an ML specialization, or a paid certificate.

Evidence base: `full_video_catalog.csv` (2,176 files, 226.8 h by ffprobe; 1 invalid), `core_video_coverage.csv`, `core_33_weeks/courses_template.csv`, and my recomputation of required/optional scheduled hours. "Sched." = scheduled local video hours (required / optional). Prices were **not** checked because nothing is being recommended for purchase.

## A. Core library items

| Course (goal %) | Local files / h | Sched. req / opt h | Decision | Gap it fills | Overlap / note |
|---|---|---|---|---|---|
| JS: The Hard Parts v3 (80–100%) | 54 / 9.7 | 2.53 / 0.64 | **Keep (near-complete)** | Closures, async, event loop | Core W1–2; good fit |
| Total TypeScript Pro Essentials (40–65%) | 369 / 11.0 | 0.65 / 0.23 | **Selective** | Strict types, narrowing, generics | Video is a small part; the exercises are the work (unmeasured) |
| TypeScript 5+ Fundamentals + Intermediate TS (Mike North) | 34+33 / 10.3 | 1.10 / 0.63 (TS5); 0 / 0.74 (Intermediate) | **Selective (as scheduled)** | Mental model of the type system | Overlaps Total TypeScript; goals 20–35% / 10–25% are consistent with the small schedule |
| CSS for JavaScript Developers (50–70%) | 180 / 21.3 | 1.22 / 0.69 | **Selective** | Layout, responsive, a11y | W6–7 fine |
| Epic React v2 (30–45%) | 411 / 26.8 | **0.42 / 1.04** (12 req, 15 opt files) | **Selective, make the exercises primary** | Components, hooks, state, forms | Labelled primary but least scheduled; see issue 6 |
| Complete Intro to React v9 (15–30%) | 50 / 8.5 | **2.85 / 0.47** | **Reference only** (as roadmap says) | TanStack/ecosystem gaps | Holds more required video than Epic React; treat repeats as refreshers |
| Intermediate React v6 | 37 / 6.4 | not scheduled | **Skip** | — | Overlaps Epic React |
| Testing Fundamentals (80–100%) | 29 / 4.5 | 2.73 / 0 | **Keep** | Test design, mocks | 3 required videos recur in W11/W29/W32 |
| Playwright (60–80%) | 23 / 4.6 | 1.44 / 0 | **Keep selective** | E2E in CI | W25 |
| Intro Node.js v3 (90–100%) | 28 / 4.2 | 1.66 / 0 | **Keep** | Node runtime | W13–14 |
| API Design in Node.js v5 (75–95%) | 62 / 9.9 | **6.45 / 0** (39 required files) | **Keep** | Express, validation, auth, testing | Heaviest backend video block |
| Intro SQL & PostgreSQL (Holt) (80–100%) | 53 / 7.4 | 2.98 / 0 | **Keep** | SQL by hand | W17–19 |
| Tom Ray: Master NestJS (35–60%) | 60 / 18.3 | **8.36 / 0** | **Selective** | DI, guards, testing | W20–22; W22 is the heaviest measured week (3.95 h) |
| Learn NestJS Fundamentals | 77 / 5.0 | 0 / 1.31 (14 optional files) | **Defer** | — | Overlaps Tom Ray |
| Next.js Fundamentals v4 (70–90%) | 35 / 6.7 | 3.66 / 0.35 | **Keep** | App Router, actions, caching | W23–24 |
| Last Algorithms Course (75–100%) | 8 + 26 / 4.1 | **0 required**; 0 / 1.13 optional | **Fix the goal** | Complexity intuition | Goal % unreachable from optional-only schedule; lower target or treat as reference |
| NeetCode Algorithms (Beginners / Advanced) | 57 / 16.0 | 0.62 / **8.46** (4 req, 29 opt files) | **Optional reference; do not let the 8.46 optional hours become de facto required** | Pattern explanations | Largest optional video block (over half of all optional hours); folders carry `[FreeCoursesOnline.Me]` tag; see provenance note |
| Master the Coding Interview DS&A | 207 / 19.2 | none | **Skip** | — | Redundant with 66 named problems |
| Ultimate Design Patterns Part 1 (20–40%) | 55 / 4.0 (+55 duplicate copy) | 0.98 / 0.42 | **Selective** | Strategy, State, Observer | Duplicate "additional copy" folder; ignore |
| NeetCode System Design for Beginners | 20 / 5.1 | **3.03 / 0 (10 required)** | **Make optional; use free System Design Primer + DDIA excerpts** | System design basics | Folder carries `[FreeCoursesOnline.Me]` tag; required in W31 |
| Full Stack (Neetcode.io) | 22 / 4.4 | none | **Skip** | — | Folder carries `[ DevCourseWeb.com ]` tag |
| CodeWithMosh Spring Boot (2 courses) | 180 / 14.9 | none | **Skip** | — | Java; off-plan |
| Claude Code for Real Engineers | 11 / 0.5 | 0 / 0.14 | **Reference** | — | Tiny |

**Provenance note (please read).** Three catalog folders have aggregator-site tags in their names. I can't tell from filenames whether those copies are licensed, and I'm not assuming either way. If they were not obtained from the vendor, don't build required work on them; the roadmap already names free substitutes (System Design Primer, DDIA excerpts, NeetCode's own free site content) and the 66-problem registry doesn't depend on any video. **Verify** the vendor's current free tier before deciding anything.

## B. Optional/external

| Resource | Decision | Why |
|---|---|---|
| Harvard CS50x 2026 | **Mandatory, free** | Official certificate is free at 70% per problem |
| CS50P (selected lectures, elective W1) | **Skip unless a gap shows** | CS50x already teaches Python and Flask |
| AIHero AI SDK v6 / Maxime Labonne LLM Engineer | **Keep as chosen elective core** | Already owned; covers structured outputs, retrieval, evals |
| Harness Engineering (10 lectures) / High Output Management | **Optional** | Non-gating; low cost |
| Andrew Ng ML / LLM Scientist | **Skip** | Different destination (ML research) |
| Anthropic Academy (8 items) | **Keep 2 (MCP selected, model-choice tutorial), skip or defer 6** | See `05` |
| ByteByteGo, Frontend/Backend paid paths, paid certificates | **Skip** | No proven gap |

## C. Payments that can still occur (need your explicit approval each time)

- **Claude Platform 101** requires an Anthropic Console account, an API key and a small prepaid credit to run its examples (course page text).
- Any LLM API inference during the elective (evals, 20-case starter set repeated across providers). Set a hard monthly cap before the elective starts, and keep a mock/local fallback.
- Hosting for FeedbackHub deployment (W26). Use free tiers; confirm current limits when you choose.
