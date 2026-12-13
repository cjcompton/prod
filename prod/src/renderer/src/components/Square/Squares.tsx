import React from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/utils";

// needs to be refactored: make it so that my Array.from is of <SquareCell key={index} index={index} onClick={openPageIndex} />
// instead of what it currently is

// 25 columns fits a full year in 15 rows
const COLUMNS = 25;

type SquaresProps = {
    numSquares: number;
    colorForDay: (day: number) => string; // a background class, e.g. "bg-yellow-400"
};

const Squares = ({ numSquares, colorForDay }: SquaresProps) => {
    let navigate = useNavigate();

    return(
        <div className="p-4">
            <div
                className="grid grid-flow-row gap-2"
                style={{ gridTemplateColumns: `repeat(${COLUMNS}, 1.75rem)` }}
            >
            {Array.from({ length: numSquares }, (_, index) => {
                const day = index + 1;
                return (
                    <div
                        key={day}
                        className={cn("text-black rounded-sm w-7 h-7 text-xs flex items-center justify-center", colorForDay(day))}
                        onClick={() => navigate(`/pages/${day}`)}
                    >{day}</div>
                );
            })}
            </div>
        </div>
    );
}

export default Squares;