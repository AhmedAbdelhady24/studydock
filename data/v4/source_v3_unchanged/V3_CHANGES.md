# V3 change log

## Unchanged (verified byte-identical to v2)
All 32 original files: master roadmap, CS50x plan and course CSVs, core plan and course CSVs, AI/FDE plan, all audit CSVs, scripts, README, MIGRATION_GUIDE, ENHANCEMENTS_V2. The original `README.md` and `MIGRATION_GUIDE.md` still describe v2.

## Added (new IDs only, slug `product-engineer-v3-overlay`)
1. **Setup window (W01):** hours log, written AI-use policy, buffer/deload rules, Gradebook and deadline check. *Audit recs 2, 7.*
2. **CS50x final-project window (W02):** pick the idea by Week 9, honesty check, extension decision. *Audit section B.*
3. **JS+TS merged block (W03):** 5 core weeks become 4; strict TS from day one; Mike North courses become reference. *Rec 3.*
4. **CSS+React block (W04):** 7 core weeks become 6; one test per component. *Rec 3.*
5. **Git/PR/code review (W05):** branch+PR per implementation task, self-review, read one open-source PR every 2 weeks. *Rec 4.*
6. **Docker + ADR 1 (W06)**, **Nest as a FeedbackHub context + design doc 1 + user invitations (W07)**, **Next.js public board + ADR 2 (W08)**. *Rec 1, 8.*
7. **Observability/threat model (W09)**, **deploy hardening week with backup/rollback + design doc 2 (W10)**. *Rec 5.*
8. **Launch evidence + design doc 3 (W11)**, **interview additions (W12)**: 10 gap-filler problems, 3 timed mocks, second unfamiliar-codebase exercise, STAR stories by core Week 31. *Recs 6, 9.*
9. **Three buffer weeks (W13-W15).** *Rec 2.*

Hours: windows W01-W12 are inside existing weekly budgets (the plan already used 16 h every week); they replace time rather than add it, except the one extra deploy week and the three buffers.

## Proposed but NOT applied (`existing_row_amendments_PROPOSED.csv`)
- AM-001/002: fix two DSA descriptions that said "easy" while assigning Mediums (core W15, W19).
- AM-003 to AM-007: reword Nest/Next.js implementation tasks (core W20-W24) so they build FeedbackHub, not separate throwaway slices.
- AM-008 to AM-013: make six required Mike North TypeScript videos optional.
Each row lists the verified old value, new value, reason and risk. They change existing rows, so apply only through a tested edit workflow.

## DSA registry v3
Original 66 problems kept in the same weeks. Reviews now at +2/+5/+9 weeks; reviews that would fall after core Week 33 are pooled into buffer B3 (the final buffer), capped at about 20 problems by weakest pattern. 175 of 228 scheduled reviews fall on specific numbered weeks and 53 are pooled in B3; none fall after the 46-week plan (v2 left 40 of 198 after the plan). Ten gap-filler problems were added (the 10 URLs use standard slugs and were not fetched).

## Corrections to the audit
After reading the course notes in `courses_template.csv` more closely:
- The percentage goals (Epic React 30-45%, Primeagen 75-100%, and so on) are already labelled "topic/outcome coverage aspiration, NOT a video-viewing percentage". They are not mislabelled; they are still not measurable.
- Web Security v2 is already documented as having no local videos, and Learn Harness Engineering as an external repo. My audit listed them as missing; they are disclosed gaps, not hidden ones.
- The Primeagen goal still has 0 scheduled videos, which the course note states openly.

## Not in the bundle
- Purchases: none made or bundled. Recommendation unchanged ($0 minimum if licences are valid).
- Course-goal rows: not edited. Ignore the phantom goals in your own view rather than deleting them.
- CS50x plan: no edits; the new final-project timing is in overlay W02.

## Limits
- The StudyDock importer and database were not available; compatibility is by header/ID checks only.
- Hour estimates for coding remain estimates; the hours log (W01) exists to replace them.
- Prices and CS50x requirements were checked on 6 Nov 2026 from third-party and official pages; re-check before relying on them.
