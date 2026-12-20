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
    name: "CS50x 12-Week Foundation (v18.1 Stage 1)",
    slug: "cs50x-2026-foundation-12-week",
    title: "Harvard CS50x 2026 — Stage 1 exclusive (v18.1 locked)",
    planCsvPath: "data/cs50x_12_weeks/plan_template.csv",
    coursesCsvPath: "data/cs50x_12_weeks/courses_template.csv",
    expectedTasks: 101,
    expectedCourses: 1,
    active: true,
  },
  {
    name: "v18.1 Delivery Stages 2–3",
    slug: "learning-roadmap-v18-1",
    title: "Learning roadmap v18.1 — manual product, AI and field checks",
    planCsvPath: "data/v18.1/import-ready/delivery_plan_template.csv",
    coursesCsvPath: "data/v18.1/import-ready/delivery_courses_template.csv",
    expectedTasks: 77,
    expectedCourses: 14,
    active: false,
  },
  {
    name: "v18.1 Algorithm Practice (36 problems)",
    slug: "learning-roadmap-v18-1-practice",
    title: "Learning roadmap v18.1 — 36 algorithm problems after P12",
    planCsvPath: "data/v18.1/import-ready/practice_plan_template.csv",
    coursesCsvPath: "data/v18.1/import-ready/practice_courses_template.csv",
    expectedTasks: 44,
    expectedCourses: 1,
    active: false,
  },
];

const SUPERSEDED_SLUGS = [
  "product-engineer-33-week",
  "product-engineer-ai-fde-optional-6-week",
];

async function main() {
  console.log("Syncing StudyDock to locked learning roadmap v18.1 and resetting to State 0...");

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

  await db.transaction(async (tx) => {
    for (const track of TRACKS) {
      await tx
        .update(plans)
        .set({
          title: track.title,
          description:
            "Scope locked 19 December 2026. Curriculum and acceptance requirements only. No work is marked complete.",
          archivedAt: track.active ? null : new Date(),
        })
        .where(eq(plans.slug, track.slug));
    }

    for (const slug of SUPERSEDED_SLUGS) {
      await tx
        .update(plans)
        .set({
          archivedAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(plans.slug, slug));
    }

    await tx
      .update(userProfiles)
      .set({
        bio: "Learning roadmap v18.1 locked 19 December 2026. Starting CS50x P1. 15–20 focused hours a week.",
        weeklyTargetHours: 18,
        updatedAt: new Date(),
      })
      .where(eq(userProfiles.id, 1));
  });

  await resetAllProgress();

  const allPlans = await db.query.plans.findMany();
  const activePlans = allPlans.filter((plan) => !plan.archivedAt);
  const activeTasks = (await db.query.tasks.findMany()).filter((task) => !task.archivedAt);
  const v18Tasks = activeTasks.filter((task) =>
    TRACKS.some((track) => activePlans.concat(allPlans).some((plan) => plan.id === task.planId && plan.slug === track.slug))
  );
  const nonZeroTasks = await db.query.taskProgress.findMany({
    where: ne(taskProgress.status, "not_started"),
  });
  const sessions = await db.query.studySessions.findMany();
  const dsa = await db.query.dsaAttempts.findMany();
  const checkpoints = await db.query.checkpointAttestations.findMany();
  const allCourses = await db.query.courses.findMany();

  const cs50 = allPlans.find((plan) => plan.slug === "cs50x-2026-foundation-12-week");
  const delivery = allPlans.find((plan) => plan.slug === "learning-roadmap-v18-1");
  const practice = allPlans.find((plan) => plan.slug === "learning-roadmap-v18-1-practice");

  assert(cs50 && !cs50.archivedAt, "CS50x must be the active plan");
  assert(delivery?.archivedAt, "Delivery plan must stay archived until P12");
  assert(practice?.archivedAt, "Practice plan must stay archived until P12");
  assert.equal(activePlans.length, 1, "Exactly one active plan");
  assert.equal(
    activeTasks.filter((task) => task.planId === cs50.id).length,
    101,
    "Expected 101 active CS50x tasks"
  );
  assert.equal(
    activeTasks.filter((task) => task.planId === delivery!.id).length,
    77,
    "Expected 77 delivery tasks"
  );
  assert.equal(
    activeTasks.filter((task) => task.planId === practice!.id).length,
    44,
    "Expected 44 practice tasks"
  );
  assert.equal(nonZeroTasks.length, 0, "Expected 0 started/completed tasks in State 0");
  assert.equal(sessions.length, 0, "Expected 0 study sessions in State 0");
  assert.equal(dsa.length, 0, "Expected 0 DSA attempts in State 0");
  assert.equal(checkpoints.length, 0, "Expected 0 checkpoint attestations in State 0");

  const v18CourseCount = allCourses.filter((course) =>
    [cs50.id, delivery!.id, practice!.id].includes(course.planId)
  ).length;
  assert.equal(v18CourseCount, 16, "Expected 16 v18.1 course goals");

  console.log(
    `Verified State 0: CS50x active with 101 tasks; delivery 77 and practice 44 archived until P12; ${v18Tasks.length} v18 tasks loaded; 0 completed.`
  );
}

main()
  .catch((err) => {
    console.error("v18.1 sync/reset failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeConnection();
  });
