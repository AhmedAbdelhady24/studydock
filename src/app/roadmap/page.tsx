"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Clock,
  Layers,
  ChevronRight,
  ShieldCheck,
  ArrowUpRight,
  BookOpen,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { V18ScheduleMetadata } from "@/lib/learning-metadata";

export default function RoadmapPage() {
  const [data, setData] = useState<any>(null);
  const [schedule, setSchedule] = useState<V18ScheduleMetadata | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"locked_map" | "active_sprints">("locked_map");
  const [filter, setFilter] = useState<"all" | "in_progress" | "completed" | "remaining">("all");
  const [stageFilter, setStageFilter] = useState<"all" | "II" | "III">("all");

  useEffect(() => {
    Promise.all([
      fetch("/api/plan")
        .then((res) => res.json())
        .catch(() => ({ plan: null, weeks: [] })),
      fetch("/api/schedule")
        .then((res) => res.json())
        .catch(() => null),
    ])
      .then(([planJson, schedJson]) => {
        setData(planJson);
        setSchedule(schedJson);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-3">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-mono text-zinc-500">Loading locked v18.1 roadmap...</p>
      </div>
    );
  }

  if (error) {
    return <p role="alert" className="text-sm text-red-500">{error}</p>;
  }

  const { weeks = [], metrics } = data || {};
  const phasesMap = new Map<string, { code: string; title: string; weeks: any[] }>();
  for (const w of weeks) {
    const pCode = w.phase || "phase_1";
    if (!phasesMap.has(pCode)) {
      phasesMap.set(pCode, {
        code: pCode,
        title: w.phaseTitle || pCode.toUpperCase(),
        weeks: [],
      });
    }
    phasesMap.get(pCode)!.weeks.push(w);
  }
  const phaseList = Array.from(phasesMap.values());
  const completedWeeksTotal = metrics?.completedWeeksCount ?? 0;
  const inProgressWeeksTotal = weeks.filter((w: any) => !w.isCompleted && w.completedTasksCount > 0).length;
  const remainingWeeksTotal = weeks.length - completedWeeksTotal;

  const filterWeeks = (wList: any[]) => {
    if (filter === "completed") return wList.filter((w) => w.isCompleted);
    if (filter === "in_progress") return wList.filter((w) => !w.isCompleted && w.completedTasksCount > 0);
    if (filter === "remaining") return wList.filter((w) => !w.isCompleted);
    return wList;
  };

  const milestones = (schedule?.milestones || []).filter((row) => {
    if (stageFilter === "all") return true;
    if (stageFilter === "II") return row.stage.includes("Stage 2");
    return row.stage.includes("Stage 3");
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-2 rounded-2xl bg-zinc-100 dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("locked_map")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-2",
              viewMode === "locked_map"
                ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            )}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>v18.1 Locked Map</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("active_sprints")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-2",
              viewMode === "active_sprints"
                ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            )}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Active Sprint Plan ({weeks.length} Sprints)</span>
          </button>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 px-2">
          <span>Schedule Version:</span>
          <span className="font-bold text-zinc-900 dark:text-zinc-100">v18.1 locked 19 Dec 2026</span>
        </div>
      </div>

      {viewMode === "locked_map" && (
        <div className="space-y-8">
          <div className="pb-4 border-b border-black/[0.06] dark:border-white/[0.06]">
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider uppercase block mb-1">
              Scope locked • 19 December 2026 • 15–20 focused hours a week
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              One product, two teams
            </h1>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 max-w-3xl leading-relaxed">
              Complete CS50x P1–P12 on its own. Then build one product, test it against the manual workflow and adapt it for another team. No extra course purchases. No work is marked complete.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-3xl border bg-white dark:bg-[#18191E] border-black/[0.08] dark:border-white/[0.12]">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500">Stage 1</span>
              <div className="text-2xl font-extrabold font-mono mt-1">CS50x P1–P12</div>
              <p className="text-[11px] text-zinc-500 mt-1">Exclusive. No product, field checks or external problems until P12 passes.</p>
            </div>
            <div className="p-4 rounded-3xl border bg-white dark:bg-[#18191E] border-black/[0.08] dark:border-white/[0.12]">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-500">Weekly budget</span>
              <div className="text-2xl font-extrabold font-mono mt-1">15–20h</div>
              <p className="text-[11px] text-zinc-500 mt-1">Keep existing courses. Record actual effort. No new hour estimates.</p>
            </div>
            <div className="p-4 rounded-3xl border bg-white dark:bg-[#18191E] border-black/[0.08] dark:border-white/[0.12]">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-500">Field checks</span>
              <div className="text-2xl font-extrabold font-mono mt-1">F1–F4</div>
              <p className="text-[11px] text-zinc-500 mt-1">Required delivery checks, separate from C01–C20.</p>
            </div>
            <div className="p-4 rounded-3xl border bg-white dark:bg-[#18191E] border-black/[0.08] dark:border-white/[0.12]">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-500">Practice</span>
              <div className="text-2xl font-extrabold font-mono mt-1">36 Problems</div>
              <p className="text-[11px] text-zinc-500 mt-1">Starts after P12. Reviews at +7, +14, +30 days. Does not block release.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
            {[
              ["STAGE 01", "Complete CS50x", "P1–P12 in order, including the course AI lecture. No parallel study."],
              ["STAGE 02", "Manual product", "Discovery, mechanics, data, release, F1, revision and two-source import."],
              ["STAGE 03", "AI vs manual", "Classification, retrieval, F2, monitoring, tools, F3, pilot decision, handoff, F4."],
              ["STAGE 04", "Depth alongside", "36 problems and optional deeper study after P12. Neither substitutes for F1–F4."],
            ].map(([stage, title, copy]) => (
              <div key={stage} className="p-4 rounded-3xl border bg-white dark:bg-[#14151B] border-black/[0.08] dark:border-white/[0.1]">
                <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">{stage}</span>
                <h3 className="font-bold text-sm mt-1">{title}</h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>

          <section className="space-y-3">
            <h2 className="text-base font-bold">Required field checks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(schedule?.fieldChecks || []).map((check) => (
                <div key={check.check_id} className="p-4 rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#14151B]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold">{check.check_id}</span>
                    <span className="text-[10px] font-mono text-zinc-500">{check.stage}</span>
                  </div>
                  <h3 className="text-sm font-bold mt-1">{check.check}</h3>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{check.pass_criteria}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-base font-bold">Post-CS50x milestones</h2>
              <div className="flex items-center gap-1.5 text-xs">
                {[
                  ["all", "All"],
                  ["II", "Stage 2"],
                  ["III", "Stage 3"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStageFilter(id as "all" | "II" | "III")}
                    className={cn(
                      "px-3 py-1.5 rounded-full font-semibold",
                      stageFilter === id
                        ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950"
                        : "text-zinc-600 dark:text-zinc-400"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-zinc-500">
              These delivery and practice plans stay archived until P12 passes. The active sprint plan is CS50x.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {milestones.map((row) => (
                <div key={row.week_id} className="p-4 rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#14151B]">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-zinc-500">
                    <span>Milestone {String(row.week_number).padStart(2, "0")}</span>
                    <span>{row.required_after} required first</span>
                  </div>
                  <h3 className="text-sm font-bold mt-1">{row.title}</h3>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{row.exit_criteria}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {viewMode === "active_sprints" && (
        <div className="space-y-8">
          {!data?.plan ? (
            <div className="max-w-xl mx-auto my-12 p-8 rounded-3xl border text-center space-y-4">
              <h2 className="text-lg font-bold">No Active Curriculum Loaded</h2>
              <Link href="/import" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-bold">
                <span>Go to Import</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-black/[0.06] dark:border-white/[0.06]">
                <div>
                  <span className="text-xs font-mono text-zinc-500 uppercase block mb-1">
                    Active Plan Sprints • {weeks.length} Weeks
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold">{data.plan.title}</h1>
                  <p className="text-xs text-zinc-500 mt-1">
                    Stage 1 is exclusive. Finish P12 before starting the product, field checks or the 36-problem list.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 p-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] text-xs">
                  {[
                    { id: "all", label: "All Weeks", count: weeks.length },
                    { id: "in_progress", label: "In Flight", count: inProgressWeeksTotal },
                    { id: "completed", label: "Passed", count: completedWeeksTotal },
                    { id: "remaining", label: "Remaining", count: remainingWeeksTotal },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id as typeof filter)}
                      className={cn(
                        "px-3.5 py-1.5 rounded-full text-xs font-semibold",
                        filter === f.id ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950" : "text-zinc-600"
                      )}
                    >
                      {f.label} ({f.count})
                    </button>
                  ))}
                </div>
              </div>

              {phaseList.map((phase) => {
                const filtered = filterWeeks(phase.weeks);
                if (filtered.length === 0) return null;
                return (
                  <section key={phase.code} className="space-y-3">
                    <h2 className="text-sm font-bold">{phase.title}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {filtered.map((week: any) => (
                        <Link
                          key={week.weekId}
                          href={`/weeks/${week.weekId}`}
                          className="p-4 rounded-2xl border border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#14151B] hover:border-emerald-500/30"
                        >
                          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                            <span>Week {String(week.weekNumber).padStart(2, "0")}</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {week.targetHours}h
                            </span>
                          </div>
                          <h3 className="text-sm font-bold mt-1">{week.title}</h3>
                          <p className="text-xs text-zinc-500 mt-1">
                            {week.completedTasksCount}/{week.tasksCount} tasks
                            {week.isCompleted ? " • attested" : ""}
                          </p>
                          <div className="mt-2 flex items-center gap-1 text-[11px] text-zinc-400">
                            {week.isCompleted ? <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> : <BookOpen className="w-3.5 h-3.5" />}
                            <span>{week.exitCriteria}</span>
                            <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
}
