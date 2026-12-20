"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LearningMetadata, V18ScheduleMetadata, FdeMetadata } from "@/lib/learning-metadata";

const downloads = [
  ["v18.1/README.md", "v18.1 locked roadmap README"],
  ["v18.1/roadmap/ROADMAP-v18.1.md", "v18.1 full roadmap"],
  ["v18.1/roadmap/roadmap-v18.1.yaml", "v18.1 milestones and prerequisites"],
  ["v18.1/roadmap/field-checks-v18.1.csv", "v18.1 required field checks F1–F4"],
  ["v18.1/roadmap/algorithm-practice.csv", "v18.1 36-problem practice list"],
  ["v18.1/roadmap/eval-starter-v18.1.csv", "v18.1 C01–C20 starter cases"],
  ["v18.1/roadmap/EVIDENCE-LOG.md", "v18.1 evidence log"],
  ["V4_PARALLEL_WEEK1_MASTER_ROADMAP.md", "V4 Master Roadmap (46-Week Parallel)"],
  ["46_WEEK_ILLUSTRATIVE_CALENDAR.csv", "46-Week Illustrative Calendar (V4)"],
  ["CORE_31_UNITS_BUDGETS.csv", "31 Core Competency Units (V4)"],
  ["CORE_TASK_CROSSWALK_595_ROWS.csv", "Core Task Crosswalk (595 rows)"],
  ["DSA_76_PROBLEM_REGISTRY_V4.csv", "V4 DSA Registry (76 LeetCode problems)"],
  ["V4_FIRST_FOUR_WEEKS.md", "V4 First Four Weeks Parallel Guide"],
  ["V4_AUDIT_DECISIONS.md", "V4 Audit Decisions & Boundaries"],
  ["V4_SAFE_MIGRATION.md", "V4 Safe Migration Guide"],
  ["V4_VALIDATION.md", "V4 Validation Report"],
  ["FDE_V3_CHANGES.md", "V3 FDE Changes Summary (OpenAI UAE Alignment)"],
  ["FDE_V3_VALIDATION_REPORT.md", "V3 FDE Validation Report"],
  ["FDE_ENTERPRISE_DELIVERY_CAPSTONE.md", "FDE Enterprise Delivery Capstone Specification"],
  ["CUSTOMER_DEPLOYMENT_BRIEF_TEMPLATE.md", "Customer Deployment Discovery Brief Template"],
  ["ROLE_ALIGNMENT.md", "OpenAI Abu Dhabi FDE Role Alignment Matrix"],
  ["fde_role_to_evidence_matrix.csv", "FDE Role-to-Evidence Matrix (10 Competencies)"],
  ["fde_evidence_tracker.csv", "FDE 18 Opt-in Evidence Tracker"],
  ["fde_eval_case_starter_20.csv", "FDE 20 Starter Evaluation Cases"],
  ["fde_weekly_estimated_workload.csv", "FDE 6-Week Estimated Workload Allocation"],
  ["PRODUCT_ENGINEER_45_WEEK_MASTER_ROADMAP.md", "45-Week Master Roadmap (V3 FDE Enhanced)"],
  ["Product_Engineer_33_Week_Measured_Tracker.md", "Measured roadmap (Core)"],
  ["Product_Engineer_33_Week_Resource_Updated_Tracker.md", "Updated resource tracker"],
  ["named_dsa_problem_registry.csv", "Named DSA Registry (66 LeetCode problems)"],
  ["weekly_debugging_drills.csv", "Weekly Debugging Drills (45 weeks)"],
  ["weekly_design_pattern_checkpoints.csv", "Core Design Checkpoints (33 weeks)"],
  ["cs50x_design_checkpoints.csv", "CS50x Design Checkpoints (12 weeks)"],
  ["full_video_catalog.csv", "Full catalog"],
  ["verified_video_catalog.csv", "Detailed measured metadata"],
  ["scheduled_video_metadata.csv", "Scheduled lesson metadata"],
  ["weekly_workload_verified.csv", "Weekly workload"],
  ["practice_allocations_proposed.csv", "Practice estimates"],
  ["course_coverage_verified.csv", "Course coverage"],
  ["core_video_coverage.csv", "Core video coverage report"],
  ["core_measured_video_workload.csv", "Core measured video workload"],
  ["cs50x_estimated_workload.csv", "CS50x estimated workload"],
  ["core_dsa_66_slot_registry.csv", "Core 66 DSA slot registry"],
  ["RECONCILIATION_REPORT.md", "Curriculum reconciliation report"],
  ["V2_VALIDATION_REPORT.md", "V2 validation results"],
  ["supplemental_resources_audit.csv", "Supplemental resources audit"],
  ["scan_failures.csv", "Media scan failures"],
  ["learning_coverage_gaps.md", "Learning gaps"],
  ["IMPORT_NOTES.md", "Source notes"],
];

