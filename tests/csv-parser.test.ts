import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { parsePlanImportCsv, parseCourseTargetsCsv } from "../src/lib/csv-parser";

describe("StudyDock CSV Parser & Data Contract", () => {
  const fixturesDir = path.resolve(__dirname, "../data/import");
  const planCsvPath = path.join(fixturesDir, "plan_import.csv");
  const coursesCsvPath = path.join(fixturesDir, "course_targets.csv");

  it("should successfully parse the canonical 33-week plan fixture (33 weeks, 231 tasks)", () => {
    const csvContent = fs.readFileSync(planCsvPath, "utf-8");
    const result = parsePlanImportCsv(csvContent);

    expect(result.success).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.data).toHaveLength(231);

    // Verify exactly 33 distinct weeks
    const distinctWeeks = new Set(result.data.map((r) => r.week_id));
    expect(distinctWeeks.size).toBe(33);

    // Verify task categories
    const checkpoints = result.data.filter((r) => r.category === "checkpoint");
    expect(checkpoints).toHaveLength(33);

    const dsaTasks = result.data.filter((r) => r.category === "dsa");
    expect(dsaTasks).toHaveLength(33);

    const designTasks = result.data.filter((r) => r.category === "design");
    expect(designTasks).toHaveLength(33);

    const implementationTasks = result.data.filter((r) => r.category === "implementation");
    expect(implementationTasks).toHaveLength(66);
  });

  it("should successfully parse the course targets fixture (16 course targets)", () => {
    const csvContent = fs.readFileSync(coursesCsvPath, "utf-8");
    const result = parseCourseTargetsCsv(csvContent);

    expect(result.success).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.data).toHaveLength(16);

    const kinds = new Set(result.data.map((r) => r.coverage_kind));
    expect(kinds.has("percentage")).toBe(true);
  });

  it("should reject CSV with missing required headers", () => {
    const invalidCsv = "week_id,task_id\nw01,t01\n";
    const result = parsePlanImportCsv(invalidCsv);

    expect(result.success).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.errors[0].message).toContain("Missing required header");
  });

  it("should reject invalid category with exact row and column diagnostics", () => {
    const sampleCsv = `plan_slug,week_id,week_number,week_title,phase,phase_title,primary_courses,concepts,exit_criteria,target_hours,source_anchor,task_id,category,task_title,description,required,sort_order,dsa_target_count,initial_checked
test-plan,test-w01,1,Week 1,I,Phase 1,Course,Concepts,Exit,10,w01,task-01,unsupported_category,Title,Desc,true,1,,false`;

    const result = parsePlanImportCsv(sampleCsv);
    expect(result.success).toBe(false);
    expect(result.errors.some((e) => e.column === "category" && e.row === 2)).toBe(true);
  });

  it("should detect duplicate task_id across rows", () => {
    const duplicateCsv = `plan_slug,week_id,week_number,week_title,phase,phase_title,primary_courses,concepts,exit_criteria,target_hours,source_anchor,task_id,category,task_title,description,required,sort_order,dsa_target_count,initial_checked
test-plan,test-w01,1,Week 1,I,Phase 1,Course,Concepts,Exit,10,w01,task-dup,dsa,Title 1,Desc,true,1,2,false
test-plan,test-w01,1,Week 1,I,Phase 1,Course,Concepts,Exit,10,w01,task-dup,dsa,Title 2,Desc,true,2,2,false`;

    const result = parsePlanImportCsv(duplicateCsv);
    expect(result.success).toBe(false);
    expect(result.errors.some((e) => e.column === "task_id" && e.message.includes("Duplicate"))).toBe(true);
  });

  it("should detect inconsistent repeated week metadata for the same week_id", () => {
    const inconsistentCsv = `plan_slug,week_id,week_number,week_title,phase,phase_title,primary_courses,concepts,exit_criteria,target_hours,source_anchor,task_id,category,task_title,description,required,sort_order,dsa_target_count,initial_checked
test-plan,test-w01,1,Original Title,I,Phase 1,Course,Concepts,Exit,10,w01,task-01,dsa,Title,Desc,true,1,2,false
test-plan,test-w01,1,Changed Title,I,Phase 1,Course,Concepts,Exit,10,w01,task-02,dsa,Title,Desc,true,2,2,false`;

    const result = parsePlanImportCsv(inconsistentCsv);
    expect(result.success).toBe(false);
    expect(result.errors.some((e) => e.column === "week_id" && e.message.includes("Inconsistent"))).toBe(true);
  });

  it("should reject malformed RFC 4180 quotes", () => {
    const malformedCsv = `plan_slug,week_id,week_number,week_title,phase,phase_title,primary_courses,concepts,exit_criteria,target_hours,source_anchor,task_id,category,task_title,description,required,sort_order,dsa_target_count,initial_checked
test-plan,test-w01,1,"Unclosed quote,I,Phase 1,Course,Concepts,Exit,10,w01,task-01,dsa,Title,Desc,true,1,2,false`;

    const result = parsePlanImportCsv(malformedCsv);
    expect(result.success).toBe(false);
    expect(result.errors[0].message).toContain("Malformed CSV");
  });

  it("should validate the updated 33-week core template with 595 tasks and 20 courses", () => {
    const readyPlanPath = path.resolve(__dirname, "../data/import-ready/plan_template.csv");
    const readyCoursesPath = path.resolve(__dirname, "../data/import-ready/courses_template.csv");

    const planContent = fs.readFileSync(readyPlanPath, "utf-8");
    const coursesContent = fs.readFileSync(readyCoursesPath, "utf-8");

    const planRes = parsePlanImportCsv(planContent);
    expect(planRes.success).toBe(true);
    expect(planRes.data).toHaveLength(595);

    const distinctWeeks = new Set(planRes.data.map((r) => r.week_id));
    expect(distinctWeeks.size).toBe(33);

    // 557 original + 38 optional additions
    const optionalTasks = planRes.data.filter((r) => !r.required);
    expect(optionalTasks.length).toBeGreaterThanOrEqual(38);

    const coursesRes = parseCourseTargetsCsv(coursesContent);
    expect(coursesRes.success).toBe(true);
    expect(coursesRes.data).toHaveLength(20);

    const harness = coursesRes.data.find((c) => c.course_id.includes("harness"));
    expect(harness?.coverage_kind).toBe("count");
    expect(harness?.target_max).toBe(10);

    // DSA targets check: all 33 core DSA tasks should have dsa_target_count == 2 (sum 66)
    const dsaTasks = planRes.data.filter((r) => r.category === "dsa");
    expect(dsaTasks).toHaveLength(33);
    const dsaTotal = dsaTasks.reduce((sum, t) => sum + (t.dsa_target_count ?? 0), 0);
    expect(dsaTotal).toBe(66);
  });

  it("should validate the 12-week CS50x foundation template with 101 tasks and 1 course", () => {
    const csPlanPath = path.resolve(__dirname, "../data/cs50x_12_weeks/plan_template.csv");
    const csCoursesPath = path.resolve(__dirname, "../data/cs50x_12_weeks/courses_template.csv");

    const planContent = fs.readFileSync(csPlanPath, "utf-8");
    const coursesContent = fs.readFileSync(csCoursesPath, "utf-8");

    const planRes = parsePlanImportCsv(planContent);
    expect(planRes.success).toBe(true);
    expect(planRes.data).toHaveLength(101);

    const distinctWeeks = new Set(planRes.data.map((r) => r.week_id));
    expect(distinctWeeks.size).toBe(12);

    expect(new Set(planRes.data.map((r) => r.plan_slug))).toEqual(
      new Set(["cs50x-2026-foundation-12-week"])
    );

    const coursesRes = parseCourseTargetsCsv(coursesContent);
    expect(coursesRes.success).toBe(true);
    expect(coursesRes.data).toHaveLength(1);
    expect(coursesRes.data[0].course_id).toBe("cs50x-2026-foundation-12-week-course-cs50x");
  });

  it("should validate the separate 6-week optional AI/FDE track templates (V3 FDE enhanced)", () => {
    const fdePlanPath = path.resolve(__dirname, "../data/optional_ai_fde_6_weeks/plan_template.csv");
    const fdeCoursesPath = path.resolve(__dirname, "../data/optional_ai_fde_6_weeks/courses_template.csv");

    const planContent = fs.readFileSync(fdePlanPath, "utf-8");
    const coursesContent = fs.readFileSync(fdeCoursesPath, "utf-8");

    const planRes = parsePlanImportCsv(planContent);
    expect(planRes.success).toBe(true);
    expect(planRes.data).toHaveLength(70);

    const distinctWeeks = new Set(planRes.data.map((r) => r.week_id));
    expect(distinctWeeks.size).toBe(6);

    // 42 required tasks + 18 optional FDE v3 checkpoints + 10 optional Anthropic v4 sessions
    const required = planRes.data.filter((r) => r.required);
    const optional = planRes.data.filter((r) => !r.required);
    expect(required).toHaveLength(42);
    const fdeV3 = optional.filter((r) => /-fde-v3-\d{2}$/.test(r.task_id));
    const anthropicV4 = optional.filter((r) => /-anthropic-v4-/.test(r.task_id));
    expect(fdeV3).toHaveLength(18);
    expect(anthropicV4).toHaveLength(10);
    expect(fdeV3.length + anthropicV4.length).toBe(optional.length);

    const coursesRes = parseCourseTargetsCsv(coursesContent);
    expect(coursesRes.success).toBe(true);
    expect(coursesRes.data).toHaveLength(13);
    const capstoneGoal = coursesRes.data.find((c) => c.course_id.includes("case-study"));
    expect(capstoneGoal?.coverage_kind).toBe("count");
    expect(capstoneGoal?.target_max).toBe(1);
    expect(capstoneGoal?.target_unit).toBe("case study");
  });

  it("should validate the V3 FDE role evidence matrix and audit files", () => {
    const auditDir = path.resolve(__dirname, "../data/audit");

    // 10 role competencies
    const rolePath = path.join(auditDir, "fde_role_to_evidence_matrix.csv");
    expect(fs.existsSync(rolePath)).toBe(true);
    const roleRecords: any[] = parse(fs.readFileSync(rolePath, "utf-8"), { columns: true });
    expect(roleRecords).toHaveLength(10);
    expect(roleRecords.every((r) => r.progress_status === "NOT_ASSESSED")).toBe(true);

    // 18 evidence tracker rows (3 per week across 6 weeks)
    const evidPath = path.join(auditDir, "fde_evidence_tracker.csv");
    expect(fs.existsSync(evidPath)).toBe(true);
    const evidRecords: any[] = parse(fs.readFileSync(evidPath, "utf-8"), { columns: true });
    expect(evidRecords).toHaveLength(18);
    expect(evidRecords.every((r) => r.status === "NOT_STARTED")).toBe(true);

    // 20 starter evaluation cases
    const evalPath = path.join(auditDir, "fde_eval_case_starter_20.csv");
    expect(fs.existsSync(evalPath)).toBe(true);
    const evalRecords: any[] = parse(fs.readFileSync(evalPath, "utf-8"), { columns: true });
    expect(evalRecords).toHaveLength(20);
    expect(evalRecords.every((r) => r.observed_result === "" && r.pass_fail === "")).toBe(true);

    // 6 weeks of estimated workload (16h each)
    const workloadPath = path.join(auditDir, "fde_weekly_estimated_workload.csv");
    expect(fs.existsSync(workloadPath)).toBe(true);
    const workloadRecords: any[] = parse(fs.readFileSync(workloadPath, "utf-8"), { columns: true });
    expect(workloadRecords).toHaveLength(6);
    expect(workloadRecords.every((r) => r.total_est_h === "16")).toBe(true);
  });

  it("should validate the V2 practice registries (named DSA, debugging drills, design checkpoints)", () => {
    const auditDir = path.resolve(__dirname, "../data/audit");
    
    // 66 distinct DSA problems
    const dsaRegistryPath = path.join(auditDir, "named_dsa_problem_registry.csv");
    expect(fs.existsSync(dsaRegistryPath)).toBe(true);
    const dsaRecords: any[] = parse(fs.readFileSync(dsaRegistryPath, "utf-8"), { columns: true });
    expect(dsaRecords).toHaveLength(66);
    const leetcodeIds = new Set(dsaRecords.map((r) => r.leetcode_id));
    expect(leetcodeIds.size).toBe(66);

    // 45 weekly debugging drills
    const debugPath = path.join(auditDir, "weekly_debugging_drills.csv");
    expect(fs.existsSync(debugPath)).toBe(true);
    const debugRecords: any[] = parse(fs.readFileSync(debugPath, "utf-8"), { columns: true });
    expect(debugRecords).toHaveLength(45);

    // 33 core design pattern checkpoints
    const coreDesignPath = path.join(auditDir, "weekly_design_pattern_checkpoints.csv");
    expect(fs.existsSync(coreDesignPath)).toBe(true);
    const coreDesignRecords: any[] = parse(fs.readFileSync(coreDesignPath, "utf-8"), { columns: true });
    expect(coreDesignRecords).toHaveLength(33);

    // 12 CS50x design checkpoints
    const csDesignPath = path.join(auditDir, "cs50x_design_checkpoints.csv");
    expect(fs.existsSync(csDesignPath)).toBe(true);
    const csDesignRecords: any[] = parse(fs.readFileSync(csDesignPath, "utf-8"), { columns: true });
    expect(csDesignRecords).toHaveLength(12);
  });

  it("should validate the V4 parallel curriculum track assets (46-week calendar, 31 core units, 595 crosswalk, 76 DSA problems)", () => {
    const v4Dir = path.resolve(__dirname, "../data/v4");

    // 46-Week Illustrative Calendar
    const calendarPath = path.join(v4Dir, "v4_schedule/46_WEEK_ILLUSTRATIVE_CALENDAR.csv");
    expect(fs.existsSync(calendarPath)).toBe(true);
    const calendarRows: any[] = parse(fs.readFileSync(calendarPath, "utf-8"), { columns: true });
    expect(calendarRows).toHaveLength(46);
    expect(calendarRows.map((r) => Number(r.calendar_week))).toEqual(Array.from({ length: 46 }, (_, i) => i + 1));
    const flexBuffers = calendarRows.filter((r) => r.track === "FLEX BUFFER");
    expect(flexBuffers).toHaveLength(3);
    expect(flexBuffers.map((r) => Number(r.calendar_week))).toEqual([24, 37, 46]);
    const parallelWeeks = calendarRows.filter((r) => r.track === "CS50x + Core");
    expect(parallelWeeks).toHaveLength(23);

    // 31 Core Competency Units
    const unitsPath = path.join(v4Dir, "v4_schedule/CORE_31_UNITS_BUDGETS.csv");
    expect(fs.existsSync(unitsPath)).toBe(true);
    const unitRows: any[] = parse(fs.readFileSync(unitsPath, "utf-8"), { columns: true });
    expect(unitRows).toHaveLength(31);
    expect(unitRows.every((r) => r.target_total_hours === "16")).toBe(true);
    expect(unitRows[0].core_unit).toBe("C01");
    expect(unitRows[30].core_unit).toBe("C31");

    // 595 Core Task Crosswalk
    const crosswalkPath = path.join(v4Dir, "v4_schedule/CORE_TASK_CROSSWALK_595_ROWS.csv");
    expect(fs.existsSync(crosswalkPath)).toBe(true);
    const crosswalkRows: any[] = parse(fs.readFileSync(crosswalkPath, "utf-8"), { columns: true });
    expect(crosswalkRows).toHaveLength(595);
    const unitCodes = new Set(unitRows.map((r) => r.core_unit));
    expect(crosswalkRows.every((r) => unitCodes.has(r.recommended_core_unit))).toBe(true);

    // 76-Problem DSA Registry
    const dsaPath = path.join(v4Dir, "v4_schedule/DSA_76_PROBLEM_REGISTRY_V4.csv");
    expect(fs.existsSync(dsaPath)).toBe(true);
    const dsaRows: any[] = parse(fs.readFileSync(dsaPath, "utf-8"), { columns: true });
    expect(dsaRows).toHaveLength(76);
    const leetcodeIds = new Set(dsaRows.map((r) => r.leetcode_id));
    expect(leetcodeIds.size).toBe(76);

    // CS50x 16h/week target hours
    const cs50Path = path.resolve(__dirname, "../data/cs50x_12_weeks/plan_template.csv");
    const cs50Rows: any[] = parse(fs.readFileSync(cs50Path, "utf-8"), { columns: true });
    expect(cs50Rows).toHaveLength(101);
    expect(cs50Rows.every((r) => r.target_hours === "16")).toBe(true);
  });

  it("should validate the locked v18.1 delivery and practice import templates", () => {
    const deliveryPlan = parsePlanImportCsv(
      fs.readFileSync(path.resolve(__dirname, "../data/v18.1/import-ready/delivery_plan_template.csv"), "utf-8")
    );
    const deliveryCourses = parseCourseTargetsCsv(
      fs.readFileSync(path.resolve(__dirname, "../data/v18.1/import-ready/delivery_courses_template.csv"), "utf-8")
    );
    const practicePlan = parsePlanImportCsv(
      fs.readFileSync(path.resolve(__dirname, "../data/v18.1/import-ready/practice_plan_template.csv"), "utf-8")
    );
    const practiceCourses = parseCourseTargetsCsv(
      fs.readFileSync(path.resolve(__dirname, "../data/v18.1/import-ready/practice_courses_template.csv"), "utf-8")
    );

    expect(deliveryPlan.success).toBe(true);
    expect(deliveryPlan.data).toHaveLength(77);
    expect(new Set(deliveryPlan.data.map((row) => row.week_id)).size).toBe(20);
    expect(deliveryCourses.success).toBe(true);
    expect(deliveryCourses.data).toHaveLength(14);

    expect(practicePlan.success).toBe(true);
    expect(practicePlan.data.filter((row) => row.category === "dsa")).toHaveLength(36);
    expect(practiceCourses.success).toBe(true);
    expect(practiceCourses.data).toHaveLength(1);
    expect(practicePlan.data.every((row) => row.initial_checked === false)).toBe(true);
  });
});
