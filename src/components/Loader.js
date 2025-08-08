import React from "react";
import "./Loader.css";

const Loader = ({ size = "medium" }) => {
  return (
    <div className={`loader-container ${size}`}>
      <div className="loader"></div>
      <p className="loader-text">Loading...</p>
    </div>
  );
};

export default Loader;
