# Customer Discovery → Technical Deployment Brief (Reusable Template)

> This template is for the optional FDE capstone. Never invent customer meetings or business improvements. Record whether evidence came from real users (with permission), local simulation, or hypothetical scenarios.

## 1. Customer problem
- Customer / consenting reviewer / simulated persona:
- Workflow today (screenshots or anonymized process description):
- Who is affected and what happens when the workflow fails?
- Sources and data classifications:
- Constraints (policy, identity, budget, latency, deployment, geography):

## 2. Value hypothesis and baseline
- Desired outcome and acceptance owner:
- Baseline metric + unit + data provenance:
- Candidate success metric + unit + target justified by stakeholder:
- What would make us stop building?

## 3. 1-page technical design
- End-to-end event/data flow:
- System boundaries and third-party dependencies:
- Auth model and tenant isolation:
- LLM provider/structured-output schema and failure behavior:
- Tool approval and audit log:
- Privacy, security and operational risks:

## 4. Scope, sequencing and ownership
| Milestone | Value unlocked | Acceptance test | Owner | Dependency | Go/no-go |
|---|---|---|---|---|---|
| Baseline | Know the problem | Review validated | | | |
| Prototype | Validate useful workflow | Demo passes | | | |
| Pilot | Test under scoped usage | Eval and permission checks | | | |
| Launch/handoff | Operational ownership | Runbook and rollback verified | | | |

## 5. Evaluation evidence
- Test fixture counts, provenance and sampling caveats:
- Baseline vs updated behavior:
- Correctness/quality metrics with numerator and denominator:
- Latency distribution and estimated cost:
- Failed cases, regressions and remediation:

## 6. Adoption and feedback
- Who reviews, approves and corrects AI outputs?
- How is user feedback collected?
- What is the rollout/training plan?
- What was learned that should become a reusable pattern or product improvement?

## 7. Final communication
- 5-slide or 10-minute stakeholder briefing:
- Technical architecture README:
- Incident/rollback contacts:
- Demo link and what is synthetic vs real:
- Open risks, limitations and next milestone:
