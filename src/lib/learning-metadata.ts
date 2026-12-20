import fs from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";
import { z } from "zod";

const number = z.coerce.number().finite().nonnegative();
const duration = z.preprocess((value) => value === "" ? null : value, number.positive().nullable());
const text = z.string();
const flag = z.enum(["true", "false"]);

function readRows<T extends z.ZodTypeAny>(filename: string, schema: T): z.infer<T>[] {
  return z.array(schema).parse(parse(fs.readFileSync(path.join(process.cwd(), "public/learning-data", filename), "utf8"), {
    columns: true, bom: true, skip_empty_lines: true, trim: true,
  }));
}

function loadMetadata() {
  const measured = readRows("verified_video_catalog.csv", z.object({
    relative_path: text, course_name: text, duration_seconds: duration,
    probe_status: z.enum(["success", "invalid_media"]),
  }));
  const measuredByPath = new Map(measured.map((row) => [row.relative_path, row]));
  const videos = readRows("full_video_catalog.csv", z.object({
    relative_path: text, full_title: text, course_folder: text, category: text,
    assigned_weeks: text, study_priority: z.enum(["required", "optional", "reference_only"]),
    studydock_task_ids: text,
  })).map((row) => {
    const measurement = measuredByPath.get(row.relative_path);
    if (!measurement) throw new Error(`Missing measured record for ${row.relative_path}`);
    return { ...row, ...measurement };
  });
  const assignments = readRows("scheduled_video_metadata.csv", z.object({
    plan_slug: text, week_id: text, task_id: text, relative_path: text,
    source_video_reference: text, required: flag, duration_seconds: number.positive(),
  }));
  const weeks = readRows("weekly_workload_verified.csv", z.object({
    plan_slug: text, week_id: text, week_number: number.int().positive(), week_title: text,
    required_viewing_hours: number, optional_viewing_hours: number,
    allocated_practice_hours: number, total_estimated_hours: number,
    required_total_estimated_hours: number, target_hours: number, status: z.literal("UNVERIFIED"),
  }));
  const coverage = readRows("course_coverage_verified.csv", z.object({
    course_id: text, course_name: text, total_unique_cataloged_videos: number.int(),
    required_scheduled_assignments: number.int(), optional_scheduled_assignments: number.int(),
    unique_scheduled_videos: number.int(), total_measured_course_duration_hours: number,
  }));
  const dsaSlots = readRows("dsa_problem_registry_PROPOSAL_ONLY.csv", z.object({
    week_number: number.int().positive(), existing_dsa_task_id: text, slot_type: text,
    slot_number: number.int().positive(), problem_id: text, note: text,
  }));
  const planSlugs = new Set([...assignments, ...weeks].map((row) => row.plan_slug));
  if (planSlugs.size !== 1) throw new Error("Learning metadata must describe one plan");
  for (const row of assignments) {
    const video = measuredByPath.get(row.relative_path);
    if (video?.probe_status !== "success" || video.duration_seconds !== row.duration_seconds) {
      throw new Error(`Invalid measured assignment: ${row.task_id}`);
    }
  }
  return { planSlug: assignments[0].plan_slug, videos, assignments, weeks, coverage, dsaSlots };
}

export type LearningMetadata = ReturnType<typeof loadMetadata>;
let metadata: LearningMetadata | undefined;

// shortcut: this is a verified bundle snapshot; replace the assets when the curriculum is revised.
export function getLearningMetadata(): LearningMetadata {
  return metadata ??= loadMetadata();
}

export function getTaskVideo(planSlug: string, task: { taskId: string; description: string; required: boolean }) {
  const data = getLearningMetadata();
  if (planSlug !== data.planSlug) return null;
  const assignment = data.assignments.find((row) => row.task_id === task.taskId);
  if (!assignment || !task.description.includes(`Local inventory-listed file: ${assignment.source_video_reference} |`) ||
      task.required !== (assignment.required === "true")) return null;
  return { durationSeconds: assignment.duration_seconds, relativePath: assignment.relative_path };
}

export interface V4CalendarWeek {
  content_week: string;
  calendar_week: number;
  track: string;
  cs50x_hours_planned: string;
  core_hours_planned: string;
  combined_hours_planned: string;
  cs50x_units_worked: string;
  core_units_worked: string;
  companion_rule: string;
  completion_gate: string;
}

export interface V4CoreUnit {
  core_unit: string;
  phase: string;
  focus: string;
  legacy_core_weeks: string;
  target_total_hours: number;
  measured_video_hours_approx: number;
  remaining_hours_for_all_other_work_UNVERIFIED: number;
  independent_coding_priority: string;
  exit_gate: string;
  verification: string;
}

export interface V4TaskCrosswalk {
  plan_slug: string;
  task_id: string;
  original_week_id: string;
  original_week_number: number;
  recommended_core_unit: string;
  core_unit_title: string;
  category: string;
  original_required: string;
  planned_disposition: string;
  mapping_note: string;
}

