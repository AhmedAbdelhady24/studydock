# Proposed minimal resource patch for StudyDock V5 (review only)

**Status: PROPOSAL — no changes to the canonical ZIP or imported CSV.**

## Do not change

- 12-week CS50x foundation (+ optional two buffer weeks)
- 33-week Product Engineer core
- Six-week optional FDE elective
- All existing task IDs, course IDs, `plan_slug`s and `week_id`s
- `required` flags, scheduled local-video references, DSA registry and course-purchase decision
- The existing FeedbackHub scope and production/testing milestones

## Existing checkpoints to enrich, not duplicate

### Core Week 6–7 — browser/HTML/CSS

**Reference:** https://developer.chrome.com/docs/modern-web-guidance

> When debugging or reviewing your own HTML/CSS implementation, consult one relevant Modern Web Guidance page on semantics, browser compatibility, accessibility or performance. Capture a before/after code change and explain the browser-platform rule. Finish the exercise independently; do not outsource it to an agent.

### Core Week 25 — browser tests and web quality

**Reuse the same reference.** Review one accessibility/compatibility issue through a test or manual reproduction, fix it, and preserve regression evidence. No new task.

### FDE Week 3 — AI feature and human review

**Reference:** https://ai-sdk.dev/docs/ai-sdk-ui/overview

> Compare the official AI SDK UI examples against the exact installed SDK version before building streaming or tool state. Because current default docs target v7 and the owned course targets v6, document the package version, version-compatible API surface, error/retry state and user override. Continue using mocks/local inference if provider cost is unapproved.

### FDE Week 4 — retrieval and tools

**Reference:** https://cs329z.stanford.edu/

> Study selected Stanford CS329Z material on retrieval-augmented generation and tool/function calling. Relate one insight to FeedbackHub's permission-checked retrieval or tool approval; document the trade-off and demonstrate a negative authorization test. Do **not** enroll in or complete the full course.

### FDE Week 5 — evaluation and regression safety

**Reference:** https://developers.googleblog.com/the-anatomy-of-harness-engineering-how-to-evaluate-iterate-and-guard-ai-coding-agents/

> Add three **behavioral eval assertions** to the existing agent evaluation suite and report their pass/fail status beside end-to-end task metrics. Examples: authorization before retrieval, explicit approval before a sensitive tool call, and verification/validation before completion. Keep synthetic data labelled synthetic.

## Acceptance criteria for final import bundle

1. Every pre-existing task ID and course goal ID is unchanged; no new mandatory work.
2. No new video viewing requirements or purchases.
3. The new references are clearly marked **optional or supporting** and placed in existing weekly checkpoints.
4. DSA/problem registry counts and official CS50x requirements are untouched.
5. Existing task-description changes, if any, are shown in a **diff** before staging import; don't assume StudyDock upserts descriptions safely.
6. Final bundle passes schema/encoding/ID validators and preserves a rollback copy of V5.

## Privacy

This patch does not contain the WhatsApp export, phone numbers, credentials, customer records, account links or private shortened URLs.
