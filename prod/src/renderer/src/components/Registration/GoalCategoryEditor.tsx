import React from "react";
import { Goal, GoalUnit, UNITS } from "@/store";
import { fieldClass } from "@/utils";

type Props = {
  label: string;
  example: string;
  goals: Goal[];
  onAdd: () => void;
  onChange: (goal: Goal) => void;
  onRemove: (id: string) => void;
};

const GoalCategoryEditor = ({ label, example, goals, onAdd, onChange, onRemove }: Props) => {
  const setUnit = (goal: Goal, unit: GoalUnit) =>
    // A done / not done goal is always out of 1
    onChange({ ...goal, unit, target: unit === "check" ? 1 : goal.target });

  return (
    <section className="mb-6">
      <h2 className="text-xl mb-2">{label}</h2>

      {goals.map((goal) => (
        <div key={goal.id} className="flex items-center gap-2 mb-2">
          <input
            className={`${fieldClass} flex-1`}
            placeholder={example}
            value={goal.name}
            onChange={(e) => onChange({ ...goal, name: e.target.value })}
          />

          {goal.unit !== "check" && (
            <input
              type="number"
              min={0}
              className={`${fieldClass} w-24`}
              placeholder="target"
              value={Number.isNaN(goal.target) ? "" : goal.target}
              onChange={(e) => onChange({ ...goal, target: e.target.valueAsNumber })}
            />
          )}

          <select
            className={fieldClass}
            value={goal.unit}
            onChange={(e) => setUnit(goal, e.target.value as GoalUnit)}
          >
            {UNITS.map((u) => (
              <option key={u.id} value={u.id}>{u.label}</option>
            ))}
          </select>

          {goal.unit === "custom" && (
            <input
              className={`${fieldClass} w-28`}
              placeholder="e.g. pages"
              value={goal.customUnit ?? ""}
              onChange={(e) => onChange({ ...goal, customUnit: e.target.value })}
            />
          )}

          <button className="px-2 opacity-60 hover:opacity-100" onClick={() => onRemove(goal.id)}>
            ✕
          </button>
        </div>
      ))}

      <button className="text-sm opacity-60 hover:opacity-100" onClick={onAdd}>
        + Add goal
      </button>
    </section>
  );
};

export default GoalCategoryEditor;
