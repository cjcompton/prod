import React from "react";
import Squares from "./Square/Squares";

const MainPage = () => {
    const year = new Date().getFullYear();
    // 365, or 366 in a leap year
    const daysInYear = (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) / 86_400_000;

    return(
        <div className="flex flex-col">
            {/* Header doubles as the window's drag handle */}
            <header className="drag px-8 pt-8">
                <h1 className="text-4xl">Goals</h1> {/* make it so they can edit this */}
                <div className="pt-1 pl-2">Year '{String(year).slice(-2)}</div> {/* make it so they can change time frame */}
            </header>
            {/* throw in the TDR (total days remaining) */}
            <div className="px-8 pb-8">
                <Squares numSquares={daysInYear} />
            </div>
        </div>
    );
}

export default MainPage;
