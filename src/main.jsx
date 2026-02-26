import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { PageProvider } from "./context/PageContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <PageProvider>
        <App />
      </PageProvider>
    </ThemeProvider>
  </React.StrictMode>
);