export interface V4DsaProblem {
  plan_slug: string;
  core_week: number;
  existing_dsa_task_id: string;
  source: string;
  slot: number;
  leetcode_id: string;
  problem_title: string;
  problem_url: string;
  difficulty: string;
  pattern: string;
  notes: string;
  v4_proposed_core_unit: string;
  v4_review_rule: string;
}

export interface V4ScheduleMetadata {
  calendar: V4CalendarWeek[];
  units: V4CoreUnit[];
  crosswalk: V4TaskCrosswalk[];
  dsa: V4DsaProblem[];
}

let v4Schedule: V4ScheduleMetadata | undefined;

export function getV4ScheduleMetadata(): V4ScheduleMetadata {
  if (v4Schedule) return v4Schedule;

  const calendar = readRows("46_WEEK_ILLUSTRATIVE_CALENDAR.csv", z.object({
    content_week: text,
    calendar_week: number.int().positive(),
    track: text,
    cs50x_hours_planned: text,
    core_hours_planned: text,
    combined_hours_planned: text,
    cs50x_units_worked: text,
    core_units_worked: text,
    companion_rule: text,
    completion_gate: text,
  }));

  const units = readRows("CORE_31_UNITS_BUDGETS.csv", z.object({
    core_unit: text,
    phase: text,
    focus: text,
    legacy_core_weeks: text,
    target_total_hours: number,
    measured_video_hours_approx: number,
    remaining_hours_for_all_other_work_UNVERIFIED: number,
    independent_coding_priority: text,
    exit_gate: text,
    verification: text,
  }));

  const crosswalk = readRows("CORE_TASK_CROSSWALK_595_ROWS.csv", z.object({
    plan_slug: text,
    task_id: text,
    original_week_id: text,
    original_week_number: number.int().positive(),
    recommended_core_unit: text,
    core_unit_title: text,
    category: text,
    original_required: text,
    planned_disposition: text,
    mapping_note: text,
  }));

  const dsa = readRows("DSA_76_PROBLEM_REGISTRY_V4.csv", z.object({
    plan_slug: text,
    core_week: number.int().positive(),
    existing_dsa_task_id: text,
    source: text,
    slot: number.int().positive(),
    leetcode_id: text,
    problem_title: text,
    problem_url: text,
    difficulty: text,
    pattern: text,
    notes: text.default(""),
    v4_proposed_core_unit: text,
    v4_review_rule: text,
  }));

  v4Schedule = { calendar, units, crosswalk, dsa };
  return v4Schedule;
}

export interface FdeRoleCompetency {
  requirement: string;
  practice: string;
  optional_extension_weeks: string;
  evidence: string;
  caveat: string;
  progress_status: string;
  job_source: string;
}

export interface FdeEvidenceRecord {
  extension_week: number;
  legacy_label_week: number;
  chronological_week: number;
  task_id: string;
  evidence_item: string;
  suggested_evidence_path: string;
  status: string;
  reviewer: string;
  evidence_link: string;
  verified_date: string;
}

export interface FdeEvalCase {
  case_id: string;
  test_type: string;
  synthetic_input_scenario: string;
  expected_behavior: string;
  metric_category: string;
  risk_level: string;
  observed_result: string;
  pass_fail: string;
  notes: string;
  run_date: string;
}

export interface FdeWeeklyWorkload {
  extension_week: number;
  legacy_label_week: number;
  chronological_week: number;
  resource_learning_est_h: number;
  building_est_h: number;
  tests_eval_est_h: number;
  customer_case_study_est_h: number;
  design_debug_est_h: number;
  dsa_est_h: number;
  total_est_h: number;
  target_h: number;
  basis: string;
  risk: string;
}

export interface FdeMetadata {
  roles: FdeRoleCompetency[];
  evidence: FdeEvidenceRecord[];
  evalCases: FdeEvalCase[];
  workload: FdeWeeklyWorkload[];
}

export interface V18Milestone {
  plan_slug: string;
  week_number: number;
  week_id: string;
  stage: string;
  title: string;
  exit_criteria: string;
  required_after: string;
}

export interface V18FieldCheck {
  check_id: string;
  stage: string;
  check: string;
  pass_criteria: string;
  mode: string;
  evidence: string;
  status: string;
  result: string;
  owner: string;
  review_date: string;
}

export interface V18PracticeProblem {
  v18_order: number;
  original_phase: string;
  v17_set: string;
  leetcode_id: string;
  problem: string;
  source_difficulty: string;
  learn_first: string;
  proof: string;
  source_problem_url_from_v16: string;
  first_independent_solve: string;
  invariant: string;
  time_and_space: string;
  cold_review_day_7_date: string;
  cold_review_day_14_date: string;
  cold_review_day_30_date: string;
  transfer_evidence: string;
  problem_title: string;
  problem_url: string;
  difficulty: string;
  pattern: string;
  slot: number;
  v4_proposed_core_unit: string;
  core_week: number;
}

