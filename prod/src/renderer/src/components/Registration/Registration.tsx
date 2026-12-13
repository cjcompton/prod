import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Goal, Period, PERIODS, SurveyQuestion, loadSetup, saveSetup } from "@/store";
import TitleBar from "../TitleBar";
import GoalCategoryEditor from "./GoalCategoryEditor";
import SurveyEditor from "./SurveyEditor";

const EXAMPLES: Record<Period, string> = {
  daily: "e.g. Read",
  weekly: "e.g. Go to the gym",
  monthly: "e.g. Save money",
  yearly: "e.g. Run a marathon",
  life: "e.g. Write a book"
};

/** First problem that should stop the goals from being saved, if any. */
const findProblem = (goals: Goal[], survey: SurveyQuestion[]): string | null => {
  if (goals.length === 0) return "Add at least one goal.";
  if (goals.some((g) => !g.name.trim())) return "Every goal needs a name.";
  if (goals.some((g) => !(g.target > 0))) return "Every goal needs a target above 0.";
  if (goals.some((g) => g.unit === "custom" && !g.customUnit?.trim()))
    return "Custom units need a name.";
  if (survey.some((q) => !q.label.trim())) return "Every survey question needs a name.";
  return null;
};

const Registration = () => {
  const navigate = useNavigate();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [survey, setSurvey] = useState<SurveyQuestion[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  // Coming back here later edits the existing setup instead of starting over
  useEffect(() => {
    loadSetup().then((setup) => {
      if (setup) {
        setGoals(setup.goals);
        setSurvey(setup.survey);
        setIsEditing(true);
      }
    });
  }, []);

  const addGoal = (period: Period) =>
    setGoals([...goals, { id: crypto.randomUUID(), name: "", period, unit: "check", target: 1 }]);

  const updateGoal = (goal: Goal) => setGoals(goals.map((g) => (g.id === goal.id ? goal : g)));

  const removeGoal = (id: string) => setGoals(goals.filter((g) => g.id !== id));

  const problem = findProblem(goals, survey);

  const save = async () => {
    if (problem) return;
    await saveSetup({ goals, survey });
    navigate("/");
  };

  return (
    <div className="flex h-full flex-col">
      <TitleBar title={isEditing ? "Edit goals" : "Get started"} />

      <div className="flex-1 overflow-y-auto px-8 pb-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl mt-2">{isEditing ? "Your goals" : "Set your goals"}</h1>
          <p className="opacity-60 mt-1 mb-6">
            Give each goal a target: a checkbox, a number of days, dollars, hours, minutes, or a
            unit of your own. Weekly, monthly, yearly and life goals add up whatever you log on
            each day.
          </p>

          {PERIODS.map((p) => (
            <GoalCategoryEditor
              key={p.id}
              label={p.label}
              example={EXAMPLES[p.id]}
              goals={goals.filter((g) => g.period === p.id)}
              onAdd={() => addGoal(p.id)}
              onChange={updateGoal}
              onRemove={removeGoal}
            />
          ))}

          <SurveyEditor questions={survey} onChange={setSurvey} />

          <div className="flex items-center gap-4">
            <button
              className="rounded bg-white px-4 py-2 text-black disabled:opacity-40"
              disabled={!!problem}
              onClick={save}
            >
              Save
            </button>
            {problem && <span className="text-sm opacity-60">{problem}</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;
