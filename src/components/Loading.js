import React from "react";
import "../styles/loading.css";

const Loading = () => (
  <div className="loading-container" role="status" aria-label="Loading portfolio">
    <div className="loading-inner">
      <span className="loading-mark" aria-hidden="true">
        PK
      </span>
      <p className="loading-text">Pavan Kumar N</p>
      <p className="loading-subtitle">Full Stack Developer</p>
      <span className="loading-bar" aria-hidden="true">
        <span className="loading-bar-fill" />
      </span>
    </div>
  </div>
);

export default Loading;