export interface V18EvalCase {
  case_id: string;
  risk: string;
  intent: string;
  first_full_proof: string;
  deterministic_check: string;
  real_check_or_extra_evidence: string;
  metric_family: string;
  observed_result: string;
  pass_fail: string;
}

export interface V18ScheduleMetadata {
  version: "v18.1";
  status: "locked";
  asOf: "2026-12-19";
  hoursPerWeek: [15, 20];
  milestones: V18Milestone[];
  fieldChecks: V18FieldCheck[];
  dsa: V18PracticeProblem[];
  evalCases: V18EvalCase[];
}

let v18Schedule: V18ScheduleMetadata | undefined;

export function getV18ScheduleMetadata(): V18ScheduleMetadata {
  if (v18Schedule) return v18Schedule;

  const milestones = readRows("v18.1/import-ready/v18_1_milestone_map.csv", z.object({
    plan_slug: text,
    week_number: number.int().positive(),
    week_id: text,
    stage: text,
    title: text,
    exit_criteria: text,
    required_after: text,
  }));

  const fieldChecks = readRows("v18.1/roadmap/field-checks-v18.1.csv", z.object({
    check_id: text,
    stage: text,
    check: text,
    pass_criteria: text,
    mode: text.default(""),
    evidence: text.default(""),
    status: text.default(""),
    result: text.default(""),
    owner: text.default(""),
    review_date: text.default(""),
  }));

  const dsa = readRows("v18.1/roadmap/algorithm-practice.csv", z.object({
    v18_order: number.int().positive(),
    original_phase: text,
    v17_set: text,
    leetcode_id: text,
    problem: text,
    source_difficulty: text,
    learn_first: text,
    proof: text,
    source_problem_url_from_v16: text,
    first_independent_solve: text.default(""),
    invariant: text.default(""),
    time_and_space: text.default(""),
    cold_review_day_7_date: text.default(""),
    cold_review_day_14_date: text.default(""),
    cold_review_day_30_date: text.default(""),
    transfer_evidence: text.default(""),
  })).map((row) => ({
    ...row,
    problem_title: row.problem,
    problem_url: row.source_problem_url_from_v16,
    difficulty: row.source_difficulty,
    pattern: row.learn_first,
    slot: row.v18_order,
    v4_proposed_core_unit: row.v17_set,
    core_week: row.v18_order <= 24 ? 1 : 2,
  }));

  const evalCases = readRows("v18.1/roadmap/eval-starter-v18.1.csv", z.object({
    case_id: text,
    risk: text,
    intent: text,
    first_full_proof: text,
    deterministic_check: text,
    real_check_or_extra_evidence: text,
    metric_family: text,
    fixture_id: text.default(""),
    dataset_version: text.default(""),
    mode: text.default(""),
    actual_model_tag: text.default(""),
    prompt_version: text.default(""),
    run_date: text.default(""),
    trial_number: text.default(""),
    observed_result: text.default(""),
    pass_fail: text.default(""),
    evidence_link: text.default(""),
    reviewer_note: text.default(""),
  }));

  v18Schedule = {
    version: "v18.1",
    status: "locked",
    asOf: "2026-12-19",
    hoursPerWeek: [15, 20],
    milestones,
    fieldChecks,
    dsa,
    evalCases,
  };
  return v18Schedule;
}

let fdeMetadata: FdeMetadata | undefined;

export function getFdeMetadata(): FdeMetadata {
  if (fdeMetadata) return fdeMetadata;

  const roles = readRows("fde_role_to_evidence_matrix.csv", z.object({
    requirement: text,
    practice: text,
    optional_extension_weeks: text,
    evidence: text,
    caveat: text,
    progress_status: text,
    job_source: text,
  }));

  const evidence = readRows("fde_evidence_tracker.csv", z.object({
    extension_week: number.int().positive(),
    legacy_label_week: number.int().positive(),
    chronological_week: number.int().positive(),
    task_id: text,
    evidence_item: text,
    suggested_evidence_path: text,
    status: text,
    reviewer: text.default(""),
    evidence_link: text.default(""),
    verified_date: text.default(""),
  }));

  const evalCases = readRows("fde_eval_case_starter_20.csv", z.object({
    case_id: text,
    test_type: text,
    synthetic_input_scenario: text,
    expected_behavior: text,
    metric_category: text,
    risk_level: text,
    observed_result: text.default(""),
    pass_fail: text.default(""),
    notes: text.default(""),
    run_date: text.default(""),
  }));

  const workload = readRows("fde_weekly_estimated_workload.csv", z.object({
    extension_week: number.int().positive(),
    legacy_label_week: number.int().positive(),
    chronological_week: number.int().positive(),
    resource_learning_est_h: number,
    building_est_h: number,
    tests_eval_est_h: number,
    customer_case_study_est_h: number,
    design_debug_est_h: number,
    dsa_est_h: number,
    total_est_h: number,
    target_h: number,
    basis: text,
    risk: text,
  }));

  fdeMetadata = { roles, evidence, evalCases, workload };
  return fdeMetadata;
}

