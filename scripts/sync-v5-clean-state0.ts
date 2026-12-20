import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { eq, ne } from "drizzle-orm";
import { parsePlanImportCsv, parseCourseTargetsCsv } from "../src/lib/csv-parser";
import { executePlanImport } from "../src/lib/importer";
import { db, closeConnection } from "../src/db";
import {
  plans,
  tasks,
  courses,
  taskProgress,
  studySessions,
  dsaAttempts,
  checkpointAttestations,
  userProfiles,
} from "../src/db/schema";
import { resetAllProgress } from "./reset-progress";

interface TrackConfig {
  name: string;
  slug: string;
  title: string;
  planCsvPath: string;
  coursesCsvPath: string;
  expectedTasks: number;
  expectedCourses: number;
  active: boolean;
}

const TRACKS: TrackConfig[] = [
  {
    name: "CS50x 12-Week Foundation (V5)",
    slug: "cs50x-2026-foundation-12-week",
    title: "Harvard CS50x 2026 — Foundations (V5)",
    planCsvPath: "data/cs50x_12_weeks/plan_template.csv",
    coursesCsvPath: "data/cs50x_12_weeks/courses_template.csv",
    expectedTasks: 101,
    expectedCourses: 1,
    active: true,
  },
  {
    name: "Product Engineer Core 33 Weeks (V5 + Audit Patch)",
    slug: "product-engineer-33-week",
    title: "Product Engineer — 33-Week Core (V5)",
    planCsvPath: "data/core_33_weeks/plan_template.csv",
    coursesCsvPath: "data/core_33_weeks/courses_template.csv",
    expectedTasks: 595,
    expectedCourses: 20,
    active: false,
  },
  {
    name: "Optional AI/FDE 6-Week Elective (V5 + Audit Patch)",
    slug: "product-engineer-ai-fde-optional-6-week",
    title: "Optional AI / FDE Elective — 6 Weeks (V5)",
    planCsvPath: "data/optional_ai_fde_6_weeks/plan_template.csv",
    coursesCsvPath: "data/optional_ai_fde_6_weeks/courses_template.csv",
    expectedTasks: 70,
    expectedCourses: 13,
    active: false,
  },
];

async function main() {
  console.log("🚀 Syncing StudyDock V5 + WhatsApp Audit Patch and resetting to State 0...");

  for (const track of TRACKS) {
    const planPath = path.resolve(process.cwd(), track.planCsvPath);
    const coursesPath = path.resolve(process.cwd(), track.coursesCsvPath);

    assert(fs.existsSync(planPath), `Missing ${planPath}`);
    assert(fs.existsSync(coursesPath), `Missing ${coursesPath}`);

    const planResult = parsePlanImportCsv(fs.readFileSync(planPath, "utf-8"));
    assert(planResult.success, `${track.name} plan CSV errors: ${JSON.stringify(planResult.errors)}`);
    assert.equal(planResult.data.length, track.expectedTasks, `${track.name}: expected ${track.expectedTasks} tasks`);

    const coursesResult = parseCourseTargetsCsv(fs.readFileSync(coursesPath, "utf-8"));
    assert(coursesResult.success, `${track.name} courses CSV errors: ${JSON.stringify(coursesResult.errors)}`);
    assert.equal(coursesResult.data.length, track.expectedCourses, `${track.name}: expected ${track.expectedCourses} courses`);

    const res = await executePlanImport(planResult.data, coursesResult.data);
    console.log(`✓ ${track.name}: ${res.message}`);
  }

  // Activate CS50x Week 1 as the starting plan; archive other tracks until reached
  await db.transaction(async (tx) => {
    for (const track of TRACKS) {
      await tx
        .update(plans)
        .set({
          title: track.title,
          archivedAt: track.active ? null : new Date(),
        })
        .where(eq(plans.slug, track.slug));
    }

    await tx
      .update(userProfiles)
      .set({
        bio: "Product Engineer → AI/FDE V5 Track (Starting CS50x Week 1)",
        updatedAt: new Date(),
      })
      .where(eq(userProfiles.id, 1));
  });

  // Reset all progress tables cleanly to State 0
  await resetAllProgress();

  // Verify final DB counts and clean State 0
  const allTasks = await db.query.tasks.findMany();
  const allCourses = await db.query.courses.findMany();
  const nonZeroTasks = await db.query.taskProgress.findMany({
    where: ne(taskProgress.status, "not_started"),
  });
  const sessions = await db.query.studySessions.findMany();
  const dsa = await db.query.dsaAttempts.findMany();
  const checkpoints = await db.query.checkpointAttestations.findMany();

  assert.equal(allTasks.filter((t) => !t.archivedAt).length, 766, "Expected 766 active tasks across V5 tracks");
  assert.equal(allCourses.length, 34, "Expected 34 course goals across V5 tracks");
  assert.equal(nonZeroTasks.length, 0, "Expected 0 started/completed tasks in State 0");
  assert.equal(sessions.length, 0, "Expected 0 study sessions in State 0");
  assert.equal(dsa.length, 0, "Expected 0 DSA attempts in State 0");
  assert.equal(checkpoints.length, 0, "Expected 0 checkpoint attestations in State 0");

  console.log("✅ Verified State 0: 766 tasks, 34 courses, 0 completed, 0 sessions, active plan = CS50x Week 1.");
}

main()
  .catch((err) => {
    console.error("❌ V5 sync/reset failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeConnection();
  });
