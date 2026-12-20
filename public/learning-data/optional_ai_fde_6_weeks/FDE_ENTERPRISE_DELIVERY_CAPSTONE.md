# FDE Capstone: FeedbackHub Enterprise Customer-Delivery Case Study

**Status:** Proposed exercises only. No production deployment, external user interviews, metrics, or OpenAI employment eligibility is asserted. Follow the separate 6-week elective after the CS50x-first 45-week foundation.

## Scenario and guardrails

Use an enterprise feedback triage workflow as the running case. A stakeholder wants support/product messages ingested from an external source, categorized with an LLM, linked to supporting documents, optionally routed for follow-up, and tracked safely across organizations. Implement with sanitized fixtures or a consenting test user. Maintain a human decision point for any consequential write.

**Business hypothesis to validate:** This workflow may reduce manual triage time while maintaining or improving classification usefulness. Record actual baselines when available. If only simulated data exists, clearly mark any numbers as a synthetic benchmark, not business impact.

## Delivery sequence

| Optional week | Demo milestone | Technical acceptance evidence | Customer-delivery evidence |
|---|---|---|---|
| 1 (legacy 34) | Existing manual workflow and Python ingestion baseline | Schema validation, deduplication, failure tests | Discovery brief, baseline worksheet, stakeholder map |
| 2 (legacy 35) | Scoped enterprise API and signed event ingestion | OAuth scopes, signature verification, replay/idempotency tests | Delivery plan, decision log, integration contract |
| 3 (legacy 36) | Human-reviewed LLM triage prototype | Schema validation, 20 labeled eval cases, cost/latency report | Reviewer demo, corrected assumptions, scope adjustment |
| 4 (legacy 37) | Permission-aware evidence retrieval | Pre-retrieval auth, cross-tenant denial tests, source provenance | Explicit data access policy and no-answer UX |
| 5 (legacy 38) | Gated tools and reusable testing harness | Prompt-injection tests, approval/audit records, fallbacks | Reusable component or field playbook |
| 6 (legacy 39) | Deployed or reproducible end-to-end demo | E2E runs, monitoring, rollback/incident drill | Case study, handoff, adoption plan, trade-off review |

## Proposed implementation boundaries

- **Product:** Existing FeedbackHub React/Express/PostgreSQL/Drizzle app; avoid building a parallel product.
- **Integrations:** One external webhook/API or a contract-faithful local stub. Choose one actual integration only if accounts/permissions permit. Verify signatures and token scopes.
- **Inference:** Typed structured model responses with schema checks, timeouts, user correction, model failure and safe fallback. Log tokens/cost only if the provider exposes them, otherwise note the estimation method.
- **Retrieval:** Search or vector retrieval with explicit access filters **before** model context assembly. Maintain document-source IDs and authorization tests.
- **Actions:** Read-only by default; all writes require explicit approval and an auditable actor. Provide rollback or compensating action for consequential changes.
- **Evaluation:** Commit at least 20 synthetic/consented labeled cases, stable prompts/config, run script, failures and summarized metrics; use `../audits/fde_eval_case_starter_20.csv` to start.
- **Operations:** Protect secrets, redact logs, retain minimal customer data, control spend, document rollback and known limitations.

## Definition of done (FDE-specialization evidence)

- [ ] A working end-to-end scenario with tests, not a slide-only prototype
- [ ] A traceable discovery-to-deployment story, including decisions and trade-offs
- [ ] One customer workflow baseline and after-demo comparison, with exact data provenance
- [ ] An evaluation suite with documented failures and explicit human review
- [ ] Tenant/permission isolation and negative tests for integrations and tool execution
- [ ] Rollout/runbook/rollback plan, known limitations, and owner handoff
- [ ] A reusable building block and a short 'field signals' memo describing gaps and potential product improvements
- [ ] A 15-minute recorded walkthrough and 15-minute technical Q&A (mock is acceptable if labeled)

## Career calibration

The job posting asks for substantial engineering **or technical deployment** experience, production-quality code, customer engagement, LLM deployment, and travel/relocation flexibility. This portfolio demonstrates preparation but does **not** substitute for actual deployment experience. Any resume or interview claim should clearly distinguish prototypes, internal projects, real customers and measured outcomes.

**Official role source (checked 2026-11-08):** https://openai.com/careers/forward-deployed-engineer-uae-abu-dhabi-uae/
