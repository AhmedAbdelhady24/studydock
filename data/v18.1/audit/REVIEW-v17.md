# v17 independent audit

**Decision: reject v17 as a ready-to-run plan. Keep its CS50x commitment, application goal and emphasis on evaluation. Replace the completion rules.** A learner could satisfy the stated Stage 2 gate with a guided deployment, then demonstrate passing mocks on AWS without a dependable route to an actual model. Neither shows they can solve an unfamiliar customer problem.

## Answers that change the plan

**Is Stage 2 enough for “good full-stack”?** It covers enough subject areas to build a serious application. The gate is too weak to prove competence. It does not force an independent change across UI, API and database, verify a revoked user cannot see data, recover a migration, or transfer operations to another person. The test should be: release a manual workflow, accept an unexpected user request, change it safely, diagnose a failure, recover it and explain the trade-offs. See Y P21–30, P34–36 and the [employer evidence](EMPLOYERS.md).

**TypeScript or Python? Both, asymmetrically.** Use TypeScript to ship the React/Nest product, own authorization and writes, and expose typed tools. Give Python a tested importer, evaluation runner and a real service or worker boundary. Six employers explicitly seek Python strength or proficiency; three more accept it among alternatives or prefer it. Do not equate that with nine strict mandates. A single Python script undershoots several targets; two full-stack implementations waste time. The distinction by role is in [EMPLOYERS](EMPLOYERS.md).

**What moves forward?** Advance the five relevant Advanced clips (Arrays 1–4 and Backtracking 1), a short explicit prefix/suffix product treatment, a domain glossary, aggregate boundaries, Adapter, Strategy and State, and partial-failure semantics. Use minimum component styling, simple layout and performance diagnosis as needed. Keep complete DDD, React interviews, RSC, the CSS archive and speculative distributed complexity later. Y P24, P26, P31–34 and P §3.3 explain why the current split is not self-contained.

**Are the gates wise?** Keep a strict CS50x-only block. After that, gate capabilities and risk rather than watching. Start discovery before the app. Add AI only after a manual baseline, a safe deployed workflow and verified permissions. Let the independent algorithms and system-design track continue throughout. Distinguish readiness for a supervised pilot from technical or commercial production history. The [revised sequence](../roadmap/ROADMAP-v18.1.md) and [line-of-change register](../roadmap/DIFF-v17-to-v18.md) implement that recommendation.

## Read these results first

