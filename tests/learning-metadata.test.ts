// @vitest-environment node
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { parse } from "csv-parse/sync";
import { getLearningMetadata, getTaskVideo, getV4ScheduleMetadata, getFdeMetadata, getV18ScheduleMetadata } from "../src/lib/learning-metadata";

describe("verified learning bundle integration", () => {
  it("reconciles every scheduled duration and weekly viewing sum against the catalog", () => {
    const data = getLearningMetadata();
    const videos = new Map(data.videos.map((row) => [row.relative_path, row]));
    expect(videos.size).toBe(2176);
    expect(data.assignments).toHaveLength(312);
    for (const row of data.assignments) {
      expect(videos.get(row.relative_path)?.duration_seconds).toBe(row.duration_seconds);
      expect(videos.get(row.relative_path)?.probe_status).toBe("success");
    }
    for (const week of data.weeks) {
      const assignments = data.assignments.filter((row) => row.week_id === week.week_id);
      const hours = (required: string) => assignments.filter((row) => row.required === required).reduce((sum, row) => sum + row.duration_seconds, 0) / 3600;
      expect(hours("true")).toBeCloseTo(week.required_viewing_hours, 7);
      expect(hours("false")).toBeCloseTo(week.optional_viewing_hours, 7);
      expect(week.status).toBe("UNVERIFIED");
    }
    expect(data.dsaSlots).toHaveLength(75);
  });

  it("does not attach snapshot video metadata to another plan or an edited resource", () => {
    const data = getLearningMetadata();
    const row = data.assignments[0];
    const task = { taskId: row.task_id, required: true, description: `Local inventory-listed file: ${row.source_video_reference} | Study` };
    expect(getTaskVideo(data.planSlug, task)?.durationSeconds).toBe(row.duration_seconds);
    expect(getTaskVideo("another-plan", task)).toBeNull();
    expect(getTaskVideo(data.planSlug, { ...task, description: "Different lesson" })).toBeNull();
    expect(getTaskVideo(data.planSlug, { ...task, required: false })).toBeNull();
  });

  it("keeps the damaged unscheduled video unknown rather than reporting zero minutes", () => {
    const data = getLearningMetadata();
    const failed = data.videos.filter((row) => row.probe_status === "invalid_media");
    expect(failed).toHaveLength(1);
    expect(failed[0].duration_seconds).toBeNull();
    expect(data.assignments.some((row) => row.relative_path === failed[0].relative_path)).toBe(false);
    const corrections = parse(fs.readFileSync("public/learning-data/dsa_count_metadata_patch_PROPOSAL_ONLY.csv", "utf8"), { columns: true });
    expect(corrections.map((row: { week_number: string }) => Number(row.week_number))).toEqual([10, 15, 31, 32, 33]);
  });

  it("loads and validates the complete V4 parallel schedule metadata", () => {
    const v4 = getV4ScheduleMetadata();
    expect(v4.calendar).toHaveLength(46);
    expect(v4.units).toHaveLength(31);
    expect(v4.crosswalk).toHaveLength(595);
    expect(v4.dsa).toHaveLength(76);

    // Verify track distribution
    const parallelWeeks = v4.calendar.filter((c) => c.track === "CS50x + Core");
    expect(parallelWeeks).toHaveLength(23);
    const flexBuffers = v4.calendar.filter((c) => c.track === "FLEX BUFFER");
    expect(flexBuffers).toHaveLength(3);

    // Verify unit targets
    expect(v4.units.every((u) => u.target_total_hours === 16)).toBe(true);

    // Verify crosswalk mapping
    const unitCodes = new Set(v4.units.map((u) => u.core_unit));
    expect(v4.crosswalk.every((c) => unitCodes.has(c.recommended_core_unit))).toBe(true);
  });

  it("loads and validates the locked v18.1 schedule metadata", () => {
    const v18 = getV18ScheduleMetadata();
    expect(v18.version).toBe("v18.1");
    expect(v18.status).toBe("locked");
    expect(v18.milestones).toHaveLength(20);
    expect(v18.fieldChecks.map((row) => row.check_id)).toEqual(["F1", "F2", "F3", "F4"]);
    expect(v18.dsa).toHaveLength(36);
    expect(new Set(v18.dsa.map((row) => row.leetcode_id)).size).toBe(36);
    expect(v18.evalCases).toHaveLength(20);
    expect(v18.evalCases.every((row) => row.observed_result === "" && row.pass_fail === "")).toBe(true);
    expect(v18.fieldChecks.every((row) => row.status === "" && row.result === "")).toBe(true);
  });

  it("loads and validates the complete V3 FDE elective metadata", () => {
    const fde = getFdeMetadata();
    expect(fde.roles).toHaveLength(10);
    expect(fde.evidence).toHaveLength(18);
    expect(fde.evalCases).toHaveLength(20);
    expect(fde.workload).toHaveLength(6);

    expect(fde.roles.every((r) => r.progress_status === "NOT_ASSESSED")).toBe(true);
    expect(fde.evidence.every((e) => e.status === "NOT_STARTED")).toBe(true);
    expect(fde.evalCases.every((c) => c.observed_result === "" && c.pass_fail === "")).toBe(true);
    expect(fde.workload.every((w) => w.total_est_h === 16 && w.target_h === 16)).toBe(true);
  });
});
