<h3 align="center">
  <img src="public/icon.svg" alt="StudyDock" width="80"><br>
  StudyDock<br>
  <sub>Local-First Engineering Tracker & Curriculum Studio</sub>
</h3>

<p align="center">
  <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-14.2%20App%20Router-black?logo=next.js&logoColor=white" alt="Next.js"></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-Strict%205.7-3178C6?logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://orm.drizzle.team"><img src="https://img.shields.io/badge/ORM-Drizzle%200.39-C5F74F?logo=drizzle&logoColor=black" alt="Drizzle ORM"></a>
  <a href="https://www.postgresql.org"><img src="https://img.shields.io/badge/Database-PostgreSQL%2016-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL"></a>
  <a href="https://vitest.dev"><img src="https://img.shields.io/badge/Tests-36%2F36%20Passing-6E9F18?logo=vitest&logoColor=white" alt="Vitest"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-34A853" alt="License"></a>
  <img src="https://img.shields.io/badge/Telemetry-Zero%20(Local%20Only)-blueviolet" alt="Zero Telemetry">
</p>

<p align="center">
  <a href="assets/showreel-motion.mp4">
    <img src="assets/showreel-motion.gif" alt="StudyDock 15-second Product Motion Film" width="840">
  </a>
</p>
<p align="center">
  <em>15-Second Product Motion Film · <a href="assets/showreel-motion.mp4">Watch High-Res MP4</a> · <a href="public/docs/studydock-architecture.html">Interactive Architecture</a></em>
</p>

**StudyDock** is an open, local-first workbench engineered to track intensive software engineering curricula without cloud lock-in, data leaks, or vanity metrics. Backed by PostgreSQL 16, it pairs daily execution tools (60fps Kanban, focus timer telemetry, DSA problem tracking) with long-horizon curriculum version control.

---

## Key Features

- **⚡ 60fps Kanban Workbench**: Optimistic drag-and-drop task orchestration (*To Do*, *In Progress*, *Done*), slide-over detail drawer, and category filtering (*Course*, *Implementation*, *DSA*, *Design*, *Quality*, *Review*, *Checkpoint*, *Other*).
- **⏱️ Focus Session Telemetry**: Integrated digital stopwatch with 1-click recording, manual session audit logs, and weekly target vs. actual hours reconciliation.
- **🧠 DSA Drill Tracker**: 36 curated LeetCode problem bank from locked roadmap v18.1, difficulty metrics, spaced review schedules (+7, +14, +30 days), and editorial-free solve rate evaluation. The list starts after CS50x P12.
- **🗺️ Curriculum Engine & Gatekeeper**: v18.1 locked curriculum (CS50x P1–P12 exclusive, then one product, F1–F4 field checks, and a second-team transfer) requiring mandatory exit checkpoint attestations before advancing.
- **📚 Verified Learning Library**: `/library` surfaces measured video workloads, the course inventory, v18.1 post-CS50x milestones, required field checks F1–F4, and the C01–C20 evaluation cases — read from CSV metadata through `/api/library`, `/api/schedule` and `/api/fde`.
- **🔄 Deterministic CSV Sync**: Safe syllabus updates via immutable task IDs (`w01_t01`), external schedule crosswalks, formula-injection defense, and non-destructive re-imports.
- **🔒 Zero Telemetry & 100% Offline**: Runs exclusively on `localhost` with persistent Docker volume storage and zero external network dependencies.

---

## Visual Overview

<p align="center">
  <a href="screenshots/01_today_drawer.png"><img src="screenshots/01_today_drawer.png" width="48%" alt="Today Workbench & Drawer"></a>
  <a href="screenshots/02_roadmap.png"><img src="screenshots/02_roadmap.png" width="48%" alt="Curriculum Roadmap Pipeline"></a>
</p>
<p align="center">
  <a href="screenshots/05_dsa.png"><img src="screenshots/05_dsa.png" width="48%" alt="DSA Problem Bank"></a>
  <a href="screenshots/07_analytics.png"><img src="screenshots/07_analytics.png" width="48%" alt="Study Hours Analytics"></a>
