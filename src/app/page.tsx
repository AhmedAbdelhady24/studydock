"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  UploadCloud,
  LayoutGrid,
  List,
  Filter,
} from "lucide-react";
import { TaskItem } from "@/components/TaskItem";
import { KanbanBoard } from "@/components/KanbanBoard";
import { TaskDetailDrawer } from "@/components/TaskDetailDrawer";
import { StudyTimer } from "@/components/StudyTimer";
import { CheckpointBanner } from "@/components/CheckpointBanner";
import { BentoOverview } from "@/components/BentoOverview";
import { ProgressTimeline } from "@/components/ProgressTimeline";
import { cn } from "@/lib/utils";

export default function TodayPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [onlyRequired, setOnlyRequired] = useState(false);
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [selectedTask, setSelectedTask] = useState<any | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const fetchPlanData = async (silent = false) => {
    try {
      if (!silent && !data) {
        setLoading(true);
      }
      const res = await fetch("/api/plan");
      if (!res.ok) throw new Error("Failed to load plan data");
      const json = await res.json();
      setData(json);

      // If a task is selected in drawer, update its reference from the fresh data
      if (selectedTask) {
        for (const w of json.weeks || []) {
          const match = (w.tasks || []).find((t: any) => t.taskId === selectedTask.taskId);
          if (match) {
            setSelectedTask(match);
            break;
          }
        }
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSilentUpdate = () => {
    fetchPlanData(true);
  };

  useEffect(() => {
    fetchPlanData();
  }, []);

  if (loading && !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-3">
        <div className="w-6 h-6 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-mono text-zinc-500">Loading workspace...</p>
      </div>
    );
  }

  if (!data?.plan) {
    return (
      <div className="max-w-xl mx-auto my-12 p-8 rounded-lg border border-white/[0.08] bg-[#111317] text-center space-y-5">
        <div className="w-10 h-10 mx-auto rounded-md bg-white/[0.04] border border-white/[0.1] flex items-center justify-center text-zinc-300">
          <UploadCloud className="w-5 h-5 text-emerald-400" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold text-white">
            No Active Plan Loaded
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Import your 33-week Product Engineer roadmap CSV to start tracking your daily progress.
          </p>
        </div>
        <Link
          href="/import"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/[0.08] hover:bg-white/[0.12] text-xs font-semibold text-white border border-white/[0.1] transition-all"
        >
          <span>Go to Import</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  const { metrics, weeks } = data;
  const activeWeek = weeks.find((w: any) => !w.isCompleted) || weeks[0];
  const activeWeekTasks = activeWeek?.tasks || [];
  const requiredTasks = activeWeekTasks.filter((t: any) => t.required);
  const allRequiredDone =
    requiredTasks.length > 0 &&
    requiredTasks.every((t: any) => t.status === "done");

  const filteredTasks = activeWeekTasks.filter((t: any) => {
    if (onlyRequired && !t.required) return false;
    if (selectedCategory === "all") return true;
    if (selectedCategory === "dsa") return t.category === "dsa";
    if (selectedCategory === "architecture") return t.category === "design";
    if (selectedCategory === "course") return t.category === "course";
    if (selectedCategory === "coding") return t.category === "implementation";
    if (selectedCategory === "checkpoint") return t.category === "checkpoint";
    return true;
  });

  const categoryFilters = [
    { id: "all", label: "All Tasks", count: activeWeekTasks.length },
    { id: "course", label: "Courses", count: activeWeekTasks.filter((t: any) => t.category === "course").length },
    { id: "dsa", label: "DSA", count: activeWeekTasks.filter((t: any) => t.category === "dsa").length },
    { id: "architecture", label: "Architecture", count: activeWeekTasks.filter((t: any) => t.category === "design").length },
    { id: "coding", label: "Coding Labs", count: activeWeekTasks.filter((t: any) => t.category === "implementation").length },
    { id: "checkpoint", label: "Checkpoints", count: activeWeekTasks.filter((t: any) => t.category === "checkpoint").length },
  ].filter((f) => f.id === "all" || f.count > 0);

  const handleOpenTask = (task: any) => {
    setSelectedTask(task);
    setIsDrawerOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Bento Hero & Stats Overview (Inspired by mobile designs Image 1 & 2) */}
      <BentoOverview activeWeek={activeWeek} metrics={metrics} />

      {/* Main Workbench Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Active Tasks & Verification (Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Action Items List Header with Kanban / List Switcher & Category Toolbar */}
          <div className="space-y-3 pb-3 border-b border-black/[0.06] dark:border-white/[0.06]">
            {/* Top row: Week header title + Required Toggle + View Mode Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                  Week {activeWeek?.weekNumber} Tasks
                </h2>
                <span className="text-xs font-mono text-zinc-500 font-semibold tabular-nums">
                  ({activeWeekTasks.filter((t: any) => t.status === "done").length}/{activeWeekTasks.length} done)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Required Only Toggle Pill */}
                <button
                  type="button"
                  onClick={() => setOnlyRequired(!onlyRequired)}
                  aria-pressed={onlyRequired}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all duration-150 cursor-pointer border",
                    onlyRequired
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 border-transparent shadow-xs font-bold"
                      : "bg-zinc-100 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 border-black/[0.06] dark:border-white/[0.08] hover:text-black dark:hover:text-white"
                  )}
                  title={onlyRequired ? "Showing required tasks only" : "Filter to required tasks only"}
                >
                  <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", onlyRequired ? "bg-emerald-400" : "bg-zinc-400")} />
                  <span>Required only</span>
                  <span className="font-mono text-[10px] opacity-75">
                    ({requiredTasks.filter((t: any) => t.status === "done").length}/{requiredTasks.length})
                  </span>
                </button>

                {/* View Switcher: Board (Kanban) vs List */}
                <div className="flex items-center p-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode("kanban")}
                    aria-pressed={viewMode === "kanban"}
                    className={cn(
                      "px-3 py-1 rounded-full font-semibold flex items-center gap-1.5 transition-all duration-150",
                      viewMode === "kanban"
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs font-bold"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                    )}
                    title="Switch to Kanban board view"
                    aria-label="Kanban board view"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Board</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    aria-pressed={viewMode === "list"}
                    className={cn(
                      "px-3 py-1 rounded-full font-semibold flex items-center gap-1.5 transition-all duration-150",
                      viewMode === "list"
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs font-bold"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                    )}
                    title="Switch to List view"
                    aria-label="List view"
                  >
                    <List className="w-3.5 h-3.5" />
                    <span>List</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom row: Category Filter Pills (Unified across Board and List) */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
              {categoryFilters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedCategory(f.id)}
                  aria-pressed={selectedCategory === f.id}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-semibold transition-all duration-150 flex items-center gap-1.5 shrink-0 cursor-pointer border",
                    selectedCategory === f.id
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 border-transparent shadow-xs font-bold"
                      : "bg-black/[0.03] dark:bg-white/[0.03] text-zinc-600 dark:text-zinc-400 border-black/[0.06] dark:border-white/[0.06] hover:text-black dark:hover:text-white hover:bg-black/[0.06] dark:hover:bg-white/[0.06]"
                  )}
                >
                  <span>{f.label}</span>
                  <span className={cn("text-[11px] font-mono", selectedCategory === f.id ? "text-zinc-300 dark:text-zinc-700 font-bold" : "text-zinc-500 dark:text-zinc-400")}>
                    ({f.count})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Tasks Display: Kanban Board or List, with complete empty state */}
          {filteredTasks.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-black/[0.1] dark:border-white/[0.1] bg-zinc-50/50 dark:bg-white/[0.02] p-8 text-center space-y-3">
              <div className="w-10 h-10 mx-auto rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500">
                <Filter className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  No matching tasks found
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
                  No tasks match the active filters for Week {activeWeek?.weekNumber}. Try selecting &quot;All Tasks&quot; or turning off the Required filter.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setOnlyRequired(false);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Reset filters</span>
              </button>
            </div>
          ) : viewMode === "kanban" ? (
            <KanbanBoard
              tasks={filteredTasks}
              onUpdate={handleSilentUpdate}
              onSelectTask={handleOpenTask}
            />
          ) : (
            <div className="space-y-3">
              {filteredTasks.map((task: any) => (
                <TaskItem
                  key={task.taskId}
                  task={task}
                  onUpdate={handleSilentUpdate}
                  onSelectTask={handleOpenTask}
                />
              ))}
            </div>
          )}

          {/* Verification Milestone Seal */}
          <CheckpointBanner
            weekId={activeWeek?.weekId}
            exitCriteria={activeWeek?.exitCriteria}
            allRequiredTasksCompleted={allRequiredDone}
            isPassed={activeWeek?.checkpointPassed || false}
            passedAt={activeWeek?.checkpointPassedAt}
            evidenceNotes={activeWeek?.checkpointEvidence}
            onAttestationUpdated={handleSilentUpdate}
          />
        </div>

        {/* Right Column: Progress Checklist Stepper & Focus Timer (Sticky on large screens) */}
        <div className="space-y-6 lg:sticky lg:top-20 self-start">
          <ProgressTimeline
            tasks={activeWeekTasks}
            weekNumber={activeWeek?.weekNumber}
            onSelectTask={handleOpenTask}
          />

          <StudyTimer
            currentWeekId={activeWeek?.weekId}
            onSessionLogged={handleSilentUpdate}
          />

          {/* Compact Phase Progress List */}
          <div className="rounded-3xl border border-black/[0.08] dark:border-white/[0.08] bg-zinc-50 dark:bg-[#111215] p-5 text-xs space-y-3 shadow-sm">
            <div className="flex items-center justify-between pb-2 border-b border-black/[0.06] dark:border-white/[0.06]">
              <span className="font-bold text-zinc-900 dark:text-zinc-200">
                Phase Progress
              </span>
              <Link
                href="/roadmap"
                className="text-[11px] font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                All {weeks?.length || 12} Weeks →
              </Link>
            </div>

            <div className="space-y-2.5">
              {(metrics?.phases || []).slice(0, 5).map((p: any) => (
                <div key={p.code} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-zinc-700 dark:text-zinc-300 truncate max-w-[180px] font-medium">{p.title}</span>
                    <span className="font-mono text-zinc-500 font-semibold">{p.percentage}%</span>
                  </div>
                  <div className="w-full bg-black/[0.06] dark:bg-white/[0.06] rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-1.5 rounded-full transition-all"
                      style={{ width: `${p.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide-over Task Detail Drawer */}
      <TaskDetailDrawer
        task={selectedTask}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onUpdate={handleSilentUpdate}
      />
    </div>
  );
}
