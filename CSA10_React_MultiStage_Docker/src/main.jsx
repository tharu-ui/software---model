import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <main>
      <h1>CSA10 React Docker Practical</h1>
      <p>The React application is running inside an Nginx container.</p>
      <p>Build stage: Node.js + Vite. Runtime stage: Nginx.</p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
