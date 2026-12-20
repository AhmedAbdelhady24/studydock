# Optional AI / Forward Deployed Engineer — Six-Week Study Tracker (V3)

> **This is a separately importable elective, not a requirement for the 45-week Product Engineer core.** Existing AI/FDE task IDs are unchanged. New evidence checkpoints are `required=false` and should be completed within existing labs, not as additional weekly hours.

**Chronology:** The legacy titles call these **Weeks 34–39** because the elective originally followed a 33-week core. In the current CS50x-first program, they come **after Week 45**—chronological Weeks **46–51** (or Weeks 48–53 if the CS50x buffer is used). The CSV intentionally retains its original 1–6 `week_number` and all original `week_id` values; do not renumber them.

**Career target:** [OpenAI — Forward Deployed Engineer, UAE](https://openai.com/careers/forward-deployed-engineer-uae-abu-dhabi-uae/). The role combines customer discovery, multi-workstream technical delivery, full-stack contributions, LLM deployment, adoption, sound judgment, and turning field learnings into reusable patterns. The course does not guarantee eligibility, and a local simulation cannot substitute for five-plus years of relevant work.

**Single case study:** Build an enterprise-ready workflow around FeedbackHub (e.g., permission-aware feedback ingestion → structured AI triage → source-backed retrieval → reviewed action → evaluation → handoff). Keep personal data out of examples unless users explicitly consent. Where real customer evidence is unavailable, label demos and metrics **synthetic**.

**Time constraint:** Preserve a 16-hour allocation per week as a **planning estimate**, not a measured guarantee; see `../audits/fde_weekly_estimated_workload.csv`. New tasks are expected to reuse the original coding, quality and design slots. If they don't fit, cut scope rather than overrun.

**Purchases:** No new paid courses. Open-source documentation and existing courses are sufficient. A hosted model API could incur **usage charges**; a local/mock provider may be used for exercises. Do not confuse API expenses with course purchases.

## Week 34 — Python for integration work
**StudyDock week 1/6** • **16-hour target**

**Learning focus:** Python functions, exceptions, libraries, unit tests and file I/O; CSV, JSON and validation.

**Primary resource:** Harvard CS50P (selected).

- [ ] Study CS50P Weeks 0 and 3–6 selectively; skim basics already mastered in TypeScript ([Reference](https://cs50.harvard.edu/python/))
- [ ] Build a Python CSV/JSON importer with schema checks, deduplication and CLI errors
- [ ] Write automated tests for malformed rows, bad encodings and idempotent reruns
- [ ] Solve 2 distinct algorithm problems in TypeScript or Python, recording patterns and complexity
- [ ] Use adapter boundaries and an explicit validation layer between input and domain data
- [ ] Record independent code evidence, tests and lessons learned
- [ ] Exit: importer passes fresh-file tests and invalid inputs fail safely


### FDE role evidence (V3, optional tasks within existing practice time)

- [ ] **Write a customer workflow discovery brief** — Choose one consenting real user or clearly fictional enterprise persona. Document current workflow, stakeholders, input formats, constraints, value hypothesis and two measurable outcomes. Keep customer notes anonymized; label simulated evidence as simulated.
- [ ] **Define the permissions and data-handling boundary** — Draw the data flow and list permitted data, disallowed sensitive inputs, retention/deletion needs, tenant boundaries, and who approves write actions. Create a risk register of at least five risks, each with an owner or mitigation.
- [ ] **Establish a reproducible non-AI baseline** — Run a manual/rule-based version of the workflow on a small sanitized fixture set. Record baseline elapsed time, correction rate and failure modes; do not report synthetic results as real customer outcomes.

*Evidence paths and review status:* `../audits/fde_evidence_tracker.csv`. These are not a second project and do not increase the 16-hour target.

**Evidence:** link to code/tests, 2 DSA problem IDs, design note, and what failed before it worked.


## Week 35 — Enterprise APIs, identity and webhooks
**StudyDock week 2/6** • **16-hour target**

**Learning focus:** OAuth fundamentals, API rate limits, retries, webhook signatures, idempotency and mapping.

**Primary resource:** Official OAuth/webhook/API references.

- [ ] Study official OAuth, webhook-signature, pagination and retry docs; no new full video course ([Reference](https://oauth.net/2/))
- [ ] Build an authenticated integration adapter with pagination and schema mapping
- [ ] Implement signed webhooks, idempotency keys, retries/backoff and replay tests
- [ ] Solve 2 distinct problems, one involving maps/sets or deduplication
- [ ] Explain Adapter vs Facade; draw the failure modes and retry state machine
- [ ] Demonstrate permission-scoped tokens, log redaction and integration tests
- [ ] Exit: replayed webhook does not duplicate state and invalid signatures are denied


### FDE role evidence (V3, optional tasks within existing practice time)

- [ ] **Write a scoped technical deployment plan** — Specify integration entry points, OAuth scopes, owners, dependencies, staged milestones, go/no-go checks, rollback path, and a scope-versus-speed-versus-quality decision record.
- [ ] **Prove least-privilege and integration replay safety** — Add tests for expired/revoked tokens, mismatched tenant, missing webhook signature, duplicate delivery, pagination boundary and rate limits. Log sanitized request IDs; never commit credentials.
- [ ] **Demo customer workflow from trigger to stored result** — Show an end-to-end trace using synthetic or authorized test data. Publish an integration contract and note precisely what is simulated versus integrated with a real provider.

*Evidence paths and review status:* `../audits/fde_evidence_tracker.csv`. These are not a second project and do not increase the 16-hour target.

**Evidence:** link to code/tests, 2 DSA problem IDs, design note, and what failed before it worked.


## Week 36 — Structured AI output in a real product
**StudyDock week 3/6** • **16-hour target**

**Learning focus:** Typed generative API calls, Zod parsing, structured output, privacy and human review.

**Primary resource:** AIHero AI SDK v6 Crash Course.

- [ ] Study AI SDK v6 Crash Course selectively; follow current generateText + Output.object structured-output API ([Reference](https://ai-sdk.dev/docs/ai-sdk-core/generating-structured-data))
- [ ] Add human-confirmed category/urgency suggestion to FeedbackHub or a focused isolated integration
- [ ] Create fixtures for invalid output, model failure, timeouts and cost/latency logs
- [ ] Solve 2 distinct timed problems and explain complexity
- [ ] Model requested/pending/accepted/rejected AI suggestions with a discriminated union
- [ ] Never auto-apply output; verify schema and allow user correction
- [ ] Exit: AI feature works with human override, fallback and tests


### FDE role evidence (V3, optional tasks within existing practice time)

- [ ] **Create a fixed labeled AI evaluation dataset** — Prepare at least 20 representative, non-sensitive example inputs for triage, urgency and abstention; annotate expected acceptable outputs and error categories. Separate the evaluation dataset from demo prompts.
- [ ] **Measure reliability, latency and operating cost** — Run repeatable structured-output and timeout tests. Capture schema validity, human override, task accuracy on the labeled cases, latency distribution, and estimated per-case cost. Report sample sizes and failures; no invented success rates.
- [ ] **Run a stakeholder prototype review** — Give a 10-minute guided walkthrough showing prediction, explanations, limitations and human override. Collect feedback from a consenting reviewer or label it a self-review; record two prioritization decisions.

*Evidence paths and review status:* `../audits/fde_evidence_tracker.csv`. These are not a second project and do not increase the 16-hour target.

**Evidence:** link to code/tests, 2 DSA problem IDs, design note, and what failed before it worked.


## Week 37 — LLM Engineer: model access and retrieval
**StudyDock week 4/6** • **16-hour target**

**Learning focus:** Token/context budgets, retrieval, embeddings, citations, chunking, access control.

**Primary resource:** Maxime Labonne LLM Engineer (selected topics).

- [ ] Read LLM Engineer sections Running LLMs, Vector Storage and RAG (not LLM Scientist) ([Reference](https://github.com/mlabonne/llm-course))
- [ ] Build a small permission-aware retrieval corpus and query path with source provenance
- [ ] Compare lexical-only vs vector/hybrid retrieval using a fixed small evaluation set
- [ ] Solve 2 distinct problems, one involving graphs or priority queues
- [ ] Explain repository interfaces, tenant isolation and separation of retrieval from generation
- [ ] Record failure examples; block retrieval across tenants/users
- [ ] Exit: correct source documents returned and permissions are verified


### FDE role evidence (V3, optional tasks within existing practice time)

- [ ] **Implement a tenant-aware retrieval authorization policy** — Enforce authorization before returning retrieved documents. Document authorization decisions and implement tests that cross-tenant and revoked-access queries yield no unauthorized context.
- [ ] **Evaluate retrieval separately from generation** — Use a small labeled query set to measure relevant-source retrieval, incorrect citations and permission filtering. Capture failure examples, provenance and a clear no-answer behavior.
- [ ] **Demonstrate verifiable source-backed results** — Show the end-to-end retrieval path, source attribution and access-denied behavior. Preserve test logs with sanitized IDs; document when lexical search is preferred to vector search.

*Evidence paths and review status:* `../audits/fde_evidence_tracker.csv`. These are not a second project and do not increase the 16-hour target.

**Evidence:** link to code/tests, 2 DSA problem IDs, design note, and what failed before it worked.


## Week 38 — Agents, tools and evaluation
**StudyDock week 5/6** • **16-hour target**

**Learning focus:** Tool execution, approval gates, prompt injection defense, offline evaluations, tracing.

**Primary resource:** Maxime Labonne LLM Engineer + evaluation docs.

- [ ] Read LLM Engineer sections Agents and Security; revisit Harness Engineering L09–L14 as needed ([Reference](https://github.com/mlabonne/llm-course))
- [ ] Implement one reversible read-only tool and one gated write action requiring explicit confirmation
- [ ] Build a repeatable evaluation set and report task success, latency and cost
- [ ] Solve 2 distinct timed problems
- [ ] Compare safe tool interface, approval boundary, least privilege and state machines
- [ ] Test prompt injection, failed tools, revoked permissions and partial completion
- [ ] Exit: tool calls auditable, gated and evaluation results reproducible


### FDE role evidence (V3, optional tasks within existing practice time)

- [ ] **Run adversarial and failure-injection drills** — Test prompt injection embedded in retrieved content, unsafe tool parameters, provider timeout, quota exhaustion, malformed tool output and partial failure. Record expected refusal/fallback, observed behavior and fixes.
- [ ] **Make all consequential AI actions explicitly gated** — Apply typed tool contracts, user confirmation for writes, idempotency keys, least-privilege scopes and per-action audit records. Test rejection, cancellation, retries and revoked privileges.
- [ ] **Extract a reusable deployment building block** — Turn one proven pattern into a small reusable module or runbook (e.g., schema-validated LLM call, webhook verifier, or evaluation harness) with interface tests and documented limitations.

*Evidence paths and review status:* `../audits/fde_evidence_tracker.csv`. These are not a second project and do not increase the 16-hour target.

**Evidence:** link to code/tests, 2 DSA problem IDs, design note, and what failed before it worked.


## Week 39 — Deployment and customer-ready handoff
**StudyDock week 6/6** • **16-hour target**

**Learning focus:** Deployment, monitoring, handoff docs, uptime, AI output quality, privacy and observability.

**Primary resource:** Maxime Labonne LLM Engineer + chosen AIHero capstone.

- [ ] Read LLM Engineer Deployment and Inference Optimization sections. Choose AIHero DeepSearch OR Personal Assistant as a reference, not both. ([Reference](https://github.com/mlabonne/llm-course))
- [ ] Ship a scoped demo or capstone with realistic input data and runbook
- [ ] Create a customer-facing walkthrough and architecture/limitations note
- [ ] Solve 2 distinct problems; do a mock coding explanation
- [ ] Defend architecture choices in a 30-minute review: permissions, quality, cost, latency and scale
- [ ] Run full E2E tests and capture measurements; document known limitations
- [ ] Exit: end-to-end demo reproducible from clean checkout and explanations backed by evidence


### FDE role evidence (V3, optional tasks within existing practice time)

- [ ] **Prepare an operations and incident handoff** — Write deployment and rollback runbooks, alerts, error budget assumptions, cost caps, privacy controls, support ownership and a failure-response drill. Provide test evidence rather than claiming production uptime.
- [ ] **Present a measurable customer-delivery case study** — Build a concise case study: problem, discovery, baseline, architecture, prototype, security, evaluation, deployment, adoption plan and measured results. Separate real customer measurements from synthetic demonstration numbers.
- [ ] **Conduct an FDE-style technical and customer review** — Present a 15-minute customer demo plus 15-minute technical Q&A. Defend API/integration boundaries, security, evaluation, cost/latency, rollout decisions and reusable product feedback. Record gaps and next actions.

*Evidence paths and review status:* `../audits/fde_evidence_tracker.csv`. These are not a second project and do not increase the 16-hour target.

**Evidence:** link to code/tests, 2 DSA problem IDs, design note, and what failed before it worked.


## Exit gate

Finish only when the Week 39 capstone demonstrates a real integration with correct permissions, tests, an evaluation set, deployed behavior or reproducible local demo, and a clear explanation of operational tradeoffs.

## Deferred resources

- **Andrew Ng Machine Learning Specialization:** defer unless your career direction changes toward ML/model engineering.
- **AIHero DeepSearch vs AI Personal Assistant:** select at most one capstone; they are alternative examples, not two required courses.
- **CS50P:** finish only selected Python lectures relevant to ingestion and integration, not a redundant full introductory programming sequence.


## V4 — Claude Academy optional overlay (integrated into StudyDock CSV)

**Import status:** Ten new `required=false` task rows and eight optional resource goals are present in the adjacent V4 CSVs. All 60 V3 FDE task IDs, completion defaults, required flags and descriptions are unchanged. These options replace overlapping study time; they are not ten extra full courses. The 45-week main roadmap is untouched.

Seven resources are public **courses** and one is a brief public **tutorial**. The screenshot presents 11 total path entries, including three marked partner-only. The latest verified public catalog is at https://academy.claude.com/courses (the legacy Skilljar site may have moved). See `ANTHROPIC_CLAUDE_ACADEMY_V4.md` for source links and access notes.

### Elective Week 1 — Selective public resources and alternatives

- [ ] **Optional: AI capabilities and limitations (selected)** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w01-anthropic-v4-ai-capabilities`)* — Review failure modes, uncertainty, context limits and evaluation blind spots. Add 3 concrete risks to the existing customer discovery brief. Substitute for generic AI reading; full 3.5h course is NOT required. Suggested engagement: 30–45 min selected. Source: https://academy.claude.com/courses/ai-capabilities-and-limitations. This is OPTIONAL and replaces overlapping reading; do not add to the 16-hour/week estimate or treat the entire course as required.
- [ ] **Optional: AI Fluency for builders (selected)** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w01-anthropic-v4-ai-fluency-builders`)* — Study delegation, discernment, diligence and ownership of AI-assisted decisions; write 3 acceptance checks for the customer pilot. Substitute for broad AI introductory material; full 3h course is NOT required. Suggested engagement: 45–60 min selected. Source: https://academy.claude.com/courses/ai-fluency-for-builders. This is OPTIONAL and replaces overlapping reading; do not add to the 16-hour/week estimate or treat the entire course as required.

### Elective Week 2 — Selective public resources and alternatives

- [ ] **Optional: Claude Platform 101 (targeted)** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w02-anthropic-v4-claude-platform-101`)* — Explore API authentication, request lifecycle, tool/API boundaries and error handling; compare Anthropic with your chosen provider and document one portability decision. Do not rebuild FeedbackHub around Claude. Suggested engagement: 45–60 min selected. Source: https://academy.claude.com/courses/claude-platform-101. This is OPTIONAL and replaces overlapping reading; do not add to the 16-hour/week estimate or treat the entire course as required.
- [ ] **Optional: Choosing the right Claude model (short tutorial)** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w02-anthropic-v4-model-choice`)* — Read the current model selection tutorial; write a 4-column decision trade-off for quality, latency, cost and privacy. Include local/mock fallback. This public tutorial substitutes for partner-only Model Foundations. Suggested engagement: ~7–10 min. Source: https://academy.claude.com/tutorials/choosing-the-right-claude-model. This is OPTIONAL and replaces overlapping reading; do not add to the 16-hour/week estimate or treat the entire course as required.

### Elective Week 3 — Selective public resources and alternatives

- [ ] **Optional: Claude Code 101 (gap-only)** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w03-anthropic-v4-claude-code-101`)* — Select unfamiliar lessons on context, plan-mode, permissions and review. If these are already practiced in your existing agent workflow, mark as intentionally skipped; do not count skipped work as completed. Suggested engagement: 20–45 min selected. Source: https://academy.claude.com/courses/claude-code-101. This is OPTIONAL and replaces overlapping reading; do not add to the 16-hour/week estimate or treat the entire course as required.
- [ ] **Optional: Claude Code in action (verification)** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w03-anthropic-v4-claude-code-in-action`)* — Focus on verification gates, safe autonomous runs, permission boundaries, skills and hooks. Apply one lesson to the existing CI/evaluation harness. Prefer this or Claude Code 101, not both by default. Suggested engagement: 30–60 min selected. Source: https://academy.claude.com/courses/claude-code-in-action. This is OPTIONAL and replaces overlapping reading; do not add to the 16-hour/week estimate or treat the entire course as required.

### Elective Week 4 — Selective public resources and alternatives

- [ ] **Optional: Introduction to MCP (selected)** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w04-anthropic-v4-intro-mcp`)* — Study MCP tools, resources and prompts; extend existing safe integration architecture with a read-only permission-checked interface. No separate new capstone; avoid provider credential requirements using local fixtures. Suggested engagement: 30–60 min selected. Source: https://academy.claude.com/courses/introduction-to-model-context-protocol. This is OPTIONAL and replaces overlapping reading; do not add to the 16-hour/week estimate or treat the entire course as required.
- [ ] **Optional: Introduction to agent skills** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w04-anthropic-v4-agent-skills`)* — Study versioned SKILL.md instructions and their difference from tools/MCP/hooks. Add a tested, vendor-neutral runbook or minimal skill for your existing eval harness. Replace redundant Harness Engineering reading. Suggested engagement: 30–60 min selected. Source: https://academy.claude.com/courses/introduction-to-agent-skills. This is OPTIONAL and replaces overlapping reading; do not add to the 16-hour/week estimate or treat the entire course as required.

### Elective Week 5 — Selective public resources and alternatives

- [ ] **Optional: Pilot delivery methodology (public alternative)** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w05-anthropic-v4-delivery-methodology-alternative`)* — Partner Academy Delivery Methodology is not publicly accessible per the provided FDE graphic. Using the existing customer deployment brief and pilot code, define a 3-stage rollout: discovery/prototype → gated pilot → go/no-go; include owners, scope freezes, risks, success criteria and sign-off. Optional, replaces other planning documentation; no partner enrollment or new paid course.

### Elective Week 6 — Selective public resources and alternatives

- [ ] **Optional: Enterprise adoption plan (public alternative)** *(optional; StudyDock task `product-engineer-ai-fde-optional-6-week-w06-anthropic-v4-enterprise-adoption-alternative`)* — Partner Academy Driving enterprise adoption of Claude is restricted per the provided graphic. Prepare an enterprise pilot adoption plan: champion map, training, usage/quality signals, onboarding material, feedback channel, governance/rollback and 30-day review. Reuse the existing capstone handoff; synthetic evidence must be labeled. Optional, not a real-customer claim.

**Evidence rule:** Check a task only when you actually complete its described selective work or deliverable. If a course is redundant, intentionally skip it and leave unchecked; do not misrepresent it as completed. CS50x academic-honesty conditions remain unaffected.
