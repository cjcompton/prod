import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Squares from "./Square/Squares";
import { Entries, Setup, loadEntries, loadSetup } from "@/store";
import { TIER_BG, dateForDay, dateKey, score, tierFor } from "@/utils/progress";

const MainPage = () => {
    const navigate = useNavigate();
    const year = new Date().getFullYear();
    // 365, or 366 in a leap year
    const daysInYear = (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) / 86_400_000;

    // undefined while loading, null if the goals haven't been set up yet
    const [setup, setSetup] = useState<Setup | null | undefined>(undefined);
    const [entries, setEntries] = useState<Entries>({});

    useEffect(() => {
        Promise.all([loadSetup(), loadEntries()]).then(([s, e]) => {
            setSetup(s);
            setEntries(e);
        });
    }, []);

    // First launch: go and set up goals
    if (setup === null) return <Navigate to="/registration" replace />;

    // A day that has something logged is coloured by its daily goals; gold is a perfect day
    const dailyGoals = setup?.goals.filter((g) => g.period === "daily") ?? [];
    const colorForDay = (day: number): string => {
        const key = dateKey(dateForDay(year, day));
        if (!entries[key] || dailyGoals.length === 0) return "bg-white";
        const { done, total } = score(dailyGoals, entries, key);
        return TIER_BG[tierFor(done, total)];
    };

    return(
        <div className="flex flex-col">
            {/* Header doubles as the window's drag handle */}
            <header className="drag flex items-start justify-between px-8 pt-8">
                <div>
                    <h1 className="text-4xl">Goals</h1> {/* make it so they can edit this */}
                    <div className="pt-1 pl-2">Year '{String(year).slice(-2)}</div> {/* make it so they can change time frame */}
                </div>
                <button
                    className="no-drag mr-4 text-sm opacity-60 hover:opacity-100"
                    onClick={() => navigate("/registration")}
                >
                    Edit goals
                </button>
            </header>
            {/* throw in the TDR (total days remaining) */}
            <div className="px-8 pb-8">
                <Squares numSquares={daysInYear} colorForDay={colorForDay} />
            </div>
        </div>
    );
}

export default MainPage;
