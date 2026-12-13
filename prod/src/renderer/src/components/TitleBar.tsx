import React from "react";
import { useNavigate } from "react-router-dom";

/** "PROD > title" breadcrumb that also acts as the window's drag handle. */
const TitleBar = ({ title }: { title: string }) => {
  const navigate = useNavigate();

  return (
    <div className="drag shrink-0 pl-24 py-2">
      <button className="no-drag" onClick={() => navigate("/")}>
        PROD
      </button>
      <span className="px-2">{">"}</span>
      <span>{title}</span>
    </div>
  );
};

export default TitleBar;
