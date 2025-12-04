import React from "react";
import ReactDOM from "react-dom/client";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <div
      style={{
        fontFamily: "sans-serif",
        textAlign: "center",
        padding: "50px",
        backgroundColor: "#fce4ec",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ color: "#c2185b" }}>React App 2</h1>
      <p>This is the second application in the monorepo.</p>
    </div>
  </React.StrictMode>
);
