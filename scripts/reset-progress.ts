import { db, closeConnection } from "../src/db";
import {
  taskProgress,
  courseProgress,
  studySessions,
  dsaAttempts,
  designExercises,
  evidenceLinks,
  checkpointAttestations,
} from "../src/db/schema";
import { sql } from "drizzle-orm";

export async function resetAllProgress() {
  console.log("🧹 Resetting StudyDock user progress to a clean state...");

  await db.transaction(async (tx) => {
    // 1. Reset all task progress
    console.log("Resetting task_progress table...");
    await tx.execute(sql`
      UPDATE task_progress 
      SET 
        status = 'not_started',
        completed_at = NULL,
        confidence = NULL,
        notes = NULL,
        last_updated_at = NOW()
    `);

    // 2. Reset all course progress
    console.log("Resetting course_progress table...");
    await tx.execute(sql`
      UPDATE course_progress 
      SET 
        actual_percent = NULL,
        lessons_completed = NULL,
        minutes_studied = 0,
        exercises_done = NULL,
        last_updated_at = NOW()
    `);

    // 3. Clear study sessions
    console.log("Clearing study_sessions table...");
    await tx.delete(studySessions);

    // 4. Clear DSA attempts
    console.log("Clearing dsa_attempts table...");
    await tx.delete(dsaAttempts);

    // 5. Clear design exercises
    console.log("Clearing design_exercises table...");
    await tx.delete(designExercises);

    // 6. Clear evidence links
    console.log("Clearing evidence_links table...");
    await tx.delete(evidenceLinks);

    // 7. Clear checkpoint attestations
    console.log("Clearing checkpoint_attestations table...");
    await tx.delete(checkpointAttestations);
  });

  console.log("✅ All user progress has been successfully reset to a clean state.");
}

if (require.main === module) {
  resetAllProgress()
    .catch((err) => {
      console.error("❌ Failed to reset progress:", err);
      process.exit(1);
    })
    .finally(async () => {
      await closeConnection();
      process.exit(0);
    });
}
