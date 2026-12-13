import React from "react";
import { SurveyKind, SurveyQuestion } from "@/store";
import { fieldClass } from "@/utils";

// One-click starting points; each can be edited after it's added
const PRESETS: Omit<SurveyQuestion, "id">[] = [
  { label: "Mental state", kind: "scale" },
  { label: "Health & wellbeing", kind: "scale" },
  { label: "Bench", kind: "number", unit: "lbs" },
  { label: "Squat", kind: "number", unit: "lbs" }
];

type Props = {
  questions: SurveyQuestion[];
  onChange: (questions: SurveyQuestion[]) => void;
};

const SurveyEditor = ({ questions, onChange }: Props) => {
  const add = (q: Omit<SurveyQuestion, "id">) =>
    onChange([...questions, { ...q, id: crypto.randomUUID() }]);

  const update = (q: SurveyQuestion) =>
    onChange(questions.map((existing) => (existing.id === q.id ? q : existing)));

  const remove = (id: string) => onChange(questions.filter((q) => q.id !== id));

  const unusedPresets = PRESETS.filter((p) => !questions.some((q) => q.label === p.label));

  return (
    <section className="mb-6">
      <h2 className="text-xl">Daily Survey</h2>
      <p className="text-sm opacity-60 mb-2">{"Questions you'll answer on each day's page."}</p>

      {questions.map((q) => (
        <div key={q.id} className="flex items-center gap-2 mb-2">
          <input
            className={`${fieldClass} flex-1`}
            placeholder="Question"
            value={q.label}
            onChange={(e) => update({ ...q, label: e.target.value })}
          />

          <select
            className={fieldClass}
            value={q.kind}
            onChange={(e) => update({ ...q, kind: e.target.value as SurveyKind })}
          >
            <option value="scale">1–10 rating</option>
            <option value="number">number</option>
          </select>

          {q.kind === "number" && (
            <input
              className={`${fieldClass} w-28`}
              placeholder="unit, e.g. lbs"
              value={q.unit ?? ""}
              onChange={(e) => update({ ...q, unit: e.target.value })}
            />
          )}

          <button className="px-2 opacity-60 hover:opacity-100" onClick={() => remove(q.id)}>
            ✕
          </button>
        </div>
      ))}

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        {unusedPresets.map((p) => (
          <button key={p.label} className="opacity-60 hover:opacity-100" onClick={() => add(p)}>
            + {p.label}{p.kind === "scale" ? " (1–10)" : ` (${p.unit})`}
          </button>
        ))}
        <button className="opacity-60 hover:opacity-100" onClick={() => add({ label: "", kind: "scale" })}>
          + Custom question
        </button>
      </div>
    </section>
  );
};

export default SurveyEditor;
