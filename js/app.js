import { projects } from "./data/portfolio.js";
import { initJourneyTabs } from "./features/journey-tabs.js";
import { initProjects } from "./features/projects.js";
import { initRoleTyper } from "./features/role-typer.js";
import { initTheme } from "./features/theme.js";

function initYear() {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
}

initTheme();
initYear();
initProjects(projects);
initRoleTyper();
initJourneyTabs();
