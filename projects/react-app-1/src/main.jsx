import React from "react";
import ReactDOM from "react-dom/client";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <div
      style={{
        fontFamily: "sans-serif",
        textAlign: "center",
        padding: "50px",
        backgroundColor: "#e3f2fd",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ color: "#1565c0" }}>React App 1</h1>
      <p>This is the first application in the monorepo.</p>
    </div>
  </React.StrictMode>
);
