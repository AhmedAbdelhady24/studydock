# What changed from v18 to v18.1

**19 December 2026 • Four required field checks**  
The change is what you must demonstrate, not what you must buy or watch.

| Check and timing | What changes | Evidence for the decision | Why it matters |
|---|---|---|---|
| [F1](ROADMAP-v18.1.md#f1-work-in-unfamiliar-code) · Stage 2, before first revision sign-off | Work on an authorized, unfamiliar module after releasing the manual application. Do not start a second product. | Map the architecture and one request. Show a failing test, the fix, a requested feature in a small reviewable change, green CI and the trade-off. | Building your own app does not show you can change someone else’s without breaking it. |
| [F2](ROADMAP-v18.1.md#f2-reconcile-two-systems) · Stage 2 AI-3 → Stage 3 AI-8 | Replace the single-connection test with two distinct systems. | Show conflicting ID and field rules, ownership, schema change, duplicates and late updates. Account for every row, explain exceptions and replay with zero duplicate effects. Label snapshots and stubs. | A successful connection can hide incorrect joins, dropped updates and double counting. |
| [F3](ROADMAP-v18.1.md#f3-catch-a-silent-quality-drop) · Stage 3 AI-9, AI-13–15 | After safe deployment, run read-only shadow comparisons before a tightly scoped, human-approved pilot. | With uptime healthy, demonstrate a silent quality drop on approved or synthetic data, a quality alert, an owner-led pause, rollback or manual fallback and conditions for resuming. | A responsive service can still make worse decisions. Stopping is valid learning, not rollout success. |
| [F4](ROADMAP-v18.1.md#f4-transfer-the-same-solution) · Stage 3, after first handoff | Adapt the same solution to a second team’s changed workflow, data or permissions. Set its baseline, window and thresholds before rollout. | Show component reuse, isolation and regression results, independent handoff, actual repeat use against eligible volume, task time, errors, reviewer effort and cost per correct outcome. Explain impact and choose expand, revise or stop. | A single demo cannot establish repeatability or business value. Simulation leaves adoption pending. |

**Unchanged:** full CS50x P1–P12 with no parallel study, 15–20 focused hours per week, course selection, 36 problems, AI-1–15 and C01–C20. The [four field checks](field-checks-v18.1.csv) are not extra evaluation cases or optional depth. [Record the evidence](EVIDENCE-LOG.md) as work happens.

## Background for the four decisions

These are references, not enrollment requirements.

- F1: [NileRobot](https://nilerobot.com/academy/forward-deployed-engineer)
- F2: [KleenPulse](https://kleenpulse.github.io/forward-deployed-engineering/)
- F3: [SuperML](https://superml.org/courses/forward-deploy-engineer-mastery) and [AI operations and monitoring](https://www.coursera.org/learn/designing-ai-operations-monitoring-governance-readiness)
- F4: [OpenAI on forward-deployed engineering](https://openai.com/index/forward-deployed-engineering-means/) and [Scaling and measurable outcomes](https://www.coursera.org/learn/troubleshooting-scaling-and-delivering-measurable-outcomes)
