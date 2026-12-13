import React from "react";

type ChecklistProps = {
  count: number;
  values: boolean[];
  onChange: (index: number) => void;
};

export default function CheckList ({ count, values, onChange }: ChecklistProps) {
  return (
    <div className="p-6 flex flex-col">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex items-center mb-2">
          <label className="px-2">{`Test #${index + 1}`}</label>
          <input
            type="checkbox"
            className="accent-black"
            checked={values[index]}
            onChange={() => onChange(index)}
          />
        </div>
      ))}
    </div>
  );
};