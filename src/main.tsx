import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/font.css";
import "./styles/general.css";
import "./styles/index.css";
import "./styles/project.css";
import "./styles/qualifly.css";
import "./styles/movie.css";
import "./styles/bakery.css";
import "./styles/recycling.css";
import "./styles/automation.css";
import "./styles/about.css";
import "./styles/chat.css";
import "./styles/cards.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
