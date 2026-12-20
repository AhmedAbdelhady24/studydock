import fs from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";
import { stringify } from "csv-stringify/sync";
import { db, closeConnection } from "../src/db";
import { tasks, plans } from "../src/db/schema";
import { eq, and, sql } from "drizzle-orm";

const MOVED_TASK_IDS = [
  "product-engineer-33-week-w01-vid-2c9ec9dab443",
  "product-engineer-33-week-w01-vid-b1ae2436c063",
  "product-engineer-33-week-w01-vid-95ad30c3de1f",
];

// Fallback previous renamed IDs in case they were already saved with -w02-
const PREV_RENAMED_IDS = [
  "product-engineer-33-week-w02-vid-2c9ec9dab443",
  "product-engineer-33-week-w02-vid-b1ae2436c063",
  "product-engineer-33-week-w02-vid-95ad30c3de1f",
];

export async function moveVideosToWeek2() {
  console.log("📦 Moving Execution Context, Call Stack, and Callbacks videos to Week 2 with immutable IDs...");

  const csvPaths = [
    path.resolve(process.cwd(), "data/core_33_weeks/plan_template.csv"),
    path.resolve(process.cwd(), "data/import-ready/plan_template.csv"),
    path.resolve(process.cwd(), "public/learning-data/plan_template.csv"),
  ];

  for (const csvPath of csvPaths) {
    if (!fs.existsSync(csvPath)) continue;
    console.log(`Updating ${path.relative(process.cwd(), csvPath)}...`);
    const raw = fs.readFileSync(csvPath, "utf-8");
    const rows: any[] = parse(raw, { columns: true, skip_empty_lines: true });

    // Normalize any previously renamed task_ids back to immutable IDs
    rows.forEach((r) => {
      const prevIdx = PREV_RENAMED_IDS.indexOf(r.task_id);
      if (prevIdx !== -1) {
        r.task_id = MOVED_TASK_IDS[prevIdx];
      }
    });

    // Find Week 2 template row to copy week-level metadata
    const w2Sample = rows.find((r) => r.week_id === "product-engineer-33-week-w02");
    if (!w2Sample) {
      console.warn("Could not find product-engineer-33-week-w02 sample row in", csvPath);
      continue;
    }

    // Identify rows to move
    const rowsToMove = rows.filter((r) => MOVED_TASK_IDS.includes(r.task_id));
    const remainingRows = rows.filter((r) => !MOVED_TASK_IDS.includes(r.task_id));

    // Sort rowsToMove according to MOVED_TASK_IDS order
    rowsToMove.sort((a, b) => MOVED_TASK_IDS.indexOf(a.task_id) - MOVED_TASK_IDS.indexOf(b.task_id));

    // Update metadata on moved rows
    rowsToMove.forEach((r, idx) => {
      r.plan_slug = w2Sample.plan_slug;
      r.week_id = w2Sample.week_id;
      r.week_number = w2Sample.week_number;
      r.week_title = w2Sample.week_title;
      r.phase = w2Sample.phase;
      r.phase_title = w2Sample.phase_title;
      r.primary_courses = w2Sample.primary_courses;
      r.concepts = w2Sample.concepts;
      r.exit_criteria = w2Sample.exit_criteria;
      r.target_hours = w2Sample.target_hours;
      r.source_anchor = w2Sample.source_anchor;
      r.task_id = MOVED_TASK_IDS[idx]; // Preserve immutable task_id
      r.sort_order = String(idx + 1); // 1, 2, 3 in Week 2
    });

    // Re-index remaining Week 1 video tasks (sort_order 1..5)
    let w1VideoSort = 1;
    remainingRows
      .filter((r) => r.week_id === "product-engineer-33-week-w01" && r.task_id.includes("-vid-"))
      .forEach((r) => {
        r.sort_order = String(w1VideoSort++);
      });

    // Re-index Week 2 video tasks (start from sort_order 4..)
    let w2VideoSort = 4;
    remainingRows
      .filter((r) => r.week_id === "product-engineer-33-week-w02" && r.task_id.includes("-vid-"))
      .forEach((r) => {
        r.sort_order = String(w2VideoSort++);
      });

    // Reassemble rows preserving week sequence
    const updatedRows = [
      ...remainingRows.filter((r) => r.week_id === "product-engineer-33-week-w01"),
      ...rowsToMove,
      ...remainingRows.filter((r) => r.week_id !== "product-engineer-33-week-w01"),
    ];

    const outCsv = stringify(updatedRows, { header: true });
    fs.writeFileSync(csvPath, outCsv, "utf-8");
    console.log(`✓ Updated ${updatedRows.length} rows in ${path.relative(process.cwd(), csvPath)}`);
  }

  // Update scheduled_video_metadata.csv
  const scheduledPaths = [
    path.resolve(process.cwd(), "data/audit/scheduled_video_metadata.csv"),
    path.resolve(process.cwd(), "public/learning-data/scheduled_video_metadata.csv"),
  ];

  for (const sPath of scheduledPaths) {
    if (!fs.existsSync(sPath)) continue;
    const raw = fs.readFileSync(sPath, "utf-8");
    const rows: any[] = parse(raw, { columns: true, skip_empty_lines: true });

    rows.forEach((r) => {
      // If task_id was renamed to w02, revert it to w01
      const prevIdx = PREV_RENAMED_IDS.indexOf(r.task_id);
      if (prevIdx !== -1) {
        r.task_id = MOVED_TASK_IDS[prevIdx];
      }

      if (MOVED_TASK_IDS.includes(r.task_id)) {
        r.week_id = "product-engineer-33-week-w02";
        r.week_number = "2";
      }
    });

    fs.writeFileSync(sPath, stringify(rows, { header: true }), "utf-8");
    console.log(`✓ Updated scheduled video metadata in ${path.relative(process.cwd(), sPath)}`);
  }

  // Update Database records for product-engineer-33-week
  const plan = await db.query.plans.findFirst({
    where: eq(plans.slug, "product-engineer-33-week"),
  });

  if (plan) {
    console.log(`Updating DB tasks for planId: ${plan.id}...`);

    await db.transaction(async (tx) => {
      // First normalize any previously renamed task_ids in tasks and task_progress
      for (let i = 0; i < MOVED_TASK_IDS.length; i++) {
        await tx.execute(sql`
          UPDATE tasks
          SET task_id = ${MOVED_TASK_IDS[i]}
          WHERE plan_id = ${plan.id} AND task_id = ${PREV_RENAMED_IDS[i]}
        `);
        await tx.execute(sql`
          UPDATE task_progress
          SET task_id = ${MOVED_TASK_IDS[i]}
          WHERE task_id = ${PREV_RENAMED_IDS[i]}
        `);
      }

      // 1. Shift existing Week 2 video tasks sort_order by +3 (for tasks not in MOVED_TASK_IDS)
      const existingW2Videos = await tx.query.tasks.findMany({
        where: and(
          eq(tasks.planId, plan.id),
          eq(tasks.weekId, "product-engineer-33-week-w02")
        ),
      });

      const w2VideosToShift = existingW2Videos
        .filter((t) => t.taskId.includes("-vid-") && !MOVED_TASK_IDS.includes(t.taskId))
        .sort((a, b) => a.sortOrder - b.sortOrder);

      for (let i = 0; i < w2VideosToShift.length; i++) {
        await tx
          .update(tasks)
          .set({ sortOrder: i + 4 }) // 4..14
          .where(eq(tasks.id, w2VideosToShift[i].id));
      }

      // 2. Move the 3 tasks to Week 2 with sort_order 1, 2, 3
      for (let i = 0; i < MOVED_TASK_IDS.length; i++) {
        const id = MOVED_TASK_IDS[i];
        await tx.execute(sql`
          UPDATE tasks
          SET 
            week_id = 'product-engineer-33-week-w02',
            task_id = ${id},
            sort_order = ${i + 1}
          WHERE plan_id = ${plan.id} AND task_id = ${id}
        `);
      }

      // 3. Re-index remaining Week 1 video tasks sort_order 1..5
      const remainingW1Videos = await tx.query.tasks.findMany({
        where: and(
          eq(tasks.planId, plan.id),
          eq(tasks.weekId, "product-engineer-33-week-w01")
        ),
      });

      const vids = remainingW1Videos
        .filter((t) => t.taskId.includes("-vid-"))
        .sort((a, b) => a.sortOrder - b.sortOrder);

      for (let i = 0; i < vids.length; i++) {
        await tx
          .update(tasks)
          .set({ sortOrder: i + 1 })
          .where(eq(tasks.id, vids[i].id));
      }
    });

    console.log("✓ Database tasks successfully re-pointed to Week 2!");
  }

  console.log("✅ Execution Context, Call Stack, and Callbacks videos successfully moved to Week 2.");
}

if (require.main === module) {
  moveVideosToWeek2()
    .catch((err) => {
      console.error("❌ Failed to move videos:", err);
      process.exit(1);
    })
    .finally(async () => {
      await closeConnection();
      process.exit(0);
    });
}
