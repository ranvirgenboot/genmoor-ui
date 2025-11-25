import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import { brandTheme } from "./Theme/ThemeColors";

const themeVariables = {
  "--app-gradient": brandTheme.gradient,
  "--app-gradient-start": brandTheme.gradientStops.start,
  "--app-gradient-middle": brandTheme.gradientStops.middle,
  "--app-gradient-end": brandTheme.gradientStops.end,
  "--app-accent": brandTheme.accent,
  "--app-white": brandTheme.neutral,
};

Object.entries(themeVariables).forEach(([property, value]) => {
  document.documentElement.style.setProperty(property, value);
});

const root = ReactDOM.createRoot(
  document.getElementById("root")
);
root.render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
);

reportWebVitals();
