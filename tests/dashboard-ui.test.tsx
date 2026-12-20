import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { BentoOverview } from "@/components/BentoOverview";
import { ProgressTimeline } from "@/components/ProgressTimeline";
import { KanbanBoard } from "@/components/KanbanBoard";

describe("Dashboard UI Component Suite", () => {
  const mockWeek = {
    weekId: "product-engineer-33-week-w01",
    weekNumber: 1,
    title: "JavaScript Reboot & Syntax",
    phaseTitle: "Foundations",
    primaryCourses: "JavaScript: The Hard Parts v3",
    targetHours: 16,
    tasks: [
      {
        taskId: "task-1",
        title: "Course and concepts",
        status: "done",
        category: "course",
        required: true,
      },
      {
        taskId: "task-2",
        title: "DSA drills",
        status: "not_started",
        category: "dsa",
        required: true,
      },
      {
        taskId: "task-3",
        title: "Coding lab",
        status: "in_progress",
        category: "implementation",
        required: false,
      },
    ],
  };

  const mockMetrics = {
    totalHoursStudied: 8,
    completedWeeksCount: 0,
    totalWeeks: 33,
    distinctDsaSolvedCount: 5,
  };

  describe("BentoOverview", () => {
    it("renders sprint and primary course cards with unified hierarchy", () => {
      render(<BentoOverview activeWeek={mockWeek} metrics={mockMetrics} />);

      expect(screen.getByText(/Current Sprint · Week 1/i)).toBeDefined();
      expect(screen.getByText(/JavaScript Reboot & Syntax/i)).toBeDefined();
      expect(screen.getByText(/Primary Course/i)).toBeDefined();
      expect(screen.getAllByText(/JavaScript: The Hard Parts v3/i).length).toBeGreaterThanOrEqual(1);
    });

    it("renders 4 supporting metric cards with correct numbers and labels", () => {
      render(<BentoOverview activeWeek={mockWeek} metrics={mockMetrics} />);

      expect(screen.getByText("Week Tasks")).toBeDefined();
      expect(screen.getByText("Logged Hours")).toBeDefined();
      expect(screen.getByText("33w Program")).toBeDefined();
      expect(screen.getByText("DSA Solved")).toBeDefined();
      expect(screen.getByText("8")).toBeDefined();
      expect(screen.getByText("5")).toBeDefined();
    });

    it("calculates completion percent correctly (1 of 3 = 33%)", () => {
      render(<BentoOverview activeWeek={mockWeek} metrics={mockMetrics} />);
      expect(screen.getByText("33%")).toBeDefined();
    });
  });

  describe("ProgressTimeline", () => {
    it("renders tasks with accessible roles and keyboard affordances", () => {
      const handleSelect = vi.fn();
      render(
        <ProgressTimeline
          tasks={mockWeek.tasks}
          weekNumber={1}
          onSelectTask={handleSelect}
        />
      );

      const items = screen.getAllByRole("button");
      expect(items.length).toBeGreaterThanOrEqual(3);
      expect(screen.getByText(/Curriculum Checklist/i)).toBeDefined();
      expect(screen.getByText("1/3")).toBeDefined();
    });
  });

  describe("KanbanBoard", () => {
    it("renders 3 standard columns with task counts", () => {
      const handleSelect = vi.fn();
      render(
        <KanbanBoard
          tasks={mockWeek.tasks}
          onSelectTask={handleSelect}
        />
      );

      expect(screen.getAllByText("To Do").length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText("In Progress").length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText("Done").length).toBeGreaterThanOrEqual(1);
    });

    it("renders mobile column switcher buttons", () => {
      const handleSelect = vi.fn();
      render(
        <KanbanBoard
          tasks={mockWeek.tasks}
          onSelectTask={handleSelect}
        />
      );

      const allButton = screen.getByRole("button", { name: "All" });
      expect(allButton).toBeDefined();
    });
  });
});
