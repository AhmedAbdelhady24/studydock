# Evidence log for v18.1

Copy a section for each new entry. No outcomes have been recorded. Use approved, redacted evidence and do not include credentials or personal data. Link each required field check to its [register row](field-checks-v18.1.csv). Record mode, evidence, status, result, owner and review date only when known. A rehearsal is not a live pass.

[F1: code](#f1-code-takeover) · [F2: data](#f2-source-reconciliation) · [F3: quality](#f3-shadow-and-recovery) · [F4: transfer](#f4-second-team-field-test) · [C01–C20](eval-starter-v18.1.csv)

## Weekly record

| Week starting | Objective | Viewing h | Reading h | Practice h | Build and debug h | Review and field work h | Evidence and biggest unknown |
|---|---|---:|---:|---:|---:|---:|---|
| | | | | | | | |

Count each minute once. Code-along implementation belongs in practice or build, not both. Record time spent, not time allocated. When comparable work has been completed, compare how long a small, typical and difficult feature took. Estimate remaining features separately from remaining video. Unknown work stays unknown.

## Discovery and delivery

| Record | Entry |
|---|---|
| Workflow, decision maker and operator | |
| Real with permission, synthetic or role-play | |
| Manual baseline, sample selection and measurement method | |
| Unacceptable errors, allowed trade-off and stop rule agreed before testing | |
| Requirement changed after feedback and why | |
| Shipped change, observed behavior and evidence link | |
| Before/after interpretation and confounders | |
| Owner, adoption plan, review date and open risks | |

## Engineering decision and recovery

| Record | Entry |
|---|---|
| Decision, competing designs and assumptions | |
| Expected data volume and workload, with source | |
| Permission and data-retention boundary | |
| Test or measurement that could falsify the design | |
| Actual result with environment and version | |
| Failure signal, operator action and recovery evidence | |
| Rollback and migration compatibility | |
| What a second operator could not do unaided | |

## Real-model acceptance record

Record one row for each attempt, including failures. Do not prefill a provider name or infer a pass from an empty field.

| Run date | Fixture set and version | Case | Trial | Mode and actual model | Prompt and settings | Expected | Observed | Pass or fail | Tokens | Latency | Cost and basis | Reviewer |
|---|---|---|---|---|---|---|---|---|---:|---:|---|---|
| | | | | | | | | | | | | |

Before evaluating, record k, the labeled holdout, exclusions, non-negotiable safety conditions and the minimum improvement needed to justify release. Report the per-attempt pass fraction separately from cases with any success and cases with all successes. Include failures, cost and uncertainty. Compare like-for-like tasks to the manual baseline. Note model access limitations rather than recording a simulated inference as real.

## F1 Code takeover

Complete this check after the manual application and before signing off its first revision. Keep both changes identifiable.

| Record | Entry or evidence link |
|---|---|
| Unfamiliar module, authorization, sandbox and starting version | |
| Architecture and request path from entry to response | |
| Reproduction, expected vs actual behavior and failing regression test | |
| Fix and passing rerun | |
| Requested feature, acceptance test and small change for review | |
| Green CI, reviewer feedback and trade-off vs rejected option | |
| Separate first product revision, tester verification and handoff rehearsal | |

## F2 Source reconciliation

Start at AI-3 and complete at AI-8. Identify each source and mode separately: authorized live system, sandbox snapshot or stub. Keep a safe row-to-output reference for each input.

| Source | Mode and contract version | Source ID to shared ID | Conflicting field and precedence | Owner and exception route |
|---|---|---|---|---|
| | | | | |
| | | | | |

For each source and the total, check **input = applied + explained no-op + explained exception**. Count each input once, not each output. Include merged rows, duplicates, older updates, malformed data and schema changes. An ignored update needs a reason.

| Source or total | Input rows | Applied | Explained no-ops | Explained exceptions | Unaccounted rows | Row ledger and output check |
|---|---:|---:|---:|---:|---:|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |

| Test | Expected behavior | Observed result and evidence |
|---|---|---|
| Conflicting IDs and ownership | Apply the agreed rule or isolate for review | |
| Duplicates and out-of-order updates | No stale overwrite or double effect | |
| Changed field or schema | Map by version or explain the exception | |
| Revocation and worker recovery | Respect withdrawn access and recover safely | |
| Replay with the same inputs | Final state agrees and duplicate business effects are zero | |

## F3 Shadow and recovery

Set the first section before testing. Capture the drill in a safe environment, not by degrading customer decisions. Keep the shadow output separate from the human decision.

| Plan | Entry |
|---|---|
| Scope, authorization, model and release, manual comparator and permitted data | |
| Quality measure, sampling window, baseline, threshold and alert recipient | |
| Stop conditions, decision owner and manual fallback | |
| Resume criteria, retest and human reauthorization required | |

| Observation | Result and evidence link |
|---|---|
| Safe AI-14 deployment, inference route, rollback and data compatibility | |
| Read-only shadow results vs independent manual outcomes; proof of no workflow effects | |
| Approved or synthetic silent defect, normal uptime and change in quality | |
| Alert and timeline: detection, acknowledgement and pause | |
| Owner action, rollback or disablement, manual continuity and cause | |
| Corrective change, fresh shadow comparison and decision on resumption | |
| C01–C20, safety results, real-model value comparison and unresolved risks | |
| Pilot, revise or stop; decision reason and approval evidence | |
| If approved: limited users, tasks, window, per-action human review and stop conditions | |

## First handoff decision

- [ ] Operator can install, operate, diagnose and undo the release from the runbook.
- [ ] Safety assertions pass, and the same release has a real-model quality record or AI stays off.
- [ ] Customer evidence is clearly distinguished from self-testing and synthetic examples.
- [ ] Owner accepts the scope, rollback plan and next decision date.
- [ ] Unfinished algorithm reviews are still visible. No review or pilot outcome has been credited early.

| Record | Entry |
|---|---|
| Actual mode, decision and first handoff evidence | |
| Operator’s unaided recovery, runbook, recording, training and next review | |
| Component to reuse and conditions for a separate second-team trial | |

## F4 Second team field test

Begin after the first handoff. If this is a simulation, label it in the register. Use it for adaptation and rehearsal only. Leave actual-use figures and business impact blank, mark real evidence pending and do not authorize expansion.

### Agree before rollout

| Record | Entry |
|---|---|
| Team or customer context, mode, consent and first handoff reference | |
| Changed workflow, data or permissions; reused component and local change | |
| Team B’s own manual baseline period, planned trial window and comparable task mix | |
| Eligible users and tasks, repeat-use definition and correctness rubric | |
| Measurement sources, cost components, units, safety limits, value thresholds and stop rules | |
| Isolation, revocation and regression checks for both teams; replay and rollback evidence | |
| AI safeguards if used, approval for limited scope and independent receiving operator | |

### Compare like with like

Use the same definitions in both periods. Report raw counts and denominators before rates. For repeat use, define what counts as a return, then count eligible tasks carried out by returning users. Use a matched manual workflow for comparison. Mark unavailable measures as unknown rather than inventing a zero.

| Measure | Team B baseline | Team B trial | Difference and evidence |
|---|---:|---:|---|
| Eligible users and returning users | | | |
| Eligible task volume and repeat-use tasks | | | |
| Repeat-use tasks divided by eligible tasks | | | |
| Task time, with unit and summary statistic | | | |
| Errors, reviewed cases and error rate | | | |
| Reviewer effort, with time unit and denominator | | | |
| Operating cost, currency and cost basis | | | |
| Verified correct outcomes | | | |
| Operating cost divided by verified correct outcomes | | | |

Do not divide by zero. If there are no eligible tasks or verified correct outcomes, explain why the relevant rate or cost is undefined.

| Final review | Entry or evidence link |
|---|---|
| Independent handoff: operator runs and recovers the adapted workflow unaided | |
| Actual repeat use, open evidence gaps and effects of different task mix | |
| Business impact, including costs, harms and uncertainty | |
| Safety and value thresholds met or missed, with evidence | |
| Expand, revise or stop; reason, decision owner and next review | |

Expansion requires real use, the independent handoff and every agreed safety and value check. A stop decision can be sound even when the solution is not fit to expand.
