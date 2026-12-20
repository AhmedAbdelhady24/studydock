#!/usr/bin/env python3
"""Generate StudyDock import CSVs from the locked learning-roadmap v18.1 bundle."""

from __future__ import annotations

import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "data" / "v18.1" / "roadmap"
OUT = ROOT / "data" / "v18.1" / "import-ready"
PUBLIC = ROOT / "public" / "learning-data" / "v18.1" / "import-ready"

PLAN_HEADERS = [
    "plan_slug",
    "week_id",
    "week_number",
    "week_title",
    "phase",
    "phase_title",
    "primary_courses",
    "concepts",
    "exit_criteria",
    "target_hours",
    "source_anchor",
    "task_id",
    "category",
    "task_title",
    "description",
    "required",
    "sort_order",
    "dsa_target_count",
    "initial_checked",
]
COURSE_HEADERS = [
    "plan_slug",
    "course_id",
    "course_title",
    "planned_weeks",
    "coverage_kind",
    "target_min",
    "target_max",
    "target_unit",
    "coverage_note",
    "reference_url",
]

CS50_SLUG = "cs50x-2026-foundation-12-week"
DELIVERY_SLUG = "learning-roadmap-v18-1"
PRACTICE_SLUG = "learning-roadmap-v18-1-practice"
HOURS = "16"


def write_csv(path: Path, headers: list[str], rows: list[dict[str, str]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=headers, lineterminator="\n")
        writer.writeheader()
        for row in rows:
            writer.writerow({key: row.get(key, "") for key in headers})


def patch_cs50x() -> None:
    plan_path = ROOT / "data" / "cs50x_12_weeks" / "plan_template.csv"
    courses_path = ROOT / "data" / "cs50x_12_weeks" / "courses_template.csv"
    with plan_path.open(encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle))

    replacements = {
        "Watch lecture, relevant shorts and walkthroughs as needed. Use the latest course page as source of truth.": (
            "Complete every lecture, section, short and lab for this unit. No skimming. "
            "Use the latest course page as source of truth. v18.1 Stage 1 is exclusive: no product, field checks, "
            "external AI, review queues or external problems until P12 passes."
        ),
        "Additional interview problems are optional during Phase 0.": (
            "Do not start the external 36-problem list until P12 passes. CS50x algorithm work remains required."
        ),
        "optional interview practice only.": "no external interview practice until P12 passes.",
    }

    for row in rows:
        for old, new in replacements.items():
            row["description"] = row["description"].replace(old, new)
            row["task_title"] = row["task_title"].replace(old, new)
        if "No AI help on problem sets" not in row["description"] and row["category"] == "implementation":
            row["description"] = (
                row["description"].rstrip()
                + " Follow the CS50 academic honesty policy. No AI help on problem sets."
            )
        row["phase_title"] = "v18.1 Stage 1 — Complete CS50x on its own"
        row["target_hours"] = HOURS
        row["initial_checked"] = "false"

    write_csv(plan_path, PLAN_HEADERS, rows)
    write_csv(ROOT / "public" / "learning-data" / "cs50x_12_weeks" / "plan_template.csv", PLAN_HEADERS, rows)
    write_csv(OUT / "cs50x_plan_template.csv", PLAN_HEADERS, rows)

    course_rows = [
        {
            "plan_slug": CS50_SLUG,
            "course_id": f"{CS50_SLUG}-course-cs50x",
            "course_title": "Harvard CS50x: Introduction to Computer Science (2026)",
            "planned_weeks": "1–12",
            "coverage_kind": "percentage",
            "target_min": "100",
            "target_max": "100",
            "target_unit": "%",
            "coverage_note": (
                "v18.1 locked Stage 1: full CS50x P1–P12 in order, including the course AI lecture. "
                "No parallel study until P12 passes. 10 problem sets plus the final project must meet the "
                "current Gradebook requirement. No AI help on problem sets. Weekly budget is 15–20 focused hours."
            ),
            "reference_url": "https://cs50.harvard.edu/x/2026/",
        }
    ]
    write_csv(courses_path, COURSE_HEADERS, course_rows)
    write_csv(ROOT / "public" / "learning-data" / "cs50x_12_weeks" / "courses_template.csv", COURSE_HEADERS, course_rows)
    write_csv(OUT / "cs50x_courses_template.csv", COURSE_HEADERS, course_rows)


def task(
    slug: str,
    week: int,
    order: int,
    category: str,
    title: str,
    description: str,
    required: bool = True,
    dsa_target: str = "",
) -> dict[str, str]:
    week_id = f"{slug}-w{week:02d}"
    return {
        "plan_slug": slug,
        "week_id": week_id,
        "week_number": str(week),
        "task_id": f"{week_id}-t{order:02d}",
        "category": category,
        "task_title": title,
        "description": description,
        "required": "true" if required else "false",
        "sort_order": str(order),
        "dsa_target_count": dsa_target,
        "initial_checked": "false",
    }


def apply_week_meta(rows: list[dict[str, str]], meta: dict[int, dict[str, str]]) -> list[dict[str, str]]:
    for row in rows:
        week = int(row["week_number"])
        info = meta[week]
        row.update(info)
        row["target_hours"] = HOURS
    return rows


