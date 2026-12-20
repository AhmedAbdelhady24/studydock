import fs from "node:fs";
import path from "node:path";
import { parsePlanImportCsv, parseCourseTargetsCsv } from "../src/lib/csv-parser";
import { executePlanImport } from "../src/lib/importer";
import { db, closeConnection } from "../src/db";
import { plans, userProfiles } from "../src/db/schema";
import { eq } from "drizzle-orm";

export async function switchToCS50x() {
  console.log("🎓 Switching active plan to Harvard CS50x Foundation (12-Week)...");

  const planPath = path.resolve(process.cwd(), "data/cs50x_12_weeks/plan_template.csv");
  const coursesPath = path.resolve(process.cwd(), "data/cs50x_12_weeks/courses_template.csv");

  if (!fs.existsSync(planPath) || !fs.existsSync(coursesPath)) {
    throw new Error("CS50x template files not found in data/cs50x_12_weeks/");
  }

  const planCsv = fs.readFileSync(planPath, "utf-8");
  const coursesCsv = fs.readFileSync(coursesPath, "utf-8");

  const planResult = parsePlanImportCsv(planCsv);
  if (!planResult.success) {
    throw new Error(`Plan CSV errors: ${JSON.stringify(planResult.errors)}`);
  }

  const coursesResult = parseCourseTargetsCsv(coursesCsv);
  if (!coursesResult.success) {
    throw new Error(`Courses CSV errors: ${JSON.stringify(coursesResult.errors)}`);
  }

  console.log(`✓ Parsed ${planResult.data.length} tasks and ${coursesResult.data.length} courses for CS50x.`);

  // Execute transactional import of CS50x
  const importResult = await executePlanImport(planResult.data, coursesResult.data);
  console.log(`✓ Import executed: ${importResult.message}`);

  // Archive 33-week plan and activate CS50x plan
  await db.transaction(async (tx) => {
    // 1. Archive core 33-week plan
    await tx
      .update(plans)
      .set({ archivedAt: new Date() })
      .where(eq(plans.slug, "product-engineer-33-week"));

    // 2. Unarchive CS50x plan and set friendly title
    await tx
      .update(plans)
      .set({
        archivedAt: null,
        title: "Harvard CS50x 2026 — Foundations",
      })
      .where(eq(plans.slug, "cs50x-2026-foundation-12-week"));

    // 3. Update user profile bio
    await tx
      .update(userProfiles)
      .set({
        bio: "Harvard CS50x 2026 Foundations Track",
      })
      .where(eq(userProfiles.id, 1));
  });

  console.log("✅ Successfully activated Harvard CS50x Foundation plan!");
}

if (require.main === module) {
  switchToCS50x()
    .catch((err) => {
      console.error("❌ Failed to switch to CS50x:", err);
      process.exit(1);
    })
    .finally(async () => {
      await closeConnection();
      process.exit(0);
    });
}
