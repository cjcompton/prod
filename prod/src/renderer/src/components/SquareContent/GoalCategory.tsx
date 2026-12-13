import React from "react";
import { DayEntry, Entries, Goal } from "@/store";
import { TIER_BG, formatAmount, goalTotal, score, tierFor } from "@/utils/progress";
import { cn, fieldClass } from "@/utils";

type Props = {
  label: string;
  scope: string; // "this week", "all time", ...
  goals: Goal[];
  entries: Entries;
  day: string;
  entry: DayEntry;
  onLog: (goalId: string, amount: number) => void;
};

/** One goal category: a coloured progress bar, then each goal with today's input. */
const GoalCategory = ({ label, scope, goals, entries, day, entry, onLog }: Props) => {
  const { done, total } = score(goals, entries, day);

  return (
    <section className="mb-6">
      <div className="flex items-baseline justify-between">
        <h2 className="text-xl">{label}</h2>
        <span className="text-sm">{done}/{total}</span>
      </div>

      <div className="mt-1 mb-3 h-2 rounded-full bg-white/10">
        <div
          className={cn("h-full rounded-full transition-all", TIER_BG[tierFor(done, total)])}
          style={{ width: `${(done / total) * 100}%` }}
        />
      </div>

      {goals.map((goal) => {
        const loggedToday = entry.goals[goal.id] ?? 0;
        const soFar = goalTotal(goal, entries, day);
        const isComplete = soFar >= goal.target;
        const asCheckbox = goal.unit === "check" || goal.unit === "days";
        const isDaily = goal.period === "daily";

        return (
          <div key={goal.id} className="flex items-center gap-3 mb-2 pl-2">
            {asCheckbox ? (
              <input
                type="checkbox"
                className="h-4 w-4 accent-white"
                checked={loggedToday === 1}
                onChange={(e) => onLog(goal.id, e.target.checked ? 1 : 0)}
              />
            ) : (
              <input
                type="number"
                min={0}
                className={cn(fieldClass, "w-20 py-0.5")}
                placeholder="0"
                value={loggedToday || ""}
                onChange={(e) =>
                  onLog(goal.id, Number.isNaN(e.target.valueAsNumber) ? 0 : e.target.valueAsNumber)
                }
              />
            )}

            <span className="flex-1">{goal.name}</span>

            {/* A plain daily checkbox speaks for itself; everything else shows its running total */}
            {!(isDaily && goal.unit === "check") && (
              <span className="text-sm opacity-60">
                {formatAmount(goal, soFar)} / {formatAmount(goal, goal.target)}
                {!isDaily && ` ${scope}`}
              </span>
            )}
            <span className="w-4 text-yellow-400">{isComplete ? "✓" : ""}</span>
          </div>
        );
      })}
    </section>
  );
};

export default GoalCategory;
