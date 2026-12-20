# Revised roadmap v3: 46 weeks

| Phase | v2 weeks | v3 weeks | Exit evidence |
|---|---|---|---|
| 0. CS50x | 12 (+2 optional) | 12 (ceiling 14) | PS0-9 and final project all >=70% in Gradebook; README and <=3-minute demo |
| 1. JS + TS | 5 | 4 (C1-C4) | Typed domain library, no `any`, tests; 10 utilities from blank file, no AI |
| 2. CSS + React + testing | 7 | 6 (C5-C10) | FeedbackHub frontend, >=15 meaningful tests, timed frontend task, no AI |
| 3. Node, API, auth | 4 | 4 (C11-C14) | Express+TS API, validation, rate limit, ownership tests (user B cannot read user A) |
| Buffer B2 | - | 1 | Previous exit passed |
| 4. Postgres + Drizzle | 3 | 3 (C15-C17) | Constraints, indexes, transaction-safe status change, mock service removed; ADR 1 |
| 5. NestJS as FeedbackHub context | 3 | 2 (C18-C19) | Notification/webhook module with retries, idempotency, tests; design doc 1 |
| 6. Next.js public board | 2 | 2 (C20-C21) | SSR board using the API; server validation; revalidation test; ADR 2 |
| 7. E2E, security, observability | 1 | 1 (C22) | Playwright green in CI; error tracking works; threat model |
| 8. Docker, CI/CD, deploy | 1 | 2 (C23-C24) | Fresh clone runs by docs; CI green; backup restore and rollback rehearsed; design doc 2 |
| 9. Launch, discovery, iterate | 3 | 3 (C25-C27) | >=5 invited users, >=3 recorded sessions, funnel firing, honest case study; design doc 3 |
| 10. Interview + architecture | 4 | 4 (C28-C31) | 90-min React and Node tasks without AI; unfamiliar-codebase debugging; 45-min design mock; 8 STAR stories; 3 timed mocks |
| Buffer B3 | - | 1 | Pooled DSA review (about 20 problems) and consolidation |
| Buffer B1 | (2 optional) | 1 after CS50x or when it slips | CS50x complete |
| **Total** | 45 (47) | **46** | |

Rules: buffers are for catch-up, not new content; resume only when the previous exit test is passed; log actual hours for the first 4 core weeks and recalibrate; keep the no-AI exit tests.

See `v3_overlay/crosswalk_v2_to_v3.csv` for the per-week mapping.