</p>

---

## Videos & Architecture

- **15s Product Motion Film**: [Watch MP4](assets/showreel-motion.mp4) · [Preview GIF](assets/showreel-motion.gif) · [Interactive HTML](videos/showreel-motion/index.html)
- **Interactive System Architecture**: [Explore Live SVG Diagram](public/docs/studydock-architecture.html) · [Diagram GIF](assets/studydock-architecture.gif)
- **Product Setup Walkthrough**: [Watch MP4](assets/studydock-demo.mp4) · [Setup GIF](assets/studydock-setup-and-demo.gif)
- **Architecture Video Tour**: [Watch MP4](assets/studydock-architecture.mp4)

---

## Quickstart

Requires **Docker** (or Node.js 20+ and pnpm 9+).

### Option A: Complete Docker Compose (Fastest)

```bash
git clone https://github.com/AhmedAbdelhady24/studydock.git
cd studydock
docker compose up --build -d
open http://127.0.0.1:3000
```

### Option B: Local Host Development

```bash
# 1. Start isolated PostgreSQL database (bound to 127.0.0.1:5433)
docker compose up -d db

# 2. Install dependencies & apply schema
pnpm install
pnpm db:migrate

# 3. Load the current v18.1 curriculum (CS50x Stage 1 active)
#    WARNING: resets all progress, sessions and attestations to a clean State 0.
npx tsx scripts/sync-v18-1-clean-state0.ts

# 4. Start development server
pnpm dev
```

Visit [http://127.0.0.1:3000](http://127.0.0.1:3000). If port 3000 is already taken, use `pnpm dev -p 3001`.

Step 3 loads the locked v18.1 state: CS50x Stage 1 active (12 weeks, 101 tasks), with the delivery stages (77 tasks) and the 36-problem algorithm practice track (44 tasks) archived until P12 is signed off. `pnpm db:seed` instead loads the legacy 33-week syllabus and is kept only for reproducing older imports.

---

## Operational Commands

| Command | Action |
|---|---|
| `pnpm dev` | Start development server on `localhost:3000` (`-p <port>` to override) |
| `pnpm build` | Production build (`next build`) |
| `pnpm lint` | Run Next.js ESLint checks |
| `pnpm test` | Run Vitest unit & integration test suite (36/36 passing) |
| `pnpm test:e2e` | Playwright entry point — **not wired up yet** (no config or specs; currently exits with "No tests found") |
| `pnpm test:ui-eval` | Run the scripted UI evaluation harness |
| `pnpm typecheck` | Run TypeScript strict compiler verification |
| `pnpm audit` | Fallow codebase intelligence audit (`pnpm fallow` for the raw CLI) |
| `pnpm db:migrate` | Apply pending Drizzle schema migrations to PostgreSQL |
| `pnpm db:push` | Push the Drizzle schema directly without generating a migration |
| `pnpm db:seed` | Load the **legacy** 33-week syllabus and course targets |
| `pnpm db:backup` | Export atomic timestamped SQL dump to `./backups/` |
| `pnpm db:restore` | Restore database snapshot (`bash scripts/db-restore.sh <file>`) |
| `npx tsx scripts/sync-v18-1-clean-state0.ts` | Load the current v18.1 curriculum — **resets all progress** |
| `npx tsx scripts/switch-to-cs50x.ts` | Switch the active plan to CS50x Stage 1 (keeps progress) |

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.7 (Strict Mode)
- **Database**: PostgreSQL 16 (Dockerized, persistent volume)
- **ORM**: Drizzle ORM 0.39 (`drizzle-kit`)
- **Styling**: Tailwind CSS, Lucide Icons, Sonner Toasts
- **Testing**: Vitest, Playwright, Fallow Codebase Intelligence

---

## License & Disclaimer

MIT License. See [LICENSE](LICENSE) for details.

StudyDock is an independent, local-first open-source productivity workbench designed for individual self-directed study and deliberate software engineering practice.
