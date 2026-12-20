# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Software engineers, product engineers, and technical self-learners executing intensive multi-month study curricula (v18.1 locked scope: CS50x P1–P12 on its own, then one product tested against a manual workflow and transferred to a second team, 36 LeetCode problems, 15–20 focused hours a week).

## Product Purpose
StudyDock is a local-first engineering curriculum execution engine and learning harness. It converts ambitious learning intent into auditable, sustained technical mastery through structured sprint roadmaps, spaced retrieval cadences, 60fps optimistic Kanban execution, focus session telemetry, algorithmic practice tracking, and mandatory exit gatekeepers.

## Positioning
An auditable, local-first learning harness engineered with zero telemetry, direct PostgreSQL persistence, and zero cloud dependency. Unlike gamified consumer trackers or generic todo apps, StudyDock enforces engineering rigor: mandatory exit checkpoint attestations, non-destructive syllabus CSV diffing, formula-injection defense, and complete SQL snapshot backups.

## Operating Context
- Local web browser running on desktop and mobile viewports.
- Docker Compose or native PostgreSQL 16 with Drizzle ORM.
- Daily workflows: sprint task execution on Kanban board, focus timer tracking, algorithmic drill logging, and weekly checkpoint sign-offs.

## Capabilities and Constraints
- Local-first architecture (Next.js 14 App Router, TypeScript 5.7, Drizzle ORM 0.39, PostgreSQL 16)
- 100% zero-telemetry boundary (zero outbound network requests or third-party analytics)
- Deterministic syllabus importer with CSV diffing, immutable task IDs (`w01_t01` through `w33_t07`), and OWASP spreadsheet formula sanitization
- 60fps optimistic Kanban board with keyboard navigation and slide-over task drawer
- Focus timer logging with session telemetry and aggregated study metrics
- Algorithmic drill bank (DSA) with 36 curated LeetCode problems, topic tags, difficulty levels, and +7/+14/+30-day spaced reviews after P12
- Curriculum roadmap locked to learning roadmap v18.1 (CS50x P1–P12 exclusive, then one product, F1–F4 field checks, and a second-team transfer), phase milestones, and verified exit gatekeepers
- Sonner toast notification pipeline for all user feedback
- System-respecting dark and light themes with responsive mobile shell

## Brand Commitments
- Name: StudyDock
- Tone: Deliberate, technical, understated, engineering-grade, focused
- Visual identity: Neutral monochrome architectural grounds with precision category indicators (no neon gradients or decorative slop)
- System typography: Geometric sans with tabular figures for metrics and timers

## Evidence on Hand
- Complete V4 parallel curriculum syllabus (46-week illustrative calendar, 31 core competency units C01–C31 [496h budget], 76-problem LeetCode DSA registry, 595 immutable core tasks, 101 CS50x tasks [8h target], and 6-week optional AI/FDE `optional_ai_fde_6_weeks/`)
- Comprehensive test suite (26/26 passing Vitest tests covering parser, exporter, metrics, search, V2 registries, and V4 parallel schedule metadata)
- Migration scripts and seed data for immediate reproduction
- Interactive architecture diagram (`public/docs/studydock-architecture.html`)
- 15-second procedural motion graphics showreel (`assets/showreel-motion.mp4`)

## Product Principles
1. **Local-First & Sovereign**: Learning telemetry and progression data remain strictly local. 0ms lag, direct database transactions, zero cloud tracking.
2. **Honest Rigor over Gamification**: Replace vanity streaks with verified exit gatekeeper sign-offs, algorithm code traces, and genuine practice hours.
3. **Optimistic & Tactile**: Every interaction responds instantly with zero layout shifts, smooth transitions, and keyboard-first access.
4. **Resilience by Design**: Tables, Bento cards, and drawers hold integrity against worst-case data lengths and extreme inputs.
