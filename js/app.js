import { siteConfig, projects } from "./data/portfolio.js";
import { initProjects } from "./features/projects.js";
import { initRoleTyper } from "./features/role-typer.js";
import { initTheme } from "./features/theme.js";

function initStaticDetails() {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const cvLink = document.querySelector("#cvLink");
  if (cvLink) cvLink.href = siteConfig.cvUrl;
}

initTheme();
initStaticDetails();
initProjects(projects);
initRoleTyper();
