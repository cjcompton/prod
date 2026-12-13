import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CheckList from "./CheckList";

const DAILY_COUNT = 3;
//const ULTIMATE_COUNT = 3;
//this can get implemented but I think it should be in a seperate thing thats imported here

const SquareNote = () => {
  const { squareId } = useParams();
  const navigate = useNavigate();

  const storageKey = `squareNote-${squareId}`;

  // Load from localStorage initially using the storageKey
  // If no data exists, initialize with an array of false values
  const [checks, setChecks] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : Array(DAILY_COUNT).fill(false);
  });

  // Save to localStorage whenever `checks` changes
  // this runs anytime theres a change in `checks`, `squareId`, or `storageKey`
  useEffect(() => {
    if (squareId) {
      localStorage.setItem(storageKey, JSON.stringify(checks));
    }
  }, [checks, squareId, storageKey]);

  // Function to handle checkbox changes
  const handleCheck = (index) => {
    setChecks((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  return (
    <div>
      {/* Header */}
      <div className="drag pl-24 py-2 static">
        <button className="no-drag static inline" onClick={() => navigate("/")}>
          PROD
        </button>
        <p className="px-2 static inline content-center">{">"}</p>
        <p className="static inline">Day #{squareId + 1}</p>
      </div>

      {/* Page content */}
      <div className="w-full h-full">
        <div className="flex items-start justify-center">
          <h1 className="text-2xl">Day #{squareId + 1}</h1>
        </div>

        {/* Daily List */}
        <CheckList 
          count={DAILY_COUNT}
          values={checks}
          onChange={handleCheck}
        />

        {/* Ultimate List */}
        {/* <CheckList 
          count={DAILY_COUNT}
          values={checks}
          onChange={handleCheck}
        /> */}
      </div>
    </div>
  );
};

export default SquareNote;