- **The denominator is wrong.** The seven v16 families contain 113.2597 measured hours, not the 118.4 entered in G. The NeetCode arithmetic is consistent with counting System Design twice. The exact underlying reason for the input value cannot be proven. The issue is separate from the 9.66585× estimate. [Hours and calculations](HOURS.md).
- **The backend cut is wrong.** Nest 69–71 is API E2E, not MongoDB. 13–15 do not appear in the catalog. The URL shortener is Tomray project 3, not 2. File 57 is a session lesson inside a dropped authentication setup. [Tomray’s project outline](https://www.tomray.dev/nestjs-course).
- **The AI resource changed.** The [v6 workshop author](https://www.aihero.dev/workshops/ai-sdk-v6-crash-course) says the course and its evaluation tool are deprecated. The [v7 course](https://vercel.com/academy/ai-sdk) teaches a classification exercise that matches the actual first task. [Course decisions](COURSES.md).
- **AWS is a partial fix.** [New customers cannot start with App Runner](https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html); existing customers can continue. [ECS Express Mode](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-overview.html) deploys a container. A separate, reachable inference path, persistence, limits and recovery still need proof.

## Evidence key

The primary documents are those supplied on 19 December 2026. **P** = `PROPOSAL.md` by section, **Y** = `roadmap-v16.proposed.yaml` by phase and field, **G** = `build_v16_proposal.py` by line and definition, **A** = `_algorithms_table.md`, **C** = `eval_starter_20.proposed.csv` by case. These are from `v16-roadmap-proposal (1).zip`. The `current-plan` material is v15 and its phase numbers are twelve below the v16 equivalents for P13–36. **W** = `V5_51_WEEK_WORKLOAD_MODEL_AUDITOR_ESTIMATE.csv` by chronological week. **Capstone** = `FDE_ENTERPRISE_DELIVERY_CAPSTONE.md`. **Registry** = `named_dsa_problem_registry.csv`.

**V** = `full_video_catalog.csv`, **F** = `course_summary.csv` from `learning-roadmap-audit-2026-12-18.zip`. File numbers are local filename prefixes within each course and folder, not public website lesson numbers. V rows count the header as row one. The [full per-file crosswalk](catalog-crosswalk.csv) includes exact source rows for all affected selections. The [phase crosswalk](phase-crosswalk.csv) distinguishes original assignments from new proposals. Public source keys resolve in the [source register](sources.csv). P followed by a number is a proposal phase, not a calendar deadline.

## The seven original allegations, checked

| Allegation | Verdict and evidence | What to change |
|---|---|---|
| AI-1 assumes prior TS/Nest. | Confirmed. P §3.3 AI-1 also assumes LLM-backend experience in P1–3. Conventional TS starts P14 and Nest in P15. | Do not require old experience. Introduce the TS runtime, schemas, model basics and failure handling first. |
| Tomray course labels are wrong. | Confirmed for P22/P29, with a related P30 mislabel: file 38 is testing. P28 actually does use project 4’s uploads/storage; not every label is wrong. V rows 1962–2021. | Use the project groupings in HOURS and keep tests with a runnable project. |
| CS50P is both included and excluded. | Confirmed. P §3.3 AI-3, Y AI-3 sources vs P §7a and Y optional references. | Explicit targeted refresher only; no second full intro. |
| Playwright is taught nowhere. | Confirmed only for assigned v16 coverage. Y P35–36 requires ten clean runs. V Testing 26–27 and the dedicated course exist; the older V5 plan explicitly includes it in core week 25. | Teach actual browser tests before requiring evidence, not an AI-driven browser workflow first. |
| P28 has no security lesson. | Narrowly confirmed. Y P28 has a security-relevant upload check but no named security lesson. V Tomray 19 is earlier, in P22. | Require an explicit defensive syllabus, access tests and log privacy before retrieval or public use. |
| 113.3 vs 118.4 hours. | Confirmed at one decimal from raw V. G 277–279 is a hard-coded input, not a fresh probe. | Sum known seconds only once. |
| Video ×9.67 is an estimate. | Confirmed with qualification. The likely base ratio is 9.66585, not a universal formula. P §6 already calls it an estimate and adds book and separate work. | Keep historical comparisons separate from logged effort. Never rescale every new hour by that ratio. |

## Ranked findings

Critical means a release or major decision can be unsafe or invalid. High means a likely blocked milestone, misleading plan or major rework. Medium is a narrower scope, maintainability or efficiency issue. Confidence concerns the diagnosis; the repair is a recommendation. “If inherited” matters because v17 is prose, not a new YAML file.

### Critical

**1. S3 can pass the mock tests without showing that a model works.** (high confidence)

P §§3.3, 5; C01–C20. C is a scenario register. Observed result, pass/fail and run date are blank. A default model policy is not a recorded run. AI-2 calls for eight cases before override and fault fixtures exist.

**Fix:** Create executable fixtures and assertions in feature order. Block unsafe outcomes individually. Require a separate, versioned real-model comparison before enabling AI. See the [case register](../roadmap/eval-starter-v18.1.csv).

**2. Changing the hosting label does not produce a working AI deployment.** (high confidence)

P §§3.3, 7: AI-14 leaves Qwen on a development PC. tools.md: AWS CLI absent on that machine; AWS service and paid account status unknown. [AWS1](https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html), [AWS2](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-overview.html), [AWS3](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-getting-started.html), [AWS4](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-update-full.html) confirm Express Mode requires an image and roles, not a model.

**Fix:** Keep Qwen local. For the cloud demo choose a reachable approved model with application limits. A mock deployment is infrastructure evidence only. Test database, worker, inference, fallback and real rollback.

**3. Authorization and data handling are not release gates in S2.** (high confidence)

v17 S2 asks for deploy, tests, CI and explanation. P §3.3 AI-6/8/9/10/12 and C09–11, C14, C16 require stronger controls. Y P28 tests an upload and a diagram, not isolation. [N10](https://docs.nestjs.com/security/authorization), [N11](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Session_management), [N12](https://asvs.owasp.org/).

**Fix:** Before any public release or model context: prove ownership, role and tenant checks, revocation, redaction and safe defaults. Test both a permitted request and denials. Require confirmation and an audit record for each consequential write.

### High

**4. The two AI start lines overlap. “After TypeScript” fixes only one old assumption.** (high confidence)

v17 S2 includes AI-1–3; S3 says AI-1–15. P §3.3 AI-1 assumes TS, Nest and LLM backends in P1–3. No dedicated Zod lesson title appears in V’s TS course. The new concepts are assigned later in S3.

**Fix:** Move the manual part of AI-3 into S2. Move AI-1 and AI-2 to the start of the AI track, once. Teach prompts, JSON, schemas, budgets, redaction and error handling before the first call. Do not require Nest for a standalone script.

**5. The prescribed backend cut removes the wrong tests.** (high confidence)

V Nest 1–12, 16–80 versus Y P26–28. Files 13–15 are absent; 69–71 teach API end-to-end testing. 72–73 are setup; Mongo starts explicitly at 74. [N1](https://learn.nestjs.com/p/fundamentals) lists 80 on the website, not 80 local files.

**Fix:** Use 1–12 and 16–71. Bridge providers, services and modules explicitly ([N2](https://docs.nestjs.com/providers), [N3](https://docs.nestjs.com/modules), [N4](https://docs.nestjs.com/fundamentals/custom-providers)); defer 72–80. Browser tests do not replace backend API tests.

**6. “PostgreSQL 18–28” is an incorrect curriculum boundary.** (high confidence)

V Nest 18–19 input handling, 20 setup, 21 Docker, 22 PostgreSQL, 23–28 TypeORM. Pagination, transactions, indexes and migrations are 29–32. Y P20–25 uses several out of order.

**Fix:** Teach Docker, raw SQL, constraints and transactions first. Add [B1](https://sql.holt.courses/)’s selected PostgreSQL practice. Then 22–32 with measured plans, migration and rollback checks. Count inside Nest once.

**7. Tomray is not a sequence of stand-alone clips.** (high confidence)

Y P22 and P29 transpose the URL and property projects. V Tomray 12–14 closes project 1, 15–27 is the starter, 28–39 the shortener, 40–52 property listings, 53–60 a monorepo. [N5](https://www.tomray.dev/nestjs-course) confirms the project identities.

**Fix:** Drop the old URL-shortener and upload milestones. Use one starter and port its tests, CI and deploy to the learner’s product. Project-specific tests and deploys move with their projects.

**8. Several retained lessons depend on deleted setups.** (high confidence)

V Tomray 44–46 consumes the upload from 40–43. 57 follows 54–56, including Google authentication; 36–39, 49–52 and 60 reference cut projects. 38 is E2E, not a deploy. 54 is in neither list.

**Fix:** Use [N9](https://docs.nestjs.com/security/authentication), [N10](https://docs.nestjs.com/security/authorization), [N11](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Session_management) for identity. Build a queue for the app’s importer. Use 15–21 and 23–27 for one coherent starter, replacing Prisma access. No mandatory monorepo or Next.js.

**9. The main AI-1 and AI-4 workshop is now deprecated.** (high confidence)

P §§2, 3.3 calls AIHero owned; owned_other.md cannot confirm purchase. The author’s page [I1](https://www.aihero.dev/workshops/ai-sdk-v6-crash-course) explicitly retires the v6 workshop and its eval tool. [I2](https://vercel.com/academy/ai-sdk), [I3](https://vercel.com/academy/ai-sdk.md), [I4](https://vercel.com/academy/ai-sdk/ai-sdk-dev-setup) teach v7 using a closely matched classification exercise.

**Fix:** Use the selected v7 lessons and current Node examples. Pin a compatible stack, use your own fixtures and do not inherit framework-specific server actions or an obsolete evaluation library.

**10. The inherited AI path still consumes S4 material.** (high confidence)

P §3.3 AI-5/11/12/13/14 refer to DI, Adapter, Strategy/State, failure drills and an S3 adapter. Y P32 actually assigns Nest 35–38, not factory and async 39–40. S4 parks patterns.

**Fix:** Bring interfaces, Adapter and DI before provider substitution, State/Strategy before orchestration and failures before rollout. Keep deeper patterns optional. S3 storage is not required for ECS unless the product stores objects.

**11. Full Stack Open part 12 is not a from-zero Docker prerequisite.** (high confidence)

[D1](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-containers), [D2](https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-containers/chapter-1): the Containers course assumes Node, Express and React and lists core parts 1–5. Nest 21–22 and Tomray 21 need Docker earlier. A late all-at-once Docker block creates a dependency loop.

**Fix:** Use the Docker first-party paths ([D3](https://docs.docker.com/learn/paths/get-started-with-docker-containers/), [D4](https://docs.docker.com/learn/paths/build-and-share-your-own-images/)) just in time. Keep Helsinki only as alternative practice once the prerequisites are met; do not make five more parts mandatory.

**12. The base video discrepancy is real, not a rounding issue.** (high confidence)

P §6 and G 277–318 claim 118.4 h. V plus Y coverage yields 113.2597 h M. G sums 13.51 + 7.60 + 5.15 for NeetCode. The first term matches Beginners plus Design, then Design appears again.

**Fix:** Use raw seconds, not the rounded folder summary. The excess is 5.1403 h versus exact media. The arithmetic is verified; the author’s reason for using 13.51 is inferred. See Runtime 9–11 and Assumptions 33–41.

**13. The historical workload factor is not a measurement of this learner.** (high confidence)

G capacity(), Y capacity_estimate, P §6. The likely base is (489.0 − 95.6) / 40.7 hours per video hour, plus Eloquent; other blocks are additive. progress.md has no actual hours. P already labels the estimate.

**Fix:** Retire the blanket factor. Use Hours for independent media, legacy comparators and unknowns. Log reading, exercises, build/debug and delivery separately. No percentage haircut on already focused time.

**14. S2 can certify a tutorial reproduction, not independent full-stack work.** (medium confidence)

v17 gate versus Y P21–30, P34–36 and Postings: [OpenAI](https://jobs.ashbyhq.com/openai/967f94aa-1706-4dba-ac89-bfbc2c38b688), [Via](https://job-boards.greenhouse.io/via/jobs/8726311002) and [Ataccama](https://jobs.lever.co/ataccama/cfb19203-0971-461d-87b3-dc69ad2ab867). No requirement for another user, a change after deployment, operational recovery, or a fresh-clone handoff.

**Fix:** Require a working user workflow with authentication, permissions, accessible error states, SQL migration, production monitoring, rollback and a second release responding to feedback. A passing build is necessary, not sufficient.

**15. Customer discovery comes after implementing the proposed solution.** (medium confidence)

P §3.3 AI-1/2 classify before AI-3’s fictional discovery. Capstone, Delivery sequence starts manually. Postings: [Together AI](https://job-boards.greenhouse.io/togetherai/jobs/5302781007), [Cognition](https://jobs.ashbyhq.com/cognition/8e4c141b-ca44-459d-a842-474f6e090da1), [Via](https://job-boards.greenhouse.io/via/jobs/8726311002). [J1](https://openai.com/index/forward-deployed-engineering-means/) describes production, adoption and reusable patterns.

**Fix:** Before coding, observe a consenting user or run a labeled simulation. Define a metric and stop condition. Review an early change, record a scope decision and hand off to another operator. Do not claim real adoption from synthetic data.

**16. A Python importer is too little for the Python-intensive subset of jobs.** (medium confidence)

P §3.3 AI-3 and [Z1](https://github.com/DataTalksClub/llm-zoomcamp) versus Postings: [Together AI](https://job-boards.greenhouse.io/togetherai/jobs/5302781007), [Scale AI](https://job-boards.greenhouse.io/scaleai/jobs/4694865005), [Mistral AI](https://jobs.ashbyhq.com/mistral.ai/e0061bf9-af3b-4fc4-b39c-5b9928abd184), [Jeeves](https://jobs.lever.co/tryjeeves/ded9e04e-f18e-4d4c-ae43-4b7882c6200b), [INFUSE](https://job-boards.greenhouse.io/infuse/jobs/4748268005). Python also appears as an option or preference elsewhere. No requirement for Python service ownership in v17.

**Fix:** Keep the TS product and add a tested Python package, reproducible eval CLI and one service or worker behind a typed contract. Avoid a second frontend, ORM and duplicate agent stack.

**17. CS50P is both named and excluded.** (high confidence)

P §3.3 AI-3 and Y ai_thread cite selected lessons. P §7a and Y optional_free_references say it was not added. The importer needs testing, malformed-file handling and repeatability.

**Fix:** Explicitly include targeted weeks 3–6 after CS50x, or pass their equivalent test. Do not assign all CS50P. Add a clean environment and schema checks. See [PY1](https://cs50.harvard.edu/python/), [PY2](https://cs50.harvard.edu/python/weeks/3/), [PY3](https://cs50.harvard.edu/python/weeks/4/), [PY4](https://cs50.harvard.edu/python/weeks/5/), [PY5](https://cs50.harvard.edu/python/weeks/6/), [PY6](https://realpython.com/courses/working-python-virtual-environments/).

**18. The first 24 problems are not self-contained under Beginners.** (high confidence)

A required P4, 9, 14–17, 19, 22; V NeetCode Advanced Arrays 1–4, Backtracking 1; Beginners 8, 21, 24–28, 33. Several techniques move to S4 while their exercises stay in S2.

**Fix:** Advance just those five clips. Explicitly teach prefix/suffix products; solve after the right pattern including DP before 300. See the [practice register](../roadmap/algorithm-practice.csv). Keep all 36 solves and cold revisits, separately from product release.

**19. A literal carry-over of final sign-off can block itself.** (high confidence)

P §§4–5; Y P35–36, AI-15. Rehearsal asks for all 36 problems, release tag and handoff before the final solve, release and AI-15 finish. A failed last AI step has no next step to block. v17 does not explicitly adopt these gates.

**Fix:** Rehearse a release candidate, require product safety for release, and close the AI pilot with explicit acceptance. Keep DSA mastery independent. Carry late reviews forward; do not backdate them.

**20. pass^k is not the fraction of attempts that passed.** (high confidence)

P §7a blurs “how often” and all-trial consistency. [T5](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) distinguishes pass@k (any success) from pass^k (all succeed). C18 and C19 are not individually assigned as checkpoint case IDs in P §3.3.

**Fix:** Declare k, data split, pass rubric, model and prompt first. Report per-trial results and the share of cases passing all k trials. Give token budget and attributed override their own owners. Never average away a critical failure.

**21. The retrieval additions are correctly numbered but incomplete as a sequence.** (medium confidence)

[Z1](https://github.com/DataTalksClub/llm-zoomcamp), [Z2](https://datatalks.club/docs/courses/llm-zoomcamp/curriculum/), [Z3](https://datatalks.club/docs/courses/llm-zoomcamp/whats-new/) confirm 2026 M2 vector search, M4 evaluation, M5 monitoring. M1 contains lexical RAG and tool calling. P AI-6 calls vectors stretch, while v17 adds M2. M4 includes agent trajectories before a possible working agent.

**Fix:** Prove M1 equivalents first, then compare lexical and vector on identical authorized queries. Use M4 retrieval early, agent checks later, M5 after instrumenting a live path. No second demo stack or mandatory vector rollout.

### Medium

**22. “Playwright taught nowhere” is true of assigned v16 lessons only.** (high confidence)

Y P35/36 require ten clean runs but Y courses has no dedicated Playwright. V Testing 26–27 and Playwright 1–23 exist. PRODUCT_ENGINEER_COMPLETE_ROADMAP_V5.md, core week 25, explicitly teaches it.

**Fix:** Keep the dedicated browser course after a usable page. Delay AI-related 6, 20 and 22. Start with one reliable critical workflow and keep repeated clean runs as flake evidence, not proof of coverage.

**23. “No security lesson” needs the same scope qualification.** (high confidence)

Y P28 assigns UI polish, API docs, file/storage material and algorithms. Its validation shipment is security-relevant, not an actual security syllabus. V Tomray 19 is in P22; Nest 18 and 54–55 exist elsewhere.

**Fix:** Name the controls and acceptance tests in S2. Use ASVS for defensive verification. P28 alone is insufficient; do not treat unselected external labs as measured coverage.

**24. v16 still contains stale counts and metadata.** (high confidence)

Y phase_video_count vs Y coverage: P14 66→73, P21 78→84, P28 30→23, P30 17→11. Eloquent P14 13→21 h E and P20 8→0 h E by block. P14 still says two core days; P20 still says one.

**Fix:** Recompute from the coverage and block rows, not copied index totals. Store one derived schedule. Keep the original v15 numbering and proposal numbering visibly distinct.

**25. The 20 h and 5.5 h claims have different meanings.** (high confidence)

Y eloquent_js blocks 12/14/17/19 = ch16/17/19/21. The core cut is 20 h E, not project build time. Block 14 is canvas with exercises. V Tomray listed cuts are 19 clips, 5.5016 h M.

**Fix:** Keep the book reduction but do not claim empirical time saved. The Tomray clips are deferred rather than saved if completed in S4. Do not subtract optional builds twice.

**26. The toolchain is needlessly inconsistent if earlier artifacts are copied literally.** (high confidence)

Capstone • Proposed implementation boundaries says React/Express/PostgreSQL/Drizzle. V Nest 23 is TypeORM; Tomray 22 is Prisma. V Tomray 44 teaches Bull, Y P35/36 demands BullMQ. [N7](https://docs.nestjs.com/techniques/queues) confirms distinct libraries.

**Fix:** Choose one Nest + TypeORM product, with Redis/BullMQ only for demonstrated jobs. Translate the reference evidence to it. Do not rebuild the V5 application separately.

**27. The 33 pattern claim is a registry count, not a skills test.** (high confidence)

A and Registry: 36 unique required IDs in 33 groups, first 24 span 21. Repeats are Arrays/Big-O, frequency maps and recursion/memoization, not two pointers as P §4 says. LC19 does not demonstrate DP.

**Fix:** Record actual technique, invariant, complexity, alternate solution and a fresh variant. A window, prefix sum or heap is not proof of every topic in a compound label.

**28. The proposal’s unchanged old rules conflict with the new brief.** (high confidence)

P §§2, 7, 8, 9, 12; Y meta, open_questions, P35–36 not_carried_from_v12. Old 24 vs proposed 36, old daily budget, stale CS50 exclusion, prior approval of ch18 late and four required blocks. §9 says AI-12 source unapproved though §§7/12 approve it.

**Fix:** Adopt the new brief as a proposed change, not a silent edit. Retire “all courses covered in full,” use 15–20 focused h/week, explicitly mark Mongo optional, and treat S4 as depth, not a release blocker.

**29. Book and folder labels hide real scope changes.** (high confidence)

Y P22–26, P31, P34 specify DDIA excerpts, including 8 and 11. v17 names whole chapters 3, 7, 5, 6, 9. CSS Introduction and Tomray 54 have no destination. [B8](https://www.oreilly.com/library/view/designing-data-intensive/9781491903063/), [B9](https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html) show edition risk.

**Fix:** Use topic names and the first edition for the supplied numbers. Restore the relevant failure and stream concepts. Keep CSS intro, make 54 optional, and do not count unspecified design-pattern videos.

**30. Course completion is a poor proxy for depth in system design.** (medium confidence)

V NeetCode Design 00–19 is an introduction. P35/36’s “no sequential scans” can reward the wrong plan: [B7](https://www.postgresql.org/docs/current/using-explain.html) shows sequential plans can be right. [Scale AI](https://job-boards.greenhouse.io/scaleai/jobs/4694865005) and [Via](https://job-boards.greenhouse.io/via/jobs/8726311002) ask for systems judgment.

**Fix:** Defend design, traffic, latency and data-consistency choices, capture a plan on representative data, and rehearse a dependency failure. Assess query performance and correctness, not a blanket ban on a scan.

## Where the schedule still breaks

These are dependencies, not reasons to repeat whole courses. Within a stage, v17 does not give a detailed timetable. A collision is conditional if the old phase order or checkpoint is copied, not proof the learner must follow a particular unintended order. The workbook’s Phases sheet audits every original phase, including matching ones. The old `lesson_index_conflicts` contains 25 entries across 12 phases. P32 still points Design 18 at P30 after the foundation move placed it in P21. Schedule from coverage, not those copied summaries.

**CS50x.** The V5 tracker, P11 milestone (line 197), asks for a working slice while the proposal asks for scope only. Keep the course completion contract intact. The optional personal working slice is useful risk reduction, not a separate Harvard requirement. P6 is official Week 5. P7 would be the earliest eligible extra work under a lower-bound rule, but the stricter CS50x-only rule and S2 placement together point to after P12.

**Old handoff.** Y P35/36 is not silently imported. Retain recovery, evidenced decisions, real tests, a clean launch and independent defense. Treat P35 as a rehearsal, not proof that P36’s release tag, final algorithm and AI-15 have already happened. A failed final AI test must bar AI activation even if there is no next AI step. Under the old +2/+6/+12 rule, 20 of the 108 revisit slots fall outside P36. Use later actual dates, not a same-day declaration of retention.

**Algorithms.** The first 24 are the first rows of A, not the first 24 titles in a NeetCode course. The registry pairs unlike techniques: LC238/74, 199/210, 973/435, 560/739, 19/139 and 79/621. In particular, solving a prefix-sum problem is not solving a monotonic stack, nor is list traversal dynamic programming. Use the actual technique on each [practice row](../roadmap/algorithm-practice.csv).

**AI steps.** The full behavior of each C case is assigned in the [revised register](../roadmap/eval-starter-v18.1.csv). C09–11, C14 and C16 are marked critical by the source. Never convert their failure into a tolerable average.


| Step • old phases | Assumption or problem | First credible proof in v18 | Evidence |
|---|---|---|---|
| AI-1 • P1–3 | S2 solves language timing only if TS runs first. AI-1 itself assumes prior LLM backend work. The old course is deprecated. S3’s foundation videos would be late. | First in AI track after the manual workflow. Teach tokens, sampling, prompting, allowed labels, abstention and schema parsing. Use five examples per P, a timeout and invalid JSON. Log actual model/version. No Nest prerequisite for a script. | P §3.3; [I1](https://www.aihero.dev/workshops/ai-sdk-v6-crash-course), [I2](https://vercel.com/academy/ai-sdk), [I3](https://vercel.com/academy/ai-sdk.md), [I4](https://vercel.com/academy/ai-sdk/ai-sdk-dev-setup), [I5](https://ai-sdk.dev/docs/getting-started/nodejs), [I6](https://zod.dev/basics?id=parsing-data), [I7](https://ai-sdk.dev/docs/ai-sdk-core/generating-structured-data), [I8](https://docs.ollama.com/capabilities/structured-outputs), [I9](https://docs.ollama.com/capabilities/tool-calling), [I10](https://ai-sdk.dev/docs/migration-guides/migration-guide-7-0); [L1](https://www.3blue1brown.com/lessons/gpt/), [L2](https://www.3blue1brown.com/lessons/attention/), [L3](https://www.3blue1brown.com/lessons/dot-products/), [L4](https://www.3blue1brown.com/lessons/linear-transformations/) |
| AI-2 • P4–6 | C01–08 are not runnable input records. Scripts cannot test a real reviewer override yet. Rate limiting and invalid output need controlled fixtures, not a hope that Qwen misbehaves. | Start with labeled classification and abstention, deterministic error adapters and a fixed holdout. Complete C03–04 at AI-4 and C06–08 at AI-5. Record a meaningful result, not a policy string. | C01–08; [T5](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), [T6](https://www.deeplearning.ai/courses/evaluating-ai-agents), [T7](https://developers.openai.com/api/docs/guides/evaluation-best-practices) |
| AI-3 • P7–9 | Starts in old P7 although SQL is P8. Selected CS50P is both in and out. Waiting until after model scoring reverses discovery and baseline. | Split: discover before app implementation; after raw SQL, refresh exceptions, packages, files and pytest. Test malformed rows, duplicates, idempotent reruns and a measured manual baseline on the same permitted data. | P §7a; [PY1](https://cs50.harvard.edu/python/), [PY2](https://cs50.harvard.edu/python/weeks/3/), [PY3](https://cs50.harvard.edu/python/weeks/4/), [PY4](https://cs50.harvard.edu/python/weeks/5/), [PY5](https://cs50.harvard.edu/python/weeks/6/), [PY6](https://realpython.com/courses/working-python-virtual-environments/); Capstone |
| AI-4 • P15–16 | A union type is not an approval process. Requires a real actor, access rules, persisted lifecycle and attribution. Original P15 skeleton omits controller generation. | After the adapter and manual workflow, expose the typed suggestion via Nest. Accept, reject and correct. No data change without approval. Test persisted overrides and escalation. Include C19 now. | Y P15–16; C03–04, C19 |
| AI-5 • P20 | v16 uses a provider-neutral interface at AI-1 but formalizes it here. P20’s DI mapping does not cover all scopes; factory/async are 39–40. No token-budget test is assigned by ID. | Create the thin interface, redaction and a deterministic fake before AI-2. Complete before AI-4. Add latency, token and spend handling; bounded retries only where safe. Compare real providers only under approved limits. | V Nest 33–43; C06–08, C18 |
| AI-6 • P22–24 | P21–23 dependencies need identity, indexes, pagination, document labels and revocation. Zoomcamp module 1 is skipped. Vector is stretch in P, mandatory study in v17. Retrieval alone cannot prove C11–12. | Start keyword and citation baselines, with authorization before retrieval results reach a model. Add vectors on identical data; compare hit rate and reciprocal rank. Evaluate support/abstention separately. Keep the simplest winner. | C09–12; [Z1](https://github.com/DataTalksClub/llm-zoomcamp), [Z2](https://datatalks.club/docs/courses/llm-zoomcamp/curriculum/), [Z3](https://datatalks.club/docs/courses/llm-zoomcamp/whats-new/); [T4](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) |
| AI-7 • P25 | A pass threshold can hide a critical failure. C13–20 depend on later capabilities. A mock cannot estimate real-model reliability. | Start CI at the first commit. Add deterministic tests as features land. Each required safety failure blocks. Separately run held-out real-model trials with fixed configuration and k, record failures and cost. Verify a red-to-green change. | P §§3.3, 5; [T5](https://www.anthropic.com/research/demystifying-evals-for-ai-agents), [T7](https://developers.openai.com/api/docs/guides/evaluation-best-practices) |
| AI-8 • P26 | Needs separate knowledge of delegated auth, scoped access, pagination, webhooks, queues and idempotency. A browser session is not an integration. Tomray uses Bull, not BullMQ. | Define a contract, least privilege and revocation. Simulate duplicate delivery and worker failure. Demonstrate a single effect, recovery and trace correlation. Distinguish a faithful stub from an actual integration. | C15; [N7](https://docs.nestjs.com/techniques/queues), [N8](https://docs.bullmq.io/patterns/idempotent-jobs); [X1](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Federated_identity), [X2](https://docs.github.com/webhooks/using-webhooks/best-practices-for-using-webhooks); [A9](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) |
| AI-9 • P27 | Logging without redaction until AI-9 creates avoidable privacy risk. One PostgreSQL event table does not necessarily give distributed traces or alerts. | Start minimal redacted event IDs, budgets and versions at AI-1. Extend over HTTP, model, tools and worker. Show trace reconstruction, feedback and a useful alert. Check prompt and logs for disallowed data, not only storage. | C16–18; [Z2](https://datatalks.club/docs/courses/llm-zoomcamp/curriculum/), [Z6](https://opentelemetry.io/docs/languages/js/getting-started/nodejs/); [A10](https://sre.google/sre-book/monitoring-distributed-systems/) |
| AI-10 • P28 | P28 is not a security course. Tool fundamentals, protocol version and permissions need to precede a server. A Python example does not by itself prove a TS implementation. | Teach tool schema, client dispatch, result and errors first. Use the matching TS SDK client and server. Restrict resource access; test both permitted and denied calls and a failed read traced end to end. | P §3.3; [T1](https://academy.claude.com/courses/building-with-the-claude-api), [T2](https://academy.claude.com/courses/tool-use-with-the-messages-api), [T3](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [T9](https://ts.sdk.modelcontextprotocol.io/), [T10](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server.html); C13 |
| AI-11 • P32 | Depends on Adapter, factories and async DI, mislabeled as Nest 35–38. Assumes schema validation and timeout policy before the orchestrator. | Before the loop, validate tool inputs and outputs, log scope, budget and timeouts. Reject invalid requests before dispatch. Do not build a generic platform unless another tool needs reuse. | V Nest 35–41; [N4](https://docs.nestjs.com/fundamentals/custom-providers); [I6](https://zod.dev/basics?id=parsing-data) |
| AI-12 • P33 | Strategy and State are delayed to S4. Permission checks on initial retrieval are not enough for memory or future writes. No universal evidence that a loop is preferable. | Compare fixed flow with a bounded loop. Use a state diagram, step and token limits, cancellation and scoped expiring memory. Approval must bind exact arguments to a user and be revalidated at execution. Repeat failed-read and duplicate tests. | Y P33; [T4](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), [T5](https://www.anthropic.com/research/demystifying-evals-for-ai-agents); C11, 13–15 |
| AI-13 • P34 | P cites C06, C07, C20 for timeout, unavailability and kill switch. C07 actually specifies a rate limit. A malformed tool result is not C08’s invalid model JSON. | Integrate failure drills before enabling writes. Add explicit unavailability and malformed tool-result cases. Rehearse dropping a dependency and restoring normal service. Verify manual throughput with AI disabled. | C06–08, C20; Y P34 |
| AI-14 • P34–35 | App Runner closed to new customers, not all users. ECS Express Mode needs image and roles. S3 adapter is not a general prerequisite. AWS cannot use the developer laptop’s localhost. An alert is not a hard spend cap. | Reuse the container. Provision registry, scoped roles, secrets, database and worker; select a reachable model or clearly label a mock. Test health, a real inference, rollback, migration compatibility, cost stops and teardown. | [AWS1](https://docs.aws.amazon.com/apprunner/latest/dg/apprunner-availability-change.html), [AWS2](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-overview.html), [AWS3](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-getting-started.html), [AWS4](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-update-full.html), [AWS5](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html); tools.md • AWS |
| AI-15 • P35–36 | A fictional discovery brief and final deck of results are not customer adoption. Old core release rehearsal requires the final evidence too early. The last AI step needs a stop rule. | After AI-14, require all C01–20 assertions plus labeled real-model runs, operational sign-off, decision log, owner runbook, observed change and adoption plan. Record the 15-minute demo and 15-minute Q&A. A mock must say so. | P §§3.3, 5; Capstone; [J1](https://openai.com/index/forward-deployed-engineering-means/) |

## Could not verify


| Question | What the record supports | What would resolve it |
|---|---|---|
| Current progress and pace | progress.md finds neither completed work nor observed weekly time. An empty tracker is not proof of zero knowledge. The current brief supersedes the older unanswered preferences and daily budget. | Use the stated 15–20 focused hours. Establish a baseline with independent tasks; record actual work, blocked time and revisions before predicting finish dates. |
| Media and version fidelity | V holds metadata, not media. No independent re-probe, proof of course completeness, transcript-level instruction or current exercise files. The invalid Depth-First Delete file is in an unrelated course. The ten external inputs are missing per video-inputs/README.md. | Use the exact original player and exercise sources if lesson contents matter. Do not estimate an unknown clip or remove files simply because titles repeat. |
| Lessons not located | No local Nest 13–15. The publisher’s 80-video listing does not establish their titles, durations or license access. CSS HTML readings are not timed. No separate local Zod course is established. | Use the current authorized course outline if accessible. Otherwise teach provider/service/module concepts from the official documentation. Count only supplied seconds. |
| Scope of ambiguous items | v17 leaves “testing and deploy,” CSS Introduction, Tomray 54, the security selection, the depth interpretation of dropped projects, the exact patterns resource and some book scope unspecified. | Hours states scenario choices. Adopt the explicit selection in v18 changes. Exact time for unspecified or external work is unknown. |
| Ownership vs access | owned_other.md and tools.md do not establish active subscriptions, purchase receipts, cloud eligibility or provider accounts. The author now offers the deprecated AI workshop publicly. Local copies do not date the current course. | Check account access only when needed. Do not buy again based on a missing receipt. Pricing pages reflect displayed offers, not local taxes, currency conversion or checkout. |
| Models and cloud | tools.md shows Ollama and two Qwen tags but no selected tag, run evidence, latency, context limits or reliable tool behavior. No local AWS CLI or active provider keys observed in that snapshot does not prove no account. | Benchmark the selected tag and settings. Verify a cloud-accessible provider, budget, roles and recovery in a sandbox before a pilot. Keep mock, local and hosted evidence separate. |
| No observed outcomes | C contains test specifications, not executed assertions. Capstone is proposed. No repositories, interview evidence, customer adoption, performance, business impact, cloud deployment or real eval scores were validated. | Run the defined tests. Label simulation, consented pilot, internal use and production separately. Do not report synthetic changes as customer ROI or years of experience. |
| Vacancy freshness | Only indexed employer or employer-authorized descriptions were available. Application UI was present, not tested. No posting dates were established. Four older snapshots and a closed role were excluded from the December comparison. | Recheck each employer link when applying. Do not extrapolate a senior-skewed international sample to all roles or infer local eligibility, visa sponsorship or a hiring verdict. |
| Provider update dates | A page may list a publication date, edition, last verification or only a syllabus. U means a true revision, price or duration was not published in the retrieved page. Index dates and dated folder names are not update dates. | Use Sources for verification. A published duration is a provider estimate, never local media measurement. Public material can still involve paid labs, compute or APIs. |
| Exact completion effort | W was built for a different stack; project scope, user access, AI retries, reading speed and repeat practice vary. Comparable weeks overlap. The original bundle has a workload model but no per-video catalog. | Use independent subtotal scenarios, not a grand total. Retain low, usual and difficult observations from actual work. Revisit after every shippable change. |

