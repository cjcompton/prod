import React from "react";
import { useNavigate } from "react-router-dom";

// needs to be refactored: make it so that my Array.from is of <SquareCell key={index} index={index} onClick={openPageIndex} />
// instead of what it currently is

// 25 columns fits a full year in 15 rows
const COLUMNS = 25;

const Squares = ({numSquares}) => {
    let navigate = useNavigate();

    const openPageIndex = (index) => {
        navigate(`/pages/${index}`);
    };

    return(
        <div className="p-4">
            <div
                className="grid grid-flow-row gap-2"
                style={{ gridTemplateColumns: `repeat(${COLUMNS}, 1.75rem)` }}
            >
            {/* {Array.from({ length: numSquares }, (_, index) => (
                <div
                    key={index}
                    className="bg-white text-black rounded-sm w-7 h-7 text-xs flex items-center justify-center"
                    onClick={() => openPageIndex(index)}
                >{index}</div>
            ))} */}
            {Array.from({ length: numSquares }, (_,index) => {
                const day = index + 1;
                return (
                    <div
                        key={day}
                        className="bg-white text-black rounded-sm w-7 h-7 text-xs items-center justify-center"
                        onClick={() => navigate(`/pages/${day}`)}
                    >{day}</div>
                );
            })}
            </div>
        </div>
    );
}

export default Squares;