def delivery_rows() -> tuple[list[dict[str, str]], list[dict[str, str]]]:
    slug = DELIVERY_SLUG
    meta = {
        1: {
            "week_title": "Learn the manual workflow",
            "phase": "II",
            "phase_title": "v18.1 Stage 2 — Establish the manual product",
            "primary_courses": "Authorized workflow observation; synthetic or sanitized fixtures only",
            "concepts": "User, permissions, baseline, success rule, exclusions, safe alternative, evidence labeling",
            "exit_criteria": "A reviewer can restate the intended change, main risk, exclusions and manual fallback. Adoption stays unproven without a real reviewer.",
            "source_anchor": "stage-2-discovery",
        },
        2: {
            "week_title": "Learn the mechanics before the frameworks",
            "phase": "II",
            "phase_title": "v18.1 Stage 2 — Establish the manual product",
            "primary_courses": "MIT Missing Semester 2026; Eloquent JavaScript; Hard Parts v3; Node v3; TypeScript Pro Essentials; Testing Fundamentals",
            "concepts": "Shell, Git, debugging, JS language, DOM, HTTP, Node, TypeScript boundaries, tests and CI",
            "exit_criteria": "From a clean checkout, explain a browser request end to end, build a typed fetch helper, show a failed test and CI repair, and find a bug with the debugger.",
            "source_anchor": "stage-2-mechanics",
        },
        3: {
            "week_title": "Own persistence and migrations",
            "phase": "II",
            "phase_title": "v18.1 Stage 2 — Establish the manual product",
            "primary_courses": "Docker get-started path; Brian Holt SQL; Index Luke excerpts; DDIA storage and transactions",
            "concepts": "Docker, schema, keys, constraints, joins, raw SQL, transactions, query plans",
            "exit_criteria": "Docker before the database. Constraints and raw SQL before TypeORM. Prove a safe transaction rollback and explain the plan.",
            "source_anchor": "stage-2-data",
        },
        4: {
            "week_title": "Release a manual workflow",
            "phase": "II",
            "phase_title": "v18.1 Stage 2 — Establish the manual product",
            "primary_courses": "NestJS Fundamentals; Tomray; Epic React 1–3; CSS for JS; Playwright",
            "concepts": "Nest, TypeORM, PostgreSQL, React, authn/authz, accessibility, browser and API tests, recovery",
            "exit_criteria": "Nest + TypeORM + PostgreSQL and React. Prove identity, object and tenant authorization, redacted logs, accessibility, tests, recovery and a clean clone.",
            "source_anchor": "stage-2-application",
        },
        5: {
            "week_title": "F1 — Work in unfamiliar code",
            "phase": "II",
            "phase_title": "v18.1 Stage 2 — Establish the manual product",
            "primary_courses": "Authorized external module or sandbox copy",
            "concepts": "Architecture map, request trace, regression test, small reviewable change, trade-off",
            "exit_criteria": "Before first revision sign-off: failing regression test, fix, requested feature, green CI and explained trade-off in an unfamiliar authorized codebase.",
            "source_anchor": "f1-work-in-unfamiliar-code",
        },
        6: {
            "week_title": "Verify the first requested product revision",
            "phase": "II",
            "phase_title": "v18.1 Stage 2 — Establish the manual product",
            "primary_courses": "Manual product repository and tester feedback",
            "concepts": "Safe deploy, tester verification, handoff rehearsal, evidence separation from F1",
            "exit_criteria": "After F1, deploy a tester-requested change safely, verify it with the tester and rehearse handoff.",
            "source_anchor": "stage-2-revision",
        },
        7: {
            "week_title": "Start the two-source import",
            "phase": "II",
            "phase_title": "v18.1 Stage 2 — Establish the manual product",
            "primary_courses": "CS50P weeks 3–6; Python importer; versioned contracts",
            "concepts": "Two distinct systems, conflicting IDs, field precedence, malformed rows, idempotent reruns",
            "exit_criteria": "At AI-3, preserve the manual baseline and start F2 with labeled live, snapshot or stub sources. Finish F2 at AI-8.",
            "source_anchor": "stage-2-ingestion",
        },
        8: {
            "week_title": "Learn provider and evaluation fundamentals",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "3Blue1Brown transformers and attention; local model only",
            "concepts": "Vectors, scoring, prompts, JSON, budgets, redaction, local smoke test",
            "exit_criteria": "After the verified revision and two-source importer, cover provider and evaluation fundamentals. No paid access assumed.",
            "source_anchor": "stage-3-model-basics",
        },
        9: {
            "week_title": "Compare human-reviewed suggestions",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "AI SDK v7 selected lessons; Nest suggestion endpoint",
            "concepts": "Classification, abstention, provider isolation, eval starter, CI, reviewer corrections",
            "exit_criteria": "Start with the model boundary and deterministic fault double. Validate labels, abstention, failure recovery, correction and CI. Require separate real-model evidence.",
            "source_anchor": "stage-3-classification",
        },
        10: {
            "week_title": "Compare authorized keyword and vector retrieval",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "LLM Zoomcamp 2026 retrieval modules",
            "concepts": "Authorization before retrieval, keyword baseline, vectors, hit rate, citations, abstention",
            "exit_criteria": "Measure retrieval separately from answer quality on the same permitted holdout. Test isolation, freshness, abstention and citation support.",
            "source_anchor": "stage-3-retrieval",
        },
        11: {
            "week_title": "F2 — Reconcile two systems",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "Two distinct connectors; queues and worker recovery",
            "concepts": "Least privilege, revocation, pagination, event validation, retries, row ledger, replay safety",
            "exit_criteria": "Every input row has one disposition. Replay after worker recovery with zero duplicate business effects. Label snapshots and stubs.",
            "source_anchor": "f2-reconcile-two-systems",
        },
        12: {
            "week_title": "Trace service health and decision quality separately",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "LLM Zoomcamp module 5 after telemetry exists",
            "concepts": "Redacted traces, failure reconstruction, F3 quality measure, window, threshold, owner, stop rule",
            "exit_criteria": "Correlate redacted API, model, worker and reviewer traces. Define the F3 quality measure before testing.",
            "source_anchor": "stage-3-monitoring",
        },
        13: {
            "week_title": "Make one read safe, then register it",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "Claude API tool use; TypeScript MCP SDK",
            "concepts": "Typed tool results, permissions, read-only MCP, Adapter, rejection tests",
            "exit_criteria": "One permitted read and one denied read from an actual client. Invalid inputs never dispatch.",
            "source_anchor": "stage-3-tools",
        },
        14: {
            "week_title": "Bound the workflow",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "State/Strategy loop; scoped memory",
            "concepts": "Deterministic path vs bounded loop, confirmation, idempotency, cost, cancel, log",
            "exit_criteria": "Compare a deterministic path to a State/Strategy loop. Writes require fresh authorization bound to the exact action.",
            "source_anchor": "stage-3-orchestration",
        },
        15: {
            "week_title": "Practice failure response and prepare the quality drill",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "Failure fixtures; manual fallback; kill switch",
            "concepts": "Timeout vs outage vs rate limit, bad output, worker loss, F3 drill preparation",
            "exit_criteria": "Distinguish provider timeout, outage and rate limit. Prepare a safe silent-quality fixture and restart procedure for F3.",
            "source_anchor": "stage-3-rehearsal",
        },
        16: {
            "week_title": "Deploy safely before shadow mode",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "AWS ECS Express Mode; container reuse",
            "concepts": "Image, scoped roles, secrets, inference routing, rollback, cost limits, teardown",
            "exit_criteria": "With user-facing AI off, prove a real inference route, rollback and manual recovery. A hosting mock cannot prove live inference.",
            "source_anchor": "stage-3-cloud",
        },
        17: {
            "week_title": "F3 — Catch a silent quality drop",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "Read-only shadow comparison on approved or synthetic data",
            "concepts": "Healthy uptime, quality alert, owner pause, rollback or manual fallback, restart criteria",
            "exit_criteria": "After safe deployment and before any pilot: shadow AI, induce a silent quality drop, pause, recover and record restart criteria.",
            "source_anchor": "f3-catch-a-silent-quality-drop",
        },
        18: {
            "week_title": "Decide whether a supervised pilot is warranted",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "C01–C20 case register; real-model trials",
            "concepts": "Safety vs value, live inference, owner permission, stop rules, human approval",
            "exit_criteria": "At AI-15, record C01–C20 and all safety checks separately. A documented no-go is valid learning, not a live pass.",
            "source_anchor": "stage-3-pilot-decision",
        },
        19: {
            "week_title": "Hand the first workflow to an independent operator",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "Runbook, recording, field memo, reusable component",
            "concepts": "Independent recovery, adoption owner, actual mode, 15-minute walkthrough and Q&A",
            "exit_criteria": "Observe independent recovery. A manual-only handoff does not confer AI approval or expansion evidence.",
            "source_anchor": "stage-3-handoff",
        },
        20: {
            "week_title": "F4 — Transfer the same solution",
            "phase": "III",
            "phase_title": "v18.1 Stage 3 — Test AI against the manual workflow",
            "primary_courses": "Second team or labeled simulation",
            "concepts": "Component reuse, isolation, independent handoff, repeat use, cost per correct outcome, expand/revise/stop",
            "exit_criteria": "After first handoff, adapt the same product, measure Team B against its own baseline, and record expand, revise or stop. Simulation leaves adoption pending.",
            "source_anchor": "f4-transfer-the-same-solution",
        },
    }

    specs: dict[int, list[tuple[str, str, str, bool, str]]] = {
        1: [
            ("course", "Observe the current manual decision", "Observe a reviewer on a real authorized task, or label a role-play as simulated. Ask for the last difficult example, data visibility, cost of a bad action, wait points and exceptions that need a person."),
            ("implementation", "Write the process diagram and decision log", "Keep a diagram of the present process and a decision log. Do not copy customer records into a learning environment; use approved, sanitized or synthetic fixtures."),
            ("quality", "Establish the manual baseline before prompting", "Agree on a primary outcome, non-tradable errors, who defines correct, a comparison population and a stop reason. Do not call a model win if the baseline is already better, cheaper or safer."),
            ("design", "Record exclusions and the safe alternative", "Document user, permissions, baseline, success rule, exclusions, safe alternative and whether evidence is synthetic."),
            ("checkpoint", "Discovery gate", "Pass: a reviewer can restate the intended change, the main risk, the exclusions and the manual fallback. If there is no real reviewer, label all claims accordingly and leave adoption unproven."),
        ],
        2: [
            ("course", "Study shell, debugging, Git, packaging and code quality", "Work through MIT Missing Semester 2026: https://missing.csail.mit.edu/2026/. Apply each topic immediately: reproduce a bug, isolate it, write a failing test, review a small change, restore a previous version."),
            ("course", "Study Eloquent JavaScript in the locked block order", "Use Eloquent blocks 1, 2, 3, 6, 7, 4, 8, 5, 10, 11, 16, 15. Learn language before frameworks, modules before Node, browser/DOM/events before forms, and HTTP before fetch."),
            ("course", "Reinforce with Hard Parts, Node, TypeScript and tests", "Use Hard Parts v3 in full, Node v3 lessons 1–20 then 25–28, TypeScript Pro Essentials as the reference pool, and Testing Fundamentals 1–25 plus 28–29. Types do not validate incoming JSON."),
            ("implementation", "Build a typed fetch helper and a small server", "Write a file-backed CLI, a small server and a test. Build a typed fetch helper with a safe bad-input and timeout path. Do not build a second product for these exercises."),
            ("quality", "Prove a failing test, CI repair and debugger find", "Add GitHub Actions as soon as there is a test. Make the test fail deliberately once, then fix it. Demonstrate a bug found with the debugger, not by accepting a tool’s proposed change unexamined."),
            ("checkpoint", "Mechanics gate", "Starting from a clean checkout, explain a browser request end to end. Show a failed test, its fix and the CI record."),
        ],
        3: [
            ("course", "Learn Docker before PostgreSQL", "Complete Docker basics at https://docs.docker.com/learn/paths/get-started-with-docker-containers/ before starting the PostgreSQL container."),
            ("course", "Study raw SQL, constraints and transactions", "Use Brian Holt SQL folders 2–4 and 9 plus the Transactions lesson in 11: https://sql.holt.courses/. Learn keys, constraints, joins, raw parameterized statements and multi-step writes before the ORM."),
            ("implementation", "Build the organizations, actors, feedback and review schema", "Create the schema and migrations. Inspect a query plan and explain whether the chosen scan is reasonable for its workload."),
            ("quality", "Prove rollback and explain the plan", "A database test proves rollback and duplicate handling. Explain an indexed pagination plan and record measured latency on a declared dataset."),
            ("checkpoint", "Data gate", "Docker before database; constraints and raw SQL before TypeORM. Prove a safe transaction rollback and explain the plan."),
        ],
        4: [
            ("course", "Learn Nest, TypeORM, auth and the React workflow", "Use Nest 1–12 and 16–71, not 1–68. Learn authentication, session management and resource authorization before login is considered complete. Keep Epic React 1–3 and CSS Introduction, 0, 1, 2, 4 and 5."),
            ("implementation", "Ship list, detail and review form", "Build a list, a detail route and a review form that work with the keyboard and on a narrow screen. Show pending, empty, retry and permission-denied states. A late response must not overwrite a newer choice."),
            ("quality", "Prove authorization, redaction, tests and recovery", "A reviewer resolves a real task. An unauthorized user and a revoked reviewer receive no access. Redact private data from logs. Independent unit, database, HTTP and browser checks are green. Use Playwright 1–5, 7–19, 21 and 23."),
            ("implementation", "Release one immutable image from a clean clone", "A new operator starts the product from instructions, including the database migration. Automate the build and smoke test. Revert one deployment safely."),
            ("checkpoint", "Manual product release check", "Nest + TypeORM + PostgreSQL and React. Prove identity, object and tenant authorization, redacted logs, accessibility, browser and API tests, recovery and a clean clone."),
        ],
        5: [
            ("implementation", "Map an unfamiliar authorized codebase", "Use an existing external module or a sandbox copy, not a second application. From a clean checkout, map the architecture and follow one request through entry point, permission check, business logic and data boundary."),
            ("quality", "Reproduce a bug with a failing regression test", "Ask for a small feature and agree on its acceptance test. Show a failing regression test, the fix, and green CI."),
            ("implementation", "Implement the requested feature as a small reviewable change", "Keep the request trace, failing and passing test runs, change for review and green CI. Explain the trade-off and a rejected alternative. A feature in your own starter project does not replace this exercise."),
            ("checkpoint", "F1 gate", "Pass before first revision sign-off. Record F1 in the evidence log. Do not start a second product."),
        ],
        6: [
            ("implementation", "Deploy a tester-requested change", "After F1, deploy a tester-requested change to the manual product safely and verify the result with the tester."),
            ("review", "Rehearse handoff of the revision", "Keep this release evidence distinct from the unfamiliar-code exercise."),
            ("checkpoint", "Revision gate", "After F1, deploy a tester-requested change to the manual product safely, verify the result with the tester and rehearse handoff."),
        ],
        7: [
            ("course", "Refresh Python exceptions, files, JSON and pytest", "Use CS50P weeks 3–6 as a targeted refresher: https://cs50.harvard.edu/python/weeks/. Include an isolated environment, dependency lock, versioned schema and idempotent writes."),
            ("implementation", "Build the two-source Python importer", "Start F2 with two distinct systems, such as a ticket queue and a CRM. Two exports from the same feed do not count. Map conflicting IDs, field precedence, ownership and ambiguous matches."),
            ("quality", "Test malformed rows, duplicates, late updates and schema change", "Import approved or synthetic samples from both sources. Keep a per-row record for AI-8. Label each source as live, snapshot or stub."),
            ("checkpoint", "Ingestion gate", "At AI-3, preserve the manual baseline. TypeScript owns the application; Python owns data preparation and evaluation. Finish F2 at AI-8, not as a prerequisite for starting it."),
        ],
        8: [
            ("course", "Teach vectors, tokens, embeddings and sampling", "Before AI-1, teach vectors, dot products, tokenization, context limits, embeddings, sampling, abstention and classification error costs. Use Transformers and Attention after that introduction."),
            ("quality", "Hold out examples before modifying prompts", "Start with one labeled, synthetic development set. Hold out separate examples before modifying prompts. A security or infrastructure scenario is not a labeled feedback example."),
            ("implementation", "Run a local smoke test with redaction and budgets", "Cover JSON, safe budgets, redaction and a local smoke test. No paid access assumed. Choose and record the actual local model tag."),
            ("checkpoint", "Model-basics gate", "After the verified revision and two-source importer, cover vectors and scoring, prompts, JSON, safe budgets, redaction and a local smoke test."),
        ],
        9: [
            ("course", "AI-1 typed classification", "Teach tokens, sampling, prompting, allowed labels, abstention and schema parsing. Use five examples, a timeout and invalid JSON. Log actual model/version. A valid schema is not proof of a correct answer."),
            ("implementation", "AI-5 provider isolation before the first real call", "Create the thin interface, redaction and a deterministic fake before AI-2. Add latency, token and spend handling; bounded retries only where safe."),
            ("implementation", "AI-2 eval starter and AI-4 suggestion endpoint", "Build the offline runner and reviewer lifecycle. Expose the typed suggestion via Nest. Accept, reject and correct. No data change without approval. Include C19."),
            ("quality", "AI-7 evals in CI", "Gate each implemented invariant in CI. A critical failure blocks regardless of the aggregate score. Demonstrate a broken test going red and a corrected run going green."),
            ("checkpoint", "Classification gate", "Validate labels, abstention, failure recovery, correction and CI. Require separate real-model evidence. Store real results separately from mocks."),
        ],
        10: [
            ("course", "AI-6 permission-aware retrieval", "Start keyword and citation baselines, with authorization before retrieval results reach a model. Add vectors on identical data; compare hit rate and reciprocal rank."),
            ("quality", "Test isolation, freshness, abstention and citation support", "Evaluate support/abstention separately. Keep the simplest winner. Repeat tenant and revocation checks for lexical, vector, cached and tool access."),
            ("checkpoint", "Retrieval gate", "Measure retrieval separately from answer quality on the same permitted holdout."),
        ],
        11: [
            ("implementation", "AI-8 connect both systems", "Test both connectors with scoped authorization, revocation, pagination, redelivery and worker recovery. Cover delegated access, token scope, webhooks, job status and idempotency."),
            ("quality", "F2 row reconciliation and replay safety", "For each source and in total, every input row has exactly one disposition: applied, safely ignored with a reason, or held as an explained exception. Replay after worker recovery with zero duplicate business effects."),
            ("checkpoint", "F2 gate", "Complete the Stage 2 import exercise at AI-8. Label snapshots and stubs. A labeled snapshot or stub is practice, not live proof."),
        ],
        12: [
            ("implementation", "AI-9 traces across API, model, worker and reviewer", "Start minimal redacted event IDs at AI-1. After F2, reconstruct a failure and distinguish service health from decision quality."),
            ("quality", "Define the F3 quality measure before testing", "Set the F3 quality measure, comparison window, alert threshold, owner and stop rule separately from uptime. Check prompt and logs for disallowed data."),
            ("checkpoint", "Monitoring gate", "Correlate redacted traces. Reconstruct a failure. Define the F3 quality measure before testing."),
        ],
        13: [
            ("course", "AI-10 read-only MCP", "Teach tool schema, client dispatch, result and errors first. Use the matching TS SDK client and server. Restrict resource access."),
            ("implementation", "AI-11 typed skills registry", "Validate tool inputs and outputs, log scope, budget and timeouts. Reject invalid requests before dispatch. Do not build a generic platform unless another tool needs reuse."),
            ("quality", "Prove permitted, denied and failed reads", "One permitted read and one denied read from an actual client. Invalid inputs never dispatch. Bad results are detected before reuse."),
            ("checkpoint", "Tools gate", "Typed tool results, permissions, read-only MCP, Adapter and async provider with rejection tests."),
        ],
        14: [
            ("implementation", "AI-12 compare a fixed flow to a bounded loop", "Start with a fixed workflow. Only then try a bounded loop with State and Strategy, isolated memory, cancellation and scoped human approval."),
            ("quality", "Prove confirmation, idempotency and stop limits", "The loop stops within its limits. Writes require fresh authorization bound to the exact action; duplicate approvals do not repeat effects. If the deterministic flow is better, demonstrate the agent in a sandbox and leave it off."),
            ("checkpoint", "Orchestration gate", "Compare a deterministic path to a State/Strategy loop. Scope memory, require confirmation and idempotency, restrict cost, cancel and log."),
        ],
        15: [
            ("implementation", "AI-13 rehearse provider, worker, queue and data failures", "Distinguish provider timeout, outage and rate limit. Test bad output, worker loss, manual fallback, kill switch and data recovery."),
            ("quality", "Prepare the F3 silent-quality drill", "Prepare a safe silent-quality fixture, pause, recovery and restart procedure. Run F3 after AI-14, not before staging. C07 is rate limiting, not a model outage. C20 disables AI while the manual product continues."),
            ("checkpoint", "Rehearsal gate", "Practice failure response and prepare the quality drill. Neither C07 nor C20 proves F3."),
        ],
        16: [
            ("implementation", "AI-14 deploy to cloud or staging with AI off", "Reuse the container. Provision registry, scoped roles, secrets, database and worker. Use ECS Express Mode for the AWS exercise. Local Ollama/Qwen is development only."),
            ("quality", "Prove inference, rollback, cost stops and teardown", "Show a cloud request that really reaches a model, a manual fallback, a disabled feature and a deployment rollback. A health check is not proof of inference. Label hosting mocks."),
            ("checkpoint", "Cloud gate", "Keep the system isolated. Deployment does not authorize a pilot. Only after safe deployment start F3 in read-only shadow mode."),
        ],
        17: [
            ("implementation", "Run read-only shadow AI beside manual decisions", "After the safe AI-14 deployment, run AI beside the existing manual workflow in read-only shadow mode. Reviewers decide independently. AI does not influence them, write to the workflow, notify customers or trigger actions."),
            ("quality", "Induce a silent quality drop while uptime stays healthy", "Use the isolated drill prepared at AI-13 on approved or synthetic examples only. Capture the quality alert, not just a service alarm."),
            ("implementation", "Pause, recover and record restart criteria", "Have the designated owner pause AI, roll back or disable it and verify that the manual workflow continues correctly. Record the timeline, cause, corrective action and restart criteria."),
            ("checkpoint", "F3 gate", "Finish before any human-approved limited pilot. Record F3 in the evidence log."),
        ],
        18: [
            ("quality", "Execute and record C01–C20", "Keep deterministic tests, real-model trials and field checks separate. A missing result is not a pass, and an average cannot excuse a safety failure. Non-negotiable cases: C09, C10, C11, C14, C16."),
            ("review", "Compare real-model trials to the manual baseline", "Declare pass criteria, trial counts and stop rules before looking at results. Report pass rate, pass@k and pass^k with denominators. Do not turn a single observed success rate into pass^k by assuming independent retries."),
            ("checkpoint", "Pilot-decision gate", "A pilot requires verified cloud inference, real-model trials meeting the pre-agreed value threshold, owner permission, defined users, tasks, time window and stop rules. Otherwise keep AI off and record revise or stop."),
        ],
        19: [
            ("implementation", "Hand off runbook, recording and reusable component", "Supply a runbook, recording, field memo and reusable component. Record a 15-minute walkthrough and 15-minute technical Q&A, the adoption owner, training plan and next review."),
            ("quality", "Observe independent recovery", "Watch an independent operator recover the service. Record what actually ran: simulation, limited pilot or the manual workflow with AI off."),
            ("checkpoint", "Handoff gate", "A handoff does not authorize expansion. A manual-only handoff does not confer AI approval."),
        ],
        20: [
            ("implementation", "Adapt the same solution for a second team", "Reuse a component under changed workflow, data or permissions. Identify the reusable component, the local change and the reason not to fork the product."),
            ("quality", "Set Team B baseline, window and thresholds first", "Before any second rollout, agree on eligible work, correct outcome, repeat-use rule, comparison window, safety and value thresholds and stop conditions. Measure Team B’s own manual baseline."),
            ("review", "Measure actual use and decide expand, revise or stop", "Compare returning users, repeat-use tasks / eligible volume, task time, errors, reviewer effort and operating cost per correct outcome. A demo is not adoption. If the second customer is simulated, label the exercise and leave real use pending."),
            ("checkpoint", "F4 gate", "Required final field test after first handoff. Record F4 separately from C01–C20. Simulation leaves adoption pending."),
        ],
    }

    rows: list[dict[str, str]] = []
    for week, items in specs.items():
        for index, item in enumerate(items, start=1):
            category, title, description = item[0], item[1], item[2]
            required = item[3] if len(item) > 3 else True
            dsa_target = item[4] if len(item) > 4 else ""
            rows.append(task(slug, week, index, category, title, description, required, dsa_target))
    apply_week_meta(rows, meta)

    courses = [
        ("mit-missing-2026", "MIT Missing Semester 2026", "2", "text", "", "", "", "Shell, debugging, Git, packaging and code quality", "https://missing.csail.mit.edu/2026/"),
        ("eloquent-js", "Eloquent JavaScript", "2", "text", "", "", "", "Locked block order 1, 2, 3, 6, 7, 4, 8, 5, 10, 11, 16, 15", "https://eloquentjavascript.net/"),
        ("hard-parts-v3", "JavaScript: The Hard Parts v3", "2", "text", "", "", "", "Full local library for reinforcement", ""),
        ("node-v3", "Introduction to Node.js v3", "2", "text", "", "", "", "Lessons 1–20 then 25–28", ""),
        ("ts-pro", "TypeScript Pro Essentials", "2", "text", "", "", "", "Reference pool; parse the boundary", ""),
        ("testing-fundamentals", "Testing Fundamentals", "2", "text", "", "", "", "Keep 1–25 and 28–29", ""),
        ("docker", "Docker get-started and image-build paths", "3–4", "text", "", "", "", "Docker before PostgreSQL; one immutable image", "https://docs.docker.com/learn/paths/get-started-with-docker-containers/"),
        ("sql-holt", "Brian Holt SQL", "3", "text", "", "", "", "Folders 2–4 and 9 plus Transactions in 11", "https://sql.holt.courses/"),
        ("nestjs", "NestJS Fundamentals", "4", "text", "", "", "", "Use lessons 1–12 and 16–71", "https://docs.nestjs.com/"),
        ("react-css-playwright", "Epic React 1–3, CSS for JS, Playwright", "4", "text", "", "", "", "Manual workflow UI and browser tests", ""),
        ("cs50p-refresh", "CS50P weeks 3–6 refresher", "7", "text", "", "", "", "Exceptions, files, JSON and pytest", "https://cs50.harvard.edu/python/weeks/"),
        ("ai-sdk", "Vercel AI SDK selected lessons", "8–9", "text", "", "", "", "Keep the elective on a version-locked implementation", "https://vercel.com/academy/ai-sdk"),
        ("zoomcamp-2026", "LLM Zoomcamp 2026", "10–12", "text", "", "", "", "Retrieval at AI-6; monitoring after telemetry exists", "https://datatalks.club/docs/courses/llm-zoomcamp/curriculum/"),
        ("ecs-express", "AWS ECS Express Mode", "16", "text", "", "", "", "Cloud or staging deployment before shadow mode", "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/express-service-getting-started.html"),
    ]
    course_rows = [
        {
            "plan_slug": slug,
            "course_id": f"{slug}-course-{course_id}",
            "course_title": title,
            "planned_weeks": weeks,
            "coverage_kind": kind,
            "target_min": tmin,
            "target_max": tmax,
            "target_unit": unit,
            "coverage_note": note + " No extra course purchases. v18.1 scope locked 19 December 2026.",
            "reference_url": url,
        }
        for course_id, title, weeks, kind, tmin, tmax, unit, note, url in courses
    ]
    return rows, course_rows


