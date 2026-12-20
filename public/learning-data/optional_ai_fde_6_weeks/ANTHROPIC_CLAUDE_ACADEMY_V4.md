# Claude Academy / Anthropic FDE Path — V4 Integrated Curriculum

Last verified: **20 November 2026**. Curriculum is optional, comes after the 45-week CS50x + Product Engineer core, and runs in existing elective **Weeks 1–6** (chronologically 46–51, or 48–53 if foundation buffers are used).

## Source interpretation

The user-provided graphic lists **11 FDE path entries: 8 public and 3 partner-only**. Of the eight public entries, the current Claude Academy site labels **seven courses and one short tutorial** (the model-choice item). Anthropic's public academy is at https://academy.claude.com/courses; the old `anthropic.skilljar.com` links are not the preferred entry points as of this review. Public listings were checked, but actual individual enrollment/login was not tested.

**The three restricted entries should not be purchased or treated as completion prerequisites.** Access labels are based on the infographic; the partner-path enrollment rules were not independently authenticated.

## Integrated resources

| Elective week | Public resource | Type | Reported full duration | Suggested selective engagement | Priority |
|---|---|---|---:|---|---|
| 1 | [AI capabilities and limitations](https://academy.claude.com/courses/ai-capabilities-and-limitations) | course | 210 min | 30–45 min selected | Selective |
| 1 | [AI Fluency for builders](https://academy.claude.com/courses/ai-fluency-for-builders) | course | 180 min | 45–60 min selected | Useful |
| 2 | [Claude Platform 101](https://academy.claude.com/courses/claude-platform-101) | course | 90 min | 45–60 min selected | High |
| 2 | [Choosing a Claude model for knowledge workers](https://academy.claude.com/tutorials/choosing-the-right-claude-model) | tutorial | 7 min | ~7–10 min | Useful |
| 3 | [Claude Code 101](https://academy.claude.com/courses/claude-code-101) | course | 90 min | 20–45 min selected | Skip if already fluent |
| 3 | [Claude Code in action](https://academy.claude.com/courses/claude-code-in-action) | course | 60 min | 30–60 min selected | High for verification |
| 4 | [Introduction to Model Context Protocol](https://academy.claude.com/courses/introduction-to-model-context-protocol) | course | 60 min | 30–60 min selected | High |
| 4 | [Introduction to agent skills](https://academy.claude.com/courses/introduction-to-agent-skills) | course | 60 min | 30–60 min selected | Useful |

Durations above are published/catalog or screenshot durations, **not local ffprobe measurements**. Selected engagement is a planning suggestion, not a promise that the full course fits within existing study time. Choose only what addresses a real gap.

## Partner-only equivalents (all optional)

| Partner-only resource in infographic | Week | Public, deliverable-based substitute |
|---|---:|---|
| Claude Platform and Model Foundations | 2 | Claude Platform 101 + public model-choice tutorial; provider-comparison decision record |
| Delivery Methodology | 5 | Public pilot delivery playbook template + staged rollout decision gates + customer acceptance |
| Driving enterprise adoption of Claude | 6 | Public enterprise rollout resources + stakeholder onboarding, adoption metrics and handoff plan |

## Priority: build evidence, not collect badges

- **Week 1:** State which pilot workflows should *not* use AI, based on the model failure modes and business baseline.
- **Week 2:** Record model/provider choice and integration trade-offs; secure OAuth and webhook flows.
- **Week 3:** Implement schema-validated suggestions and measure failures; use agentic-code verification only if needed.
- **Week 4:** Expose a permission-checked MCP read operation and document a reusable agent skill/runbook, if not duplicative.
- **Week 5:** Design pilot gates, safety and incident routes, and verify gated tool actions.
- **Week 6:** Demonstrate a measurable deployment case study and customer adoption/handoff plan with synthetic versus real data explicitly distinguished.

### Do not overrun the six-week plan

The existing elective budget is **16 estimated hours per week**. New resource tasks are `required=false`, intentionally substitute for overlapping readings, and **are not additive 8 full-course completion targets**. Core technologies, CS50x assignments, and 66 named core DSA problems remain unchanged.

The **Claude Frontier Academy Residency** is a separate application/nomination-based program and is not included in this public course path or assumed to be accessible. [Anthropic announcement](https://www.anthropic.com/news/claude-frontier-academy).

## Import safety

Use `ADDITIONS_ONLY_ANTHROPIC_V4_tasks.csv` and `ADDITIONS_ONLY_ANTHROPIC_V4_course_goals.csv` **only if** the real StudyDock importer has been tested for add/upsert semantics. Otherwise do not bulk-import over an existing plan. All original 60 elective rows are preserved exactly. If creating the elective for the first time, test the full 70-task + 13-course files against a staging DB and verify progress preservation before touching production. No paid courses are required; paid API use is optional and distinct.

## Original screenshot and official public catalog

- Provided FDE learning path image, 20 November 2026.
- [Claude Academy public courses](https://academy.claude.com/courses)
- [Anthropic's Claude Frontier Academy announcement](https://www.anthropic.com/news/claude-frontier-academy)
