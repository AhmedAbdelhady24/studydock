# 05 — AI/FDE Elective and Anthropic Academy Review

Retrieval date for everything below: **2026-11-20**.

## 1. Is the six-week elective enough?

**As a simulation: yes.** The existing capstone (`FDE_ENTERPRISE_DELIVERY_CAPSTONE.md`) and the 18 V3 evidence tasks (`fde_evidence_tracker.csv`) already cover: discovery brief and baseline (W1), least-privilege OAuth + signed-webhook replay safety (W2), schema-validated structured output with human override and a labelled eval set with cost/latency (W3), tenant-aware retrieval authorization with cross-tenant denial tests and separate retrieval-vs-generation evaluation (W4), adversarial/failure-injection drills, gated tools and a reusable component (W5), and an operations/incident/rollback handoff plus case study (W6). That is not a chatbot toy.

**Gaps I'd close without adding tasks:**
- **Eval size.** 20 starter cases (`fde_eval_case_starter_20.csv`) is a smoke test, not a benchmark. Keep it as the W3 starter; grow to ~50 by W5 only if time allows, and report results as "n=20/50, synthetic" with no significance claims.
- **Cost model.** The tracker asks for cost/latency but gives no method. Use: `cost ≈ cases × runs × (input_tokens × input_price + output_tokens × output_price)`; set a hard spend cap; keep a mock/local fallback so the demo never depends on paid inference. *I did not verify any provider's current prices or limits; check the pricing pages on the day you choose.*
- **Elective W1 is Python (CS50P-selected).** FeedbackHub is TypeScript and CS50x already teaches Python/Flask. Make W1's Python "gap-only" and do the ingestion baseline in whichever language the FeedbackHub integration uses.
- **Twelve unnamed DSA problems** in the elective (see `04`).

## 2. Current OpenAI FDE postings (what the evidence must be judged against)

Your matrix cites `openai.com/careers/forward-deployed-engineer-uae-abu-dhabi-uae/`. **I could not retrieve that posting.** I did retrieve current FDE/FDSWE postings (SF, NYC, Seoul, Healthcare, Legal and Software Engineer variants). Common themes:

- Own technical delivery across deployments, "first prototype to stable production"; success measured by **production adoption, measurable workflow impact, and eval-driven feedback** (FDE SF).
- **5+ years** of engineering or technical-deployment experience including customer-facing work (FDE NYC/Seoul); the Forward Deployed *Software* Engineer posting asks for **7+ years** full-stack, with customer-facing experience "highly desirable" and Postgres/MySQL.
- Production-grade frontend + backend code in Python/JavaScript or comparable; codify patterns into tools/playbooks; share field feedback.
- Specialised variants add regulated-domain requirements (e.g., PHI/HIPAA in Healthcare).
- Some postings state travel up to 50%.

Re-point `job_source` in your matrix to the postings you actually care about and record the retrieval date; don't rely on the Abu Dhabi URL.

## 3. Requirement → project task → evidence → current gap

| Requirement (posting theme) | Project task (week) | Evidence artifact | Current gap / honest limit |
|---|---|---|---|
| Discovery & scoping in ambiguity | W1 discovery brief, boundary, baseline | Discovery brief, baseline worksheet | Fictional interviews must be labelled; real stakeholder input requires a real person |
| End-to-end technical delivery | W2 deployment plan, trigger→stored-result demo | Plan, decision log, executed demo | A plan alone isn't ownership; an executed project is closer, but not a customer deployment |
| Production-grade full-stack code | FeedbackHub (core W13–33) + all elective tests | Deployed app, tests, CI | Strongest part of your evidence |
| LLM deployment & reliability | W3 structured output + eval; W5 failure drills | Schema-validated feature, eval table, override demo | Small synthetic eval; no real traffic |
| Enterprise integration & security | W2 OAuth/webhooks; W4 tenant isolation | Integration code, negative-security tests | Use stubs/sandboxes, never real customer credentials |
| Production adoption & measurable impact | W6 case study, adoption plan | Case study with provenance | **Not demonstrable from a simulation.** Label every number "synthetic" |
| Customer-facing experience (5+/7+ yrs) | — | Your real delivery history | **This is not produced by the elective.** Your prior product/technical-delivery roles are the evidence; document them truthfully on the CV |
| Reusable patterns & field signal | W5 reusable block; W6 field-signal memo | Tested adapter/eval harness, memo | Don't claim influence on any vendor's roadmap |
| Calm judgment under delivery pressure | W6 mock review & incident drill | Runbook, incident drill notes | Mock reviewers must be labelled |

**Portfolio simulation vs verified customer work:** keep two clearly separate sections on the CV/portfolio. No sentence may imply a real customer, adoption, SLA, or business metric that you did not measure.

## 4. Anthropic Academy: what I could verify

