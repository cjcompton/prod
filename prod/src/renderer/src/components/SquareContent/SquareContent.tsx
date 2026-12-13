import React, { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import {
  DayEntry,
  Entries,
  PERIODS,
  Setup,
  emptyEntry,
  loadEntries,
  loadSetup,
  saveEntry
} from "@/store";
import { dateForDay, dateKey } from "@/utils/progress";
import { fieldClass } from "@/utils";
import TitleBar from "../TitleBar";
import GoalCategory from "./GoalCategory";
import Survey from "./Survey";

/** The page for one day: goals by category, then the survey, then notes. */
const SquareContent = () => {
  const { squareId } = useParams();
  const dayNumber = Number(squareId);
  const date = dateForDay(new Date().getFullYear(), dayNumber);
  const day = dateKey(date);

  // undefined while loading, null if the goals haven't been set up yet
  const [setup, setSetup] = useState<Setup | null | undefined>(undefined);
  const [entries, setEntries] = useState<Entries>({});

  useEffect(() => {
    Promise.all([loadSetup(), loadEntries()]).then(([s, e]) => {
      setSetup(s);
      setEntries(e);
    });
  }, []);

  if (setup === null) return <Navigate to="/registration" replace />;

  const entry = entries[day] ?? emptyEntry();

  const update = (changed: DayEntry) => {
    setEntries({ ...entries, [day]: changed });
    saveEntry(day, changed);
  };

  const setAnswer = (questionId: string, value: number | undefined) => {
    const survey = { ...entry.survey };
    if (value === undefined) delete survey[questionId];
    else survey[questionId] = value;
    update({ ...entry, survey });
  };

  const heading = date.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="flex h-full flex-col">
      <TitleBar title={`Day #${dayNumber}`} />

      <div className="flex-1 overflow-y-auto px-8 pb-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl mt-2">Day #{dayNumber}</h1>
          <p className="opacity-60 mb-6">{heading}</p>

          {setup &&
            PERIODS.map((p) => {
              const goals = setup.goals.filter((g) => g.period === p.id);
              if (goals.length === 0) return null;
              return (
                <GoalCategory
                  key={p.id}
                  label={p.label}
                  scope={p.scope}
                  goals={goals}
                  entries={entries}
                  day={day}
                  entry={entry}
                  onLog={(goalId, amount) =>
                    update({ ...entry, goals: { ...entry.goals, [goalId]: amount } })
                  }
                />
              );
            })}

          {setup && setup.survey.length > 0 && (
            <Survey questions={setup.survey} answers={entry.survey} onAnswer={setAnswer} />
          )}

          <section>
            <h2 className="text-xl mb-3">Notes</h2>
            <textarea
              className={`${fieldClass} w-full h-40 resize-none`}
              placeholder="How did today go?"
              value={entry.notes}
              onChange={(e) => update({ ...entry, notes: e.target.value })}
            />
          </section>
        </div>
      </div>
    </div>
  );
};

export default SquareContent;