export default function LibraryPage() {
  const [data, setData] = useState<LearningMetadata | null>(null);
  const [v18Data, setV18Data] = useState<V18ScheduleMetadata | null>(null);
  const [fdeData, setFdeData] = useState<FdeMetadata | null>(null);
  const [fdeSubTab, setFdeSubTab] = useState<"roles" | "evidence" | "evals" | "workload">("roles");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("v18_milestones");
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("all");
  const [week, setWeek] = useState("");
  const [page, setPage] = useState(0);
  const [calendarTrackFilter, setCalendarTrackFilter] = useState("all");

  useEffect(() => {
    Promise.all([
      fetch("/api/library").then(async (response) => {
        if (!response.ok) throw new Error("Could not load the verified library.");
        return response.json();
      }),
      fetch("/api/schedule").then(async (response) => {
        if (!response.ok) throw new Error("Could not load the v18.1 locked schedule.");
        return response.json();
      }),
      fetch("/api/fde").then(async (response) => {
        if (!response.ok) throw new Error("Could not load the FDE elective data.");
        return response.json();
      }),
    ])
      .then(([libData, schedData, fde]) => {
        setData(libData);
        setV18Data(schedData);
        setFdeData(fde);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p role="alert" className="p-4 text-red-500">{error}</p>;
  if (!data) return <p role="status" className="p-4 text-zinc-500">Loading verified learning data…</p>;

  const requiredHours = data.weeks.reduce((sum, row) => sum + row.required_viewing_hours, 0);
  const optionalHours = data.weeks.reduce((sum, row) => sum + row.optional_viewing_hours, 0);
  const filteredVideos = data.videos.filter((video) =>
    (priority === "all" || video.study_priority === priority) &&
    (!week || video.assigned_weeks.split(";").includes(week)) &&
    `${video.full_title} ${video.course_name} ${video.relative_path}`.toLowerCase().includes(query.toLowerCase())
  );

  const control = "rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-zinc-900 px-3 py-2 text-sm";
  const table = "w-full text-left text-sm [&_th]:p-3 [&_td]:p-3 [&_th]:font-semibold [&_tr]:border-b [&_tr]:border-black/10 dark:[&_tr]:border-white/10";

  const filteredMilestones = v18Data?.milestones.filter((row) => {
    if (calendarTrackFilter === "all") return true;
    if (calendarTrackFilter === "parallel") return row.stage.includes("Stage 2");
    if (calendarTrackFilter === "core") return row.stage.includes("Stage 3");
    return true;
  }) || [];

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          v18.1 Scope Locked
        </div>
        <h1 className="text-3xl font-bold">Verified Learning Library & Curriculum</h1>
        <p className="text-sm text-zinc-500">Learning roadmap v18.1 · CS50x first · one product · two teams · 15–20 focused hours a week</p>
        <p className="text-sm">
          {data.videos.length.toLocaleString()} catalog videos · 12 CS50x weeks · 20 delivery milestones · 4 field checks · 36 distinct DSA problems · {requiredHours.toFixed(2)}h historical measured viewing
        </p>
      </header>

      <nav aria-label="Learning data views" className="flex flex-wrap gap-2">
        {[
          ["v18_milestones", "v18.1 Milestones"],
          ["v18_fields", "F1–F4 Field Checks"],
          ["v18_dsa", "v18.1 36-DSA Registry"],
          ["v18_evals", "C01–C20 Cases"],
          ["videos", "Video Catalog"],
          ["workload", "Legacy Workload (33w)"],
          ["coverage", "Course Coverage"],
          ["dsa", "V2 DSA Slots (66)"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={`${control} ${tab === id ? "font-bold ring-2 ring-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500/30" : ""}`}
          >
            {label}
          </button>
        ))}
      </nav>

      {tab === "v18_milestones" && v18Data && (
        <section className="space-y-4" aria-label="v18.1 milestones">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">v18.1 post-CS50x milestones</h2>
              <p className="text-xs text-zinc-500">
                Stage 1 is CS50x P1–P12 on its own. These 20 milestones start after P12. Weekly budget stays 15–20 focused hours.
              </p>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
              {[
                { id: "all", label: "All (20)" },
                { id: "parallel", label: "Stage 2" },
                { id: "core", label: "Stage 3" },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCalendarTrackFilter(f.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
                    calendarTrackFilter === f.id
                      ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className={table}>
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900/60">
                  <th scope="col">#</th>
                  <th scope="col">Stage</th>
                  <th scope="col">Milestone</th>
                  <th scope="col">Exit gate</th>
                </tr>
              </thead>
              <tbody>
                {filteredMilestones.map((row) => (
                  <tr key={row.week_id}>
                    <td className="font-mono font-bold">{String(row.week_number).padStart(2, "0")}</td>
                    <td className="text-xs">{row.stage}</td>
                    <td className="text-xs font-medium">{row.title}</td>
                    <td className="text-xs text-zinc-500 max-w-lg leading-relaxed">{row.exit_criteria}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "v18_fields" && v18Data && (
        <section className="space-y-4" aria-label="Required field checks">
          <div>
            <h2 className="text-lg font-bold">Required field checks F1–F4</h2>
            <p className="text-xs text-zinc-500">
              These checks sit inside delivery. Blank status means no evidence has been entered.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className={table}>
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900/60">
                  <th scope="col">Check</th>
                  <th scope="col">When</th>
                  <th scope="col">Work</th>
                  <th scope="col">Pass criteria</th>
                </tr>
              </thead>
              <tbody>
                {v18Data.fieldChecks.map((check) => (
                  <tr key={check.check_id}>
                    <td className="font-mono font-bold">{check.check_id}</td>
                    <td className="text-xs">{check.stage}</td>
                    <td className="text-xs font-medium">{check.check}</td>
                    <td className="text-xs text-zinc-500 max-w-lg leading-relaxed">{check.pass_criteria}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "v18_dsa" && v18Data && (
        <section className="space-y-4" aria-label="v18.1 36 DSA Problem Registry">
          <div>
            <h2 className="text-lg font-bold">v18.1 DSA Problem Registry (36 Curated Problems)</h2>
            <p className="text-xs text-zinc-500">
              Starts after P12. Initial 24 and later 12 stay as sets. Cold reviews at +7, +14 and +30 days from the first independent solve.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className={table}>
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900/60">
                  <th scope="col">Order</th>
                  <th scope="col">LC #</th>
                  <th scope="col">Problem</th>
                  <th scope="col">Difficulty</th>
                  <th scope="col">Learn first</th>
                  <th scope="col">Set</th>
                </tr>
              </thead>
              <tbody>
                {v18Data.dsa.map((p) => (
                  <tr key={`${p.leetcode_id}-${p.slot}`}>
                    <td className="font-mono text-xs">{p.v18_order}</td>
                    <td className="font-mono text-xs text-zinc-500">#{p.leetcode_id}</td>
                    <td>
                      <a href={p.problem_url} target="_blank" rel="noreferrer" className="font-medium text-xs text-blue-500 hover:underline">
                        {p.problem_title}
                      </a>
                    </td>
                    <td>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.difficulty === "Easy"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      }`}>
                        {p.difficulty}
                      </span>
                    </td>
                    <td className="text-xs text-zinc-600 dark:text-zinc-400">{p.learn_first}</td>
                    <td className="font-mono text-xs">{p.v18_order <= 24 ? "Initial 24" : "Later 12"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "v18_evals" && v18Data && (
        <section className="space-y-4" aria-label="C01-C20 evaluation cases">
          <div>
            <h2 className="text-lg font-bold">C01–C20 starter evaluation cases</h2>
            <p className="text-xs text-zinc-500">
              Keep these separate from F1–F4. Blank results mean no evidence has been entered. A missing result is not a pass.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className={table}>
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900/60">
                  <th scope="col">Case</th>
                  <th scope="col">Risk</th>
                  <th scope="col">Intent</th>
                  <th scope="col">First full proof</th>
                  <th scope="col">Deterministic check</th>
                </tr>
              </thead>
              <tbody>
                {v18Data.evalCases.map((row) => (
                  <tr key={row.case_id}>
                    <td className="font-mono font-bold">{row.case_id}</td>
                    <td className="text-xs">{row.risk}</td>
                    <td className="text-xs font-medium">{row.intent}</td>
                    <td className="text-xs">{row.first_full_proof}</td>
                    <td className="text-xs text-zinc-500 max-w-lg leading-relaxed">{row.deterministic_check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* V3 FDE Elective Tab */}
      {tab === "fde_track" && fdeData && (
        <section className="space-y-4" aria-label="Forward Deployed Engineer Elective">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 p-4 rounded-2xl bg-zinc-100/60 dark:bg-white/[0.03] border border-black/10 dark:border-white/10">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                  OpenAI UAE Specialization
                </span>
                <span className="text-xs text-zinc-500">Weeks 46–51 (Legacy 34–39)</span>
              </div>
              <h2 className="text-lg font-bold mt-1 text-zinc-900 dark:text-white">
                Forward Deployed Engineer (FDE) 6-Week Elective Track
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 max-w-3xl">
                Aligns elective study with the real-world responsibilities in OpenAI's Abu Dhabi FDE listing: customer workflow discovery, technical delivery ownership, production-grade full-stack TS, schema-bound generative AI, evaluation baselines, and tenant-safe permissions.
              </p>
              <div className="flex flex-wrap gap-4 mt-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <span>• 60 tasks (42 core elective + 18 optional checkpoints)</span>
                <span>• 5 course goals (including FeedbackHub Capstone)</span>
                <span>• 16h/week estimated (zero added mandatory time)</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-zinc-200/60 dark:bg-zinc-800/60 border border-black/5 dark:border-white/5">
              {[
                { id: "roles", label: `10 Role Competencies (${fdeData.roles.length})` },
                { id: "evidence", label: `18 Evidence Items (${fdeData.evidence.length})` },
                { id: "evals", label: `20 Eval Cases (${fdeData.evalCases.length})` },
                { id: "workload", label: "Workload (16h/w)" },
              ].map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setFdeSubTab(sub.id as any)}
                  className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all cursor-pointer ${
                    fdeSubTab === sub.id
                      ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm font-semibold"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-tab 1: Role Competencies */}
          {fdeSubTab === "roles" && (
            <div className="space-y-3">
              <div className="text-xs text-zinc-500">
                10 key competency requirements from OpenAI Abu Dhabi job listing mapped to practical exercises, evidence artifacts, and caveats.
              </div>
              <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
                <table className={table}>
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-900/50">
                      <th>Role Requirement</th>
                      <th>Engineering Practice</th>
                      <th>Weeks</th>
                      <th>Deliverable Evidence</th>
                      <th>Caveat & Boundary</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fdeData.roles.map((r, i) => (
                      <tr key={i} className="hover:bg-zinc-50/50 dark:hover:bg-white/[0.02]">
                        <td className="font-semibold text-zinc-900 dark:text-zinc-100 max-w-xs">{r.requirement}</td>
                        <td className="text-xs text-zinc-700 dark:text-zinc-300 max-w-sm">{r.practice}</td>
                        <td className="font-mono text-xs text-purple-600 dark:text-purple-400 whitespace-nowrap">W{r.optional_extension_weeks}</td>
                        <td className="text-xs text-zinc-600 dark:text-zinc-400 max-w-xs">{r.evidence}</td>
                        <td className="text-[11px] text-amber-700 dark:text-amber-400 max-w-xs">{r.caveat}</td>
                        <td>
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-zinc-200/60 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                            {r.progress_status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sub-tab 2: Evidence Tracker */}
          {fdeSubTab === "evidence" && (
            <div className="space-y-3">
              <div className="text-xs text-zinc-500">
                18 opt-in evidence checkpoints (3 per week) embedded into existing lab time to construct a complete customer delivery portfolio.
              </div>
              <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
                <table className={table}>
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-900/50">
                      <th>Week</th>
                      <th>Task ID</th>
                      <th>Evidence Item</th>
                      <th>Suggested Artifact Path</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fdeData.evidence.map((e, i) => (
                      <tr key={i} className="hover:bg-zinc-50/50 dark:hover:bg-white/[0.02]">
                        <td className="font-mono text-xs whitespace-nowrap">
                          <span className="font-bold text-zinc-900 dark:text-zinc-100">W{e.extension_week}</span>
                          <span className="text-zinc-500 text-[10px] ml-1">(Chr {e.chronological_week})</span>
                        </td>
                        <td className="font-mono text-[11px] text-zinc-500 max-w-[160px] truncate">{e.task_id}</td>
                        <td className="text-xs font-medium text-zinc-800 dark:text-zinc-200 max-w-md">{e.evidence_item}</td>
                        <td className="font-mono text-[11px] text-purple-600 dark:text-purple-400 max-w-xs truncate">{e.suggested_evidence_path}</td>
                        <td>
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                            {e.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sub-tab 3: Eval Cases */}
          {fdeSubTab === "evals" && (
            <div className="space-y-3">
              <div className="text-xs text-zinc-500">
                20 starter synthetic evaluation cases covering structured output schema validity, boundary abstention, security escalation, and tool errors.
              </div>
              <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
                <table className={table}>
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-900/50">
                      <th>Case ID</th>
                      <th>Test Type</th>
                      <th>Input Scenario</th>
                      <th>Expected Behavior</th>
                      <th>Metric</th>
                      <th>Risk</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fdeData.evalCases.map((c, i) => (
                      <tr key={i} className="hover:bg-zinc-50/50 dark:hover:bg-white/[0.02]">
                        <td className="font-mono font-bold text-xs text-purple-600 dark:text-purple-400">{c.case_id}</td>
                        <td className="text-xs font-semibold whitespace-nowrap">{c.test_type}</td>
                        <td className="text-xs text-zinc-700 dark:text-zinc-300 max-w-xs">{c.synthetic_input_scenario}</td>
                        <td className="text-xs text-zinc-600 dark:text-zinc-400 max-w-md">{c.expected_behavior}</td>
                        <td className="font-mono text-[11px] text-zinc-500">{c.metric_category}</td>
                        <td>
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                            c.risk_level === "high"
                              ? "bg-red-500/10 text-red-600 dark:text-red-400"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          }`}>
                            {c.risk_level}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sub-tab 4: Workload */}
          {fdeSubTab === "workload" && (
            <div className="space-y-3">
              <div className="text-xs text-zinc-500">
                Weekly estimated workload budget (16h target) balancing study, building, testing/eval, case study documentation, design drills, and DSA practice.
              </div>
              <div className="overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
                <table className={table}>
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-900/50">
                      <th>Week</th>
                      <th>Learning</th>
                      <th>Building</th>
                      <th>Tests & Eval</th>
                      <th>Case Study</th>
                      <th>Design & Debug</th>
                      <th>DSA</th>
                      <th>Total Hours</th>
                      <th>Basis & Risk</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fdeData.workload.map((w, i) => (
                      <tr key={i} className="hover:bg-zinc-50/50 dark:hover:bg-white/[0.02]">
                        <td className="font-mono text-xs whitespace-nowrap">
                          <span className="font-bold">Week {w.extension_week}</span>
                          <span className="text-zinc-500 text-[10px] ml-1">(Chr {w.chronological_week})</span>
                        </td>
                        <td className="font-mono text-xs">{w.resource_learning_est_h}h</td>
                        <td className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">{w.building_est_h}h</td>
                        <td className="font-mono text-xs">{w.tests_eval_est_h}h</td>
                        <td className="font-mono text-xs text-purple-600 dark:text-purple-400">{w.customer_case_study_est_h}h</td>
                        <td className="font-mono text-xs">{w.design_debug_est_h}h</td>
                        <td className="font-mono text-xs text-amber-600 dark:text-amber-400">{w.dsa_est_h}h</td>
                        <td className="font-mono text-xs font-bold text-zinc-900 dark:text-white">{w.total_est_h}h</td>
                        <td className="text-[11px] text-zinc-500 max-w-xs">{w.risk}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Legacy Video Catalog Tab */}
      {tab === "videos" && (
        <section className="space-y-4" aria-label="Video catalog">
          <div className="flex flex-wrap gap-3">
            <label className="flex flex-col gap-1 text-xs">
              Search title, course or path
              <input
                className={control}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
                placeholder="e.g. TypeScript or NestJS"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs">
              Priority
              <select
                className={control}
                value={priority}
                onChange={(e) => {
                  setPriority(e.target.value);
                  setPage(0);
                }}
              >
                <option value="all">All videos</option>
                <option value="required">Required in at least one week</option>
                <option value="optional">Optional only</option>
                <option value="reference_only">Reference only</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs">
              Assigned week
              <select
                className={control}
                value={week}
                onChange={(e) => {
                  setWeek(e.target.value);
                  setPage(0);
                }}
              >
                <option value="">Any week</option>
                {data.weeks.map((row) => (
                  <option key={row.week_id} value={row.week_number}>
                    Week {row.week_number}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p role="status" className="text-sm">
            {filteredVideos.length.toLocaleString()} matching videos
          </p>
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className={table}>
              <caption className="sr-only">Catalog videos with measured duration, local path and assigned weeks</caption>
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900/60">
                  <th scope="col">Lesson & local path</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Assignments</th>
                </tr>
              </thead>
              <tbody>
                {filteredVideos.slice(page * 50, (page + 1) * 50).map((video) => (
                  <tr key={video.relative_path}>
                    <td>
                      <p className="font-medium">{video.full_title}</p>
                      <p className="text-xs text-zinc-500">{video.course_name}</p>
                      <details className="mt-1 text-xs">
                        <summary className="cursor-pointer">Local file path</summary>
                        <code className="break-all">{video.relative_path}</code>
                      </details>
                    </td>
                    <td className="whitespace-nowrap">
                      {video.duration_seconds === null
                        ? "Unavailable · invalid media"
                        : `${(video.duration_seconds / 60).toFixed(1)} min`}
                    </td>
                    <td>
                      <p className="text-xs">{video.study_priority.replaceAll("_", " ")}</p>
                      <div className="flex flex-wrap gap-2">
                        {video.assigned_weeks
                          .split(";")
                          .filter(Boolean)
                          .map((number) => (
                            <Link
                              key={number}
                              className="underline text-xs"
                              href={`/weeks/product-engineer-33-week-w${number.padStart(2, "0")}`}
                            >
                              Week {number}
                            </Link>
                          ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <button className={control} disabled={page === 0} onClick={() => setPage(page - 1)}>
              Previous
            </button>
            <span>
              Page {page + 1} of {Math.max(1, Math.ceil(filteredVideos.length / 50))}
            </span>
            <button
              className={control}
              disabled={(page + 1) * 50 >= filteredVideos.length}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </section>
      )}

      {/* Legacy Workload Tab */}
      {tab === "workload" && (
        <section className="space-y-3">
          <h2 className="font-semibold">Measured viewing, proposed practice (33-Week Legacy)</h2>
          <p className="text-sm text-zinc-500">
            All 33 weeks remain unverified for actual study pace. Repeated lessons are counted each time. Estimates describe the verified bundle snapshot.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className={table}>
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900/60">
                  <th scope="col">Week</th>
                  <th scope="col">Required video</th>
                  <th scope="col">Optional video</th>
                  <th scope="col">Estimated practice</th>
                  <th scope="col">Proposed required total</th>
                  <th scope="col">Target</th>
                </tr>
              </thead>
              <tbody>
                {data.weeks.map((row) => (
                  <tr key={row.week_id}>
                    <td>
                      <Link href={`/weeks/${row.week_id}`} className="underline">
                        Week {row.week_number}
                      </Link>
                    </td>
                    {[
                      row.required_viewing_hours,
                      row.optional_viewing_hours,
                      row.allocated_practice_hours,
                      row.required_total_estimated_hours,
                      row.target_hours,
                    ].map((hours, index) => (
                      <td key={index}>{hours.toFixed(2)}h</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Course Coverage Tab */}
      {tab === "coverage" && (
        <section className="space-y-3">
          <h2 className="font-semibold">Course inventory and assigned videos</h2>
          <p className="text-sm text-zinc-500">
            {data.coverage.length} course and supplemental groups; 16 imported goals. File counts include labeled additional copies.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className={table}>
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900/60">
                  <th scope="col">Course</th>
                  <th scope="col">Available files</th>
                  <th scope="col">Required assignments</th>
                  <th scope="col">Optional assignments</th>
                  <th scope="col">Unique assigned files</th>
                </tr>
              </thead>
              <tbody>
                {data.coverage.map((row) => (
                  <tr key={row.course_name}>
                    <td>{row.course_name}</td>
                    {[
                      row.total_unique_cataloged_videos,
                      row.required_scheduled_assignments,
                      row.optional_scheduled_assignments,
                      row.unique_scheduled_videos,
                    ].map((count, index) => (
                      <td key={index}>{count}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* DSA V2 Proposals Tab */}
      {tab === "dsa" && (
        <section className="space-y-3">
          <h2 className="font-semibold">Problem registry — V2 proposal (66 slots)</h2>
          <p className="text-sm text-zinc-500">
            For the locked v18.1 36-problem registry, see the "v18.1 36-DSA Registry" tab.
          </p>
          <details>
            <summary className="cursor-pointer font-medium">Browse all {data.dsaSlots.length} legacy proposed slots</summary>
            <ul className="mt-3 space-y-2 text-sm">
              {data.dsaSlots.map((slot) => (
                <li key={`${slot.existing_dsa_task_id}-${slot.slot_type}-${slot.slot_number}`}>
                  Week {slot.week_number} · {slot.slot_type.includes("EXTRA") ? "Optional extra" : "Primary"} slot {slot.slot_number} · Problem not selected
                </li>
              ))}
            </ul>
          </details>
        </section>
      )}

      <details className="rounded-2xl border border-black/10 dark:border-white/10 p-4">
        <summary className="cursor-pointer font-medium">Download Source Reports, V4 Roadmap & Calendars</summary>
        <ul className="mt-3 flex flex-wrap gap-4 text-sm">
          {downloads.map(([filename, label]) => (
            <li key={filename}>
              <a className="underline" href={`/learning-data/${filename}`} download>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
