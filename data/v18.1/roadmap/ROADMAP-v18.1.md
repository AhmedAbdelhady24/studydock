# Learning roadmap v18.1: one product, two teams

**Scope locked • 19 December 2026 • 15–20 focused hours a week**  
The requirements are fixed. No work, release or customer outcome is marked complete. Keep the existing courses and tools. No extra purchase or personal deadline is required.

**Goal:** independently turn an unclear customer problem into a tested application, show whether AI improves a manual decision and adapt the same product for a second team. The example is a feedback-triage queue. Change the domain if you have a better consenting user, not the engineering tests.

**Four required field checks** sit inside delivery, not optional study. [F1](#f1-work-in-unfamiliar-code) precedes sign-off on the first revision. Start [F2](#f2-reconcile-two-systems) during the Stage 2 import and finish it at AI-8. Run [F3](#f3-catch-a-silent-quality-drop) after safe deployment and before any pilot. [F4](#f4-transfer-the-same-solution) is the final field test, after the first handoff. Use the [field register](field-checks-v18.1.csv) and [evidence log](EVIDENCE-LOG.md) for these checks, not the 20 model and application cases. The [milestone map](roadmap-v18.1.yaml) gives the prerequisites.

## Stage 1. Complete CS50x on its own

P1–P12 are exclusive. Do not start the product, field checks, external study, algorithm practice or review queues until P12 passes.

Preserve all twelve imported phases. P1–P10 cover official Weeks 0–9 in order: Scratch, C, arrays, algorithms, memory, data structures, Python, SQL, web basics and Flask. Finish every applicable lecture, section, short and lab, all required problem sets and the final project. P11 includes the course’s own AI lecture, Week 10 and project design. P12 is the independently completed project, demo, README and completion record. The full foundation includes Harvard’s course exercises; the separate algorithm list starts later. Follow the [course](https://cs50.harvard.edu/x/2026/), [syllabus](https://cs50.harvard.edu/x/2026/syllabus) and [academic honesty policy](https://cs50.harvard.edu/x/2026/honesty/). Keep the stricter personal rule of no AI help on problem sets.

**Pass:** every required assignment and the project meet the current Gradebook requirement. Claim the free certificate if following the earlier personal milestone. Watching all learning material is your commitment; it is not a claim that Harvard grades each viewing. Official Week 5 ends at P6. Start the external problem list after P12, which satisfies both the lower bound and “nothing else.” Do not skip CS50x’s own algorithms or AI lecture. No external AI steps or their review queue during this block.

There is no personal completion date. Harvard’s [current FAQ](https://cs50.harvard.edu/x/2026/faqs/) lists a course-term cutoff of 30 June 2027, 23:59 UTC (1 July 2027, 02:59 Cairo). Check the current term rules rather than compressing the work or assuming carryover.

## Stage 2. Establish the manual product

### Find the decision before choosing the model

Move the discovery part of AI-3 here. Observe a reviewer working on a real, authorized task, or label a role-play as simulated. Ask for the last difficult example, who could see the data, what a bad action costs, where users wait and which exceptions need a person. Keep a diagram of the present process and a decision log. Do not copy customer records into a learning environment; use approved, sanitized or synthetic fixtures.

Agree on a primary outcome such as time to a correct routing decision. Also agree on errors that cannot be traded for speed, who decides what “correct” means, a comparison population and a reason to stop the pilot. Establish the manual baseline before prompting. Do not call a model win if the baseline is already better, cheaper or safer.

**Pass:** a reviewer can restate the intended change, the main risk, the exclusions and the manual fallback. If there is no real reviewer, label all claims accordingly and leave adoption unproven.

### Learn the mechanics before the frameworks

- Work through the shell, debugging, Git, packaging/shipping and code quality material in [MIT’s 2026 course](https://missing.csail.mit.edu/2026/). Apply each topic immediately: reproduce a bug, isolate it, write a failing test, review a small change, restore a previous version. Use a package lockfile and a supported runtime.
- Use Eloquent blocks **1, 2, 3, 6, 7, 4, 8, 5, 10, 11, 16, 15**. Learn the first six language chapters before the deeper Hard Parts examples. Use the book’s chapters on errors and modules before asynchronous programming; learn the event loop before combining it with network I/O. Keep the chapter 7 robot because the module exercises reuse it. Learn a request and response with Design 00–06 before async fetch. Browser, DOM and events come before forms. HTTP is chapter 18, block 16. Node is chapter 20, block 15. Omit the withdrawn game, canvas, editor and skill-sharing blocks as required work.
- Use the Hard Parts v3 library in full for reinforcement, in particular 26–27 before coercion recall and 29–39 before async reasoning. Pair the Node material with Introduction to Node.js v3, 1–20 then 25–28. Write a file-backed CLI, a small server and a test. Do not build a second product for these exercises.
- Keep TypeScript Pro Essentials as the full reference pool. Prioritize setup and strict mode, 60–61 for typed fetch, 114–125 for discriminated outcomes, classes before DI, modules/JSX before TSX, 329–330 together only for project references and generics when the code needs them. Types do not validate incoming JSON: parse the boundary. Do not wait for all advanced types to start the first feature.
- Start Testing Fundamentals on pure functions before the first checkpoint. Keep 1–25 and 28–29. DOM tests follow browser basics. Add [GitHub Actions](https://docs.github.com/actions/get-started/quickstart) as soon as there is a test. Make the test fail deliberately once, then fix it. After CS50x, inspect any AI-assisted changes yourself and be able to explain, test and reject them independently.

**Pass:** starting from a clean checkout, explain a browser request end to end. Build a typed fetch helper with a safe bad-input and timeout path. Show a failed test, its fix and the CI record. Demonstrate a bug found with the debugger, not by accepting a tool’s proposed change unexamined.

### Ship one thin slice, then put it under strain

**Data first.** Do [Docker basics](https://docs.docker.com/learn/paths/get-started-with-docker-containers/) before the PostgreSQL container. Build a schema for organizations, actors, feedback and review decisions. Use [Brian Holt’s SQL material](https://sql.holt.courses/): folders 2–4 and 9 plus the Transactions lesson in 11. Learn keys, constraints, joins, raw parameterized statements and multi-step writes before the ORM. Inspect a query plan and explain whether the chosen scan is reasonable for its workload. Use the existing Index Luke excerpts and DDIA first-edition storage and transactions chapters around that work.

**API next.** Start from HTTP methods, status, error contracts, pagination and idempotency. Learn modules, services, decorators, injection and providers explicitly, including the [provider](https://docs.nestjs.com/providers) and [module](https://docs.nestjs.com/modules) bridge when local lesson numbers are missing. Use Nest 1–12, 16–71, not 1–68. Cover validation before data entry; 22–32 for PostgreSQL, relations, transactions, indexes and migrations; 33–43 for provider choices and scopes; 44–50 for config; 51–60 for request handling; 61–65 for OpenAPI; 66–71 for unit and API E2E tests. Pull the necessary concepts forward with the feature, not after a broken checkpoint.

**Pick one stack.** Use NestJS with TypeORM and PostgreSQL. Reuse Tomray 15–21 and 23–27 for the starter, logging, caching concepts, integration tests and deployment. Replace 22’s Prisma calls with your repository. Do not implement Drizzle as well. If a scaffold needs earlier lifecycle material, use it for reference rather than rebuilding the tutorial. Learn [authentication](https://docs.nestjs.com/security/authentication), [session management](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Session_management) and [resource authorization](https://docs.nestjs.com/security/authorization) before login is considered complete. A login alone does not grant every record.

**UI and tests.** Keep Epic React 1–3 and CSS Introduction and 0, 1, 2, 4, 5. Build a list, a detail route and a review form that work with the keyboard and on a narrow screen. Show pending, empty, retry and permission-denied states; a late response must not silently overwrite a newer choice. Add route handling and plain request state before reaching for Suspense. Use Playwright 1–5, 7–19, 21 and 23 on this workflow. The AI and MCP extras (6, 20, 22) can wait.

**Release.** Follow the [image-build path](https://docs.docker.com/learn/paths/build-and-share-your-own-images/). Deploy one immutable application image to a suitable test host. Automate the build and smoke test. Use environment-specific configuration, least privilege and protected secrets. Set a recovery plan for data as well as code. A second hosting platform is not an educational goal. Use Redis or a queue for a real background task, not by default. For the integration track make the import asynchronous; teach message delivery, safe retry and status reporting with [BullMQ through Nest](https://docs.nestjs.com/techniques/queues). Separate worker availability from web health.

**Manual product release check**

- [ ] A new operator starts the product from instructions, including the database migration; no private machine setup is assumed.
- [ ] A reviewer resolves a real task. An unauthorized user and a revoked reviewer receive no access. Demonstrate allowed behavior as well as denial. Redact private data from logs. Use [OWASP ASVS](https://asvs.owasp.org/) as the defensive checklist.
- [ ] A database test proves rollback and duplicate handling. Explain an indexed pagination plan and record measured latency on a declared dataset. If caching is used, prove freshness after a write.
- [ ] Independent unit, database, HTTP and browser checks are green. Prove a meaningful regression turns CI red. Repeat the main browser journey to detect flakiness.
- [ ] Health, error and latency signals let a second person detect and recover a failure. Revert one deployment safely.

This tests one manual workflow, not seniority or production history. A role-play can support practice but is not evidence that a customer used the product.

### F1 Work in unfamiliar code

After the mechanics and manual application checks, take over an unfamiliar, authorized codebase. Use an existing external module or a sandbox copy, not a second application. Ask for a small feature and agree on its acceptance test. Start from a clean checkout and map the architecture, following one request through its entry point, permission check, business logic and data boundary to the response.

**Pass before first revision sign-off:** reproduce a bug with a failing regression test, fix it, then implement the requested feature as a small reviewable change. Keep the request trace, failing and passing test runs, change for review and green CI. Explain the trade-off and a rejected alternative. A feature in your own starter project does not replace this exercise. [Record F1](EVIDENCE-LOG.md#f1-code-takeover).

**First product revision:** now deploy a tester-requested change to the manual product safely, verify the result with the tester and rehearse a handoff. Keep this release evidence distinct from the unfamiliar-code exercise.

### Start the two-source import in Stage 2

Complete AI-3 here. After discovery and raw SQL, prepare the importer while building the product. Use [CS50P weeks 3–6](https://cs50.harvard.edu/python/weeks/) as a targeted refresher for exceptions, libraries and JSON, pytest and files. Include an isolated environment, dependency lock, versioned schema and idempotent writes. Package a Python worker or small typed endpoint and the evaluation runner. TypeScript owns the application, permissions, orchestration and product writes. Python owns data preparation and evaluation. Test the same fixtures in both languages. Do not duplicate a product service to practice another framework.

Start **F2** with two distinct systems, such as a ticket queue and a CRM. Two exports from the same feed do not count. Define how a ticket’s customer ID maps to an account even when the IDs conflict. State which system takes precedence for each disputed field, who owns it and who resolves ambiguous matches. Version the contracts. Import approved or synthetic samples from both sources, including malformed rows, duplicates, out-of-order changes and a renamed or changed field. Keep a per-row record for [the AI-8 reconciliation](#f2-reconcile-two-systems). A sandbox snapshot or contract-faithful stub must be labeled by source and cannot prove a live connection.

**Enter Stage 3** after the manual release, F1, the verified first revision and the two-source importer. Confirm the manual baseline, permissions and safe deployment. Finish the end-to-end F2 test at AI-8, not as a prerequisite for starting it. Keep product feedback, algorithms and design moving without waiting for every video.

## Stage 3. Test AI against the manual workflow

### Establish the comparison

Before AI-1, teach vectors, dot products, tokenization, context limits, embeddings, sampling, abstention and classification error costs. Use [Transformers](https://www.3blue1brown.com/lessons/gpt/) and [Attention](https://www.3blue1brown.com/lessons/attention/) after that introduction. Start with one labeled, synthetic development set. Hold out separate examples before modifying prompts. A security or infrastructure scenario is not a labeled feedback example.

### Route the original steps by dependency, not numerical order

| Work | Implement | Acceptance evidence |
|---|---|---|
| AI-1, early AI-5 and AI-9 | Use selected [AI SDK v7 lessons](https://vercel.com/academy/ai-sdk) and a plain Node script. Teach schema validation, safe structured errors, minimal traces, prompt privacy and budgets before the first real call. Choose and record the actual local model tag. | Five examples as in the old checkpoint plus abstention, malformed output and timeout. A fake provider is available for tests. A valid schema is not proof of a correct answer. |
| AI-2, complete AI-5 and AI-4 | Build the offline runner, provider adapter, controlled failure fixtures, safe retries and reviewer lifecycle. No automatic changes to customer state. | Partial cases become full tests only when the feature exists. Require C18 for token/cost limits and C19 for persisted, attributable corrections. Store real results separately from mocks. |
| AI-7 throughout | Gate each implemented invariant in CI. A critical failure blocks regardless of the aggregate score. Run real-model evaluations separately with permission and an application-side budget. | Demonstrate a broken test going red and a corrected run going green. Save the exact model/version, fixture revision, prompt, configuration, per-trial outcomes and failure notes. |
| AI-6 | Teach the keyword retrieval and tool concepts from Zoomcamp 1 or demonstrate them before 2. Build an authorized keyword baseline. Test chunking, refresh and revocation. Compare vectors from 2 on precisely the same queries. | Record retrieval hit rate and reciprocal rank separately from answer support, citation correctness and no-answer behavior. Keep the simpler approach unless the extra cost improves an agreed measure. |
| AI-8 | Complete F2 across both systems. Cover delegated access, token scope, webhooks, pagination, idempotency, job status and redelivery. | Two source contracts, ID map, field ownership, row reconciliation, replay with no duplicate effects, revocation and worker recovery. One working connection is insufficient. |
| AI-9 | Start redacted traces at AI-1. After retrieval and F2, connect API, worker, model and reviewer events. Define a quality measure, alert threshold, response owner and stop rule for F3. | Reconstruct a failure and distinguish service health from decision quality. Use Zoomcamp 5 for feedback and monitoring, not a second application. |
| AI-10 and AI-11 | Learn tool selection, typed arguments, result handling and errors from the [API tool-use section](https://academy.claude.com/courses/building-with-the-claude-api). Read Python/JSON first. Use the [TypeScript MCP guide](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server.html). Teach Adapter plus Nest 39–40 before registering tools. | One permitted read and one denied read from an actual client. Invalid inputs never dispatch. Bad results are detected before reuse. No registry framework is required beyond a small typed list. |
| AI-12 | Start with a fixed workflow. Only then try a bounded loop with State and Strategy, isolated memory, cancellation and scoped human approval. | The loop stops within its limits. Writes require fresh authorization bound to the exact action; duplicate approvals do not repeat effects. If the deterministic flow is better, demonstrate the agent in a sandbox and leave it off. |
| AI-13 | Rehearse provider, worker, queue and data failures. Prepare an isolated F3 quality drill and the pause, fallback and restart procedure. | Test provider unavailability and malformed tool output separately. C07 is rate limiting, not a model outage. C20 disables AI while the manual product continues. Neither proves F3. |
| AI-14 | Deploy to a safe cloud or staging environment without user-facing AI. Verify the inference route, cost controls, manual path and rollback. | A health check is not proof of inference. Start the F3 shadow comparison only after deployment and recovery checks. |
| AI-15 | Complete F3, decide whether to run a limited human-approved pilot, then hand the first workflow to an independent operator. | Keep the 20 case results, real-model comparison, quality alert, recovery record and decision separate. After handoff, reuse this acceptance process for F4. |

Use [Zoomcamp’s 2026 curriculum](https://datatalks.club/docs/courses/llm-zoomcamp/curriculum/) deliberately. Learn the retrieval part of module 4 at AI-6 and its agent-trace evaluation after AI-12. Apply [context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) to the retrieval set and again to memory. Module 5 belongs after there is telemetry. The companion [case register](eval-starter-v18.1.csv) names the first credible full test of each case. Its blank results are intentional.

### F2 Reconcile two systems

At AI-8, run the Stage 2 fixtures through both connectors. For example, take a late ticket update after the CRM changed an account field. Show which value survives and why. Check revocation, restart the worker and replay the batch, including duplicates, older events and the schema change. Quarantine ambiguous or invalid records with a reason rather than guessing or silently dropping them.

**Pass before monitoring sign-off:** for each source and in total, every input row has exactly one disposition: applied, safely ignored with a reason, or held as an explained exception. Link merged rows to the same output. Match the counts, verify the intended final state and show **zero duplicate business effects** on replay, including after worker recovery. Record which checks used a live system, snapshot or stub. [Record F2](EVIDENCE-LOG.md#f2-source-reconciliation).

### Set acceptance criteria before testing

Declare which tasks must always pass, what performance would justify changing the manual process and how many trials to run **before** looking at results. Keep development examples out of the acceptance sample. Document who labeled the examples, how disagreements are resolved and how often the reviewer corrects the result.

For equal-sized groups of k trials, report the fraction of all trials that pass, the share of cases with at least one success (**pass@k**), and the share with every trial successful (**pass^k**). Report the denominator, failed cases, abstentions, disallowed actions, latency and cost. Do not turn a single observed success rate into pass^k by assuming independent retries. Repeated deterministic mock responses do not establish model reliability. See [evaluation guidance](https://www.anthropic.com/research/demystifying-evals-for-ai-agents).

Keep deterministic tests, real-model trials and field checks separate. Execute and record C01–C20 by the AI-15 review. A missing result is not a pass, and an average cannot excuse a safety failure.

### Deploy without depending on the development laptop

Use [ECS Express Mode](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-getting-started.html) for the AWS exercise. The [App Runner change](https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html) concerns new customers. Establish an approved account, registry, image, execution and infrastructure roles, application permissions, network, secrets, database, worker and log destination. Object storage is required only if your workflow uses it.

Qwen on the development computer is a local development option, not a cloud endpoint. Use a permitted hosted endpoint or provision separately managed inference. If unavailable, keep AI disabled on the hosted application; a successful health check with mocks is not evidence of live inference. Set per-request limits and app-level stop conditions. [Budget notifications can lag](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html). Include resource teardown.

**AI-14 readiness:** show a cloud request that really reaches a model, a manual fallback, a disabled feature and a [deployment rollback](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-update-full.html). Verify data compatibility after rollback. Keep the AI path isolated from user decisions. A mock may exercise the hosting setup only. Missing real-model evidence keeps a live pilot blocked.

### F3 Catch a silent quality drop

1. **Shadow first.** After the safe AI-14 deployment, run AI beside the existing manual workflow in read-only shadow mode. Reviewers decide independently. AI does not influence them, write to the workflow, notify customers or trigger actions. Compare outcomes on the same permitted tasks. At AI-9 define the quality measure, sample window, threshold, alert recipient and stop rule before the comparison.
2. **Test a quiet failure.** Use the isolated drill prepared at AI-13 on approved or synthetic examples only. For example, introduce a controlled label-mapping error that still returns valid responses. Show healthy uptime and successful requests while decision accuracy falls or serious misses rise. Capture the quality alert, not just a service alarm.
3. **Prove recovery.** Have the designated owner pause AI, roll back the affected version or disable it and verify that the manual workflow continues correctly. Record the timeline, cause, corrective action and criteria for resuming: retest safety, restore quality against the agreed threshold in shadow and obtain a fresh human decision. [Record F3](EVIDENCE-LOG.md#f3-shadow-and-recovery).

**AI-15 pilot decision:** only consider a small, time-bounded pilot after F3, all 20 case runs, every applicable safety check, verified live inference, a real-model comparison meeting the agreed value criteria, and explicit owner approval. Define users, permitted tasks and stop conditions. Require fresh human approval of each consequential action. Never allow unattended consequential changes. If any evidence is missing or a threshold is missed, stay manual and revise or stop. A reasoned stop is a valid learning result, not a live pass.

**First handoff:** give an independent operator the runbook and observe them recover the service. Record a 15-minute walkthrough and 15-minute technical Q&A, the adoption owner, training plan, next review, decision log, reusable integration component and a short field memo. Record what actually ran: simulation, limited pilot or the manual workflow with AI off. A handoff does not authorize expansion.

### F4 Transfer the same solution

This is the **required final field test**, after the first handoff. Adapt the same solution for another team or customer whose workflow, data or permissions differ. For example, reuse the ticket connector but change who may approve an escalation. Identify the reusable component, the local change and the reason not to fork the product.

**Before any second rollout**, agree on Team B’s eligible work, definition of a correct outcome, repeat-use rule, comparison window, safety and value thresholds and stop conditions. Measure Team B’s own manual baseline on comparable work, not Team A’s results. Rerun regression tests for both teams, tenant isolation, access and revocation tests, reconciliation and rollback. Repeat shadow and pilot safeguards for any AI use. Obtain separate approval for a limited trial. Arrange an independent handoff and watch the receiving operator run and recover the workflow without the builder.

**Measure actual use.** Compare returning users, repeat-use tasks as a share of eligible volume, task time, errors, reviewer effort and operating cost per correct outcome against Team B’s baseline. Record the counts, units, cost basis and uncertainty. Explain the business impact, including any extra work or harm. A demo, training attendance or a successful installation is not adoption. [Record F4](EVIDENCE-LOG.md#f4-second-team-field-test).

**Decide: expand, revise or stop.** Expand only after independent handoff, verified real use and all agreed safety and value checks. A documented negative result can justify stopping. If the second customer is simulated, practice the adaptation and handoff, label the exercise and leave real use and business impact pending. Do not claim real adoption, authorize expansion or mark the live field test passed.

## Stage 4. Keep depth moving alongside delivery

This track starts after P12, not after F4. Neither the 36 problems nor optional deeper study blocks product release. Neither substitutes for F1–F4.

After CS50x, use [the practice sequence](algorithm-practice.csv) alongside the app. Preserve the initial 24 and later 12 as sets, not their legacy order. Pull forward NeetCode Advanced Arrays 1–4 and Backtracking 1, including a separate prefix-product example. Learn the data structure and invariant before solving. Attempt independently, test edge cases, give time and space arguments and solve a fresh variant. Use the original review-day reminders as prompts; schedule genuine cold redos on days 7, 14 and 30 after the solve. Carry late reviews forward. Never count future reviews as completed.

For deeper algorithm study, first check Python and discrete mathematics with [MIT’s diagnostic](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/syllabus/). Work on the actual weak area, not another full playlist. Distinguish a mixed registry label from evidence of a technique. If you want monotonic stacks or scheduling, use the relevant optional problems as additional transfer tests.

For design, write decisions as the product changes: estimate request volume and storage from explicit assumptions; show where consistency is required; choose a schema, ordering and queue strategy; explain the cost of caching; test slow dependencies and replay; plan a safe migration and restore. Keep a reusable domain vocabulary and minimal aggregate boundaries early. Read deeper replication, partitioning and consistency material later. Full DDD, advanced React, bonus interviews, animation, the CSS archive and additional tutorial projects are optional depth. For a data-science-heavy target, create a separate ML track rather than treating agent development as equivalent to fine-tuning or model serving.

**Suggested allocation after CS50x, not a forecast:** 10–13 focused hours on product, field checks and user feedback, 3–4 on algorithms and design, 2–3 on review and targeted reading, within the 15–20-hour weekly budget. Reduce work in progress when the job is busy. Protect testing, recovery and review. Use the [evidence log](EVIDENCE-LOG.md) to plan from actual work; ignore any universal video multiplier.
