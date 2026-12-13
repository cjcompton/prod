import React from "react";
import { SurveyQuestion } from "@/store";
import { cn, fieldClass } from "@/utils";

type Props = {
  questions: SurveyQuestion[];
  answers: Record<string, number>;
  onAnswer: (questionId: string, value: number | undefined) => void;
};

const Survey = ({ questions, answers, onAnswer }: Props) => (
  <section className="mb-6">
    <h2 className="text-xl mb-3">Survey</h2>

    {questions.map((q) => (
      <div key={q.id} className="flex items-center gap-3 mb-2 pl-2">
        <span className="w-48 shrink-0">{q.label}</span>

        {q.kind === "scale" ? (
          <div className="flex gap-1">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className={cn(
                  "h-7 w-7 rounded text-sm",
                  answers[q.id] === n ? "bg-white text-black" : "bg-white/10 hover:bg-white/20"
                )}
                // Clicking the selected number again clears it
                onClick={() => onAnswer(q.id, answers[q.id] === n ? undefined : n)}
              >
                {n}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              className={cn(fieldClass, "w-24 py-0.5")}
              value={answers[q.id] ?? ""}
              onChange={(e) =>
                onAnswer(q.id, Number.isNaN(e.target.valueAsNumber) ? undefined : e.target.valueAsNumber)
              }
            />
            <span className="opacity-60">{q.unit}</span>
          </div>
        )}
      </div>
    ))}
  </section>
);

export default Survey;