def practice_rows() -> tuple[list[dict[str, str]], list[dict[str, str]]]:
    slug = PRACTICE_SLUG
    with (SRC / "algorithm-practice.csv").open(encoding="utf-8-sig", newline="") as handle:
        problems = list(csv.DictReader(handle))
    if len(problems) != 36:
        raise SystemExit(f"Expected 36 practice problems, found {len(problems)}")

    week_for_order = {}
    for problem in problems:
        order = int(problem["v18_order"])
        if order <= 8:
            week_for_order[order] = 1
        elif order <= 16:
            week_for_order[order] = 2
        elif order <= 24:
            week_for_order[order] = 3
        else:
            week_for_order[order] = 4

    meta = {
        1: {
            "week_title": "Initial practice set A",
            "phase": "IV",
            "phase_title": "v18.1 Stage 4 — Depth alongside delivery",
            "primary_courses": "NeetCode Beginners and Advanced Arrays excerpts",
            "concepts": "Arrays, hashing, stacks, binary search, merge",
            "exit_criteria": "Independent solves with invariant, time/space and a fresh variant. Starts only after P12. Does not block product release.",
            "source_anchor": "stage-4-practice-a",
        },
        2: {
            "week_title": "Initial practice set B",
            "phase": "IV",
            "phase_title": "v18.1 Stage 4 — Depth alongside delivery",
            "primary_courses": "NeetCode Beginners and Advanced Arrays excerpts",
            "concepts": "Two pointers, windows, prefix products, linked lists, recursion, 1-D DP",
            "exit_criteria": "Independent solves with invariant, time/space and a fresh variant. Cold reviews on days 7, 14 and 30 after the first solve.",
            "source_anchor": "stage-4-practice-b",
        },
        3: {
            "week_title": "Initial practice set C",
            "phase": "IV",
            "phase_title": "v18.1 Stage 4 — Depth alongside delivery",
            "primary_courses": "NeetCode Beginners trees, heaps, backtracking and graphs",
            "concepts": "Trees, BST, BFS, heaps, subsets, flood fill",
            "exit_criteria": "Finish the initial 24 as a set. Do not count source group labels as techniques.",
            "source_anchor": "stage-4-practice-c",
        },
        4: {
            "week_title": "Later practice set",
            "phase": "IV",
            "phase_title": "v18.1 Stage 4 — Depth alongside delivery",
            "primary_courses": "NeetCode later transfer problems",
            "concepts": "Linked-list gap pointers, 3Sum, intervals, rotated search, prefix sums, backtracking, graphs, union-find, DP, greedy",
            "exit_criteria": "Finish all 36 solves, cold redos and variants. Never count future reviews as completed.",
            "source_anchor": "stage-4-practice-later",
        },
    }

    rows: list[dict[str, str]] = []
    counters = {1: 0, 2: 0, 3: 0, 4: 0}
    for problem in problems:
        order = int(problem["v18_order"])
        week = week_for_order[order]
        counters[week] += 1
        description = (
            f"LeetCode {problem['leetcode_id']}: {problem['problem']} ({problem['source_difficulty']}). "
            f"Learn first: {problem['learn_first']}. Proof: {problem['proof']} "
            f"URL: {problem['source_problem_url_from_v16']}. "
            "Attempt independently, test edge cases, give time and space arguments and solve a fresh variant. "
            "Schedule genuine cold redos on days 7, 14 and 30 after the solve. "
            "This track starts after P12 and does not block product release or replace F1–F4."
        )
        rows.append(
            task(
                slug,
                week,
                counters[week],
                "dsa",
                f"LC {problem['leetcode_id']} — {problem['problem']}",
                description,
                True,
                "1",
            )
        )

    for week in range(1, 5):
        counters[week] += 1
        rows.append(
            task(
                slug,
                week,
                counters[week],
                "review",
                "Schedule cold reviews; do not pre-credit future reviews",
                "Use days 7, 14 and 30 after each first independent solve. Carry late reviews forward. Blank results mean no evidence has been entered.",
                True,
            )
        )
        counters[week] += 1
        rows.append(
            task(
                slug,
                week,
                counters[week],
                "checkpoint",
                "Practice-set gate",
                meta[week]["exit_criteria"],
                True,
            )
        )

    apply_week_meta(rows, meta)
    courses = [
        {
            "plan_slug": slug,
            "course_id": f"{slug}-course-algorithm-practice",
            "course_title": "v18.1 algorithm practice — 36 problems",
            "planned_weeks": "After P12, alongside delivery",
            "coverage_kind": "count",
            "target_min": "36",
            "target_max": "36",
            "target_unit": "problems",
            "coverage_note": "Initial 24 and later 12 stay as sets. Reviews at +7, +14 and +30 days from the first independent solve. No precredit. Does not block product release.",
            "reference_url": "",
        }
    ]
    return rows, courses