The roadmap's 11-item list comes from a screenshot (8 public, 3 partner-only). Public discoverability:

| Item (roadmap duration) | What I found | Verification status |
|---|---|---|
| AI Fluency for Builders (3 h) | Anthropic's own listing: 10 lectures, **1 hour** of video, 1 quiz | **Duration conflict** |
| Claude Platform 101 (1.5 h) | Listing: 12 lectures, **1 hr**, 1 quiz. Course page: examples are TypeScript; needs a Console account, API key and **a small prepaid credit** | **Duration conflict; costs money to do the hands-on** |
| Claude Code 101 (1.5 h) | Listing: 12 lectures, **1 hr** | **Duration conflict** |
| Introduction to MCP (1 h) | Listing: 16 lectures, 1 hr, 1 quiz (a university library entry says ten lessons, ~64 min); content is **Python SDK** | Roughly consistent; lesson count conflicts across sources |
| Introduction to agent skills (1 h) | Exists on the public catalog | Duration not verified |
| AI Capabilities and Limitations (3.5 h) | Exists on the public catalog ("introductory course about how AI works") | Duration not verified |
| Claude Code in Action (1 h) | Appears in the public listing | Duration not verified |
| Choosing the right Claude model (7 min tutorial) | URL given by the roadmap | **Not retrieved** |
| Claude Platform and Model Foundations, Delivery Methodology, Driving enterprise adoption | Partner-only per your screenshot | **Unverified**; I could not test enrollment. A partner-hosted Academy site exists and asks for registration |

Treat all durations as unverified until you open each page. All eight listed public items appear free to read; the only money I found is the Platform 101 API credit.

## 5. Minimal high-value set

You already own AIHero AI SDK v6 (provider-agnostic structured output/tools), Maxime Labonne LLM Engineer, Harness Engineering (verification, handoff, observability lectures) and use coding agents daily. Most Academy items duplicate that.

| Item | Keep? | Why |
|---|---|---|
| **Introduction to MCP (selected lessons, 30–60 min)** | **Keep (W4–5)** | The one item that adds a distinct primitive: tool/resource/prompt boundaries for the read-only, permission-checked interface in W4–W5. Content is Python; implement the idea in your stack. |
| **Choosing the right Claude model (7–10 min)** | **Keep (W2)** | Cheap input for the provider-comparison decision record, if it loads. If not, write the record from provider docs. |
| Pilot delivery methodology (public alternative task) | **Keep** | Not a course: a self-written scoping/phased-pilot plan on top of the existing deployment brief template. High FDE value. |
| Enterprise adoption plan (public alternative task) | **Keep** | Same: champion map, training, success metrics, handoff. |
| Claude Platform 101 | **Skip** (or skim read-only) | Overlaps AI SDK v6; hands-on needs prepaid credit; ask before spending. |
| Claude Code 101 / Claude Code in Action | **Skip** | You already work with agents; Harness Engineering L09–L10 covers verification gates. |
| Introduction to agent skills | **Defer** | Overlaps Harness L05–L06; only if you want a reusable skill for the eval harness. |
| AI Capabilities and Limitations / AI Fluency for Builders | **Skip** | Introductory; no incremental engineering evidence. |

That cuts the optional Academy study from roughly 4–7 h to roughly 1–2 h and removes the only paid dependency. All six skipped items can stay in the CSV as optional rows (they're `required=false`); simply don't plan to do them.

## 6. Vendor neutrality

Don't make Claude mandatory. Use a provider-agnostic SDK layer behind one adapter; run the W3/W5 evals against **two** targets (one hosted model plus a mock/local fallback, or two hosted models if you approve the spend). Compare structured-output support, tool-use support, rate limits, data-retention terms and price, but read those from the vendors' current pages at that moment; I did not verify them.

## 7. Realistic enterprise pilot deliverable (maps to existing weeks)

| Stage | Week | Deliverable |
|---|---|---|
| Discovery | 1 | Brief, stakeholder map, baseline workflow, data-handling boundary |
| Technical integration | 2 | Scoped API, OAuth scopes, signed webhooks, replay/idempotency tests |
| LLM reliability evaluation | 3 | Fixed labelled set, schema-validity/accuracy/latency/cost table, failure log |
| Human-in-the-loop controls | 3, 5 | Review UI, override, approval gates, audit actor |
| Security | 4–5 | Pre-retrieval authorization, cross-tenant denial tests, prompt-injection and tool-abuse drills |
| Deployment & rollback | 6 | Runbook, monitoring, rollback/incident drill, spend cap |
| Onboarding & adoption | 6 | Adoption plan (champions, training, success metrics, feedback loop) |
| Field lessons | 6 | Field-signal memo and reusable building block |

**Verdict for the elective:** approve as is, minus most of the V4 Academy overlay.