def write_milestone_map() -> None:
    rows = []
    delivery, _ = delivery_rows()
    seen = set()
    for row in delivery:
        week = int(row["week_number"])
        if week in seen:
            continue
        seen.add(week)
        rows.append(
            {
                "plan_slug": DELIVERY_SLUG,
                "week_number": str(week),
                "week_id": row["week_id"],
                "stage": row["phase_title"],
                "title": row["week_title"],
                "exit_criteria": row["exit_criteria"],
                "required_after": "P12",
            }
        )
    path = OUT / "v18_1_milestone_map.csv"
    write_csv(
        path,
        ["plan_slug", "week_number", "week_id", "stage", "title", "exit_criteria", "required_after"],
        rows,
    )
    write_csv(PUBLIC / "v18_1_milestone_map.csv", ["plan_slug", "week_number", "week_id", "stage", "title", "exit_criteria", "required_after"], rows)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    patch_cs50x()
    delivery, delivery_courses = delivery_rows()
    practice, practice_courses = practice_rows()
    write_csv(OUT / "delivery_plan_template.csv", PLAN_HEADERS, delivery)
    write_csv(OUT / "delivery_courses_template.csv", COURSE_HEADERS, delivery_courses)
    write_csv(OUT / "practice_plan_template.csv", PLAN_HEADERS, practice)
    write_csv(OUT / "practice_courses_template.csv", COURSE_HEADERS, practice_courses)
    write_csv(PUBLIC / "delivery_plan_template.csv", PLAN_HEADERS, delivery)
    write_csv(PUBLIC / "delivery_courses_template.csv", COURSE_HEADERS, delivery_courses)
    write_csv(PUBLIC / "practice_plan_template.csv", PLAN_HEADERS, practice)
    write_csv(PUBLIC / "practice_courses_template.csv", COURSE_HEADERS, practice_courses)
    write_milestone_map()
    print(f"CS50x tasks: 101")
    print(f"Delivery tasks: {len(delivery)} across {len({r['week_id'] for r in delivery})} weeks")
    print(f"Practice tasks: {len(practice)} across {len({r['week_id'] for r in practice})} weeks")
    print(f"Wrote import files to {OUT}")


if __name__ == "__main__":
    main()
