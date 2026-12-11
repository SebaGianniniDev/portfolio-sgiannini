import { createElement, externalLink } from "../utils/dom.js";

function createTag(tag) {
  return createElement("span", "project-tag", tag);
}

function createProjectCard(project, index) {
  const article = createElement("article", "project-card");
  const imageLink = externalLink(project.url, "");
  imageLink.className = "project-image";
  imageLink.setAttribute("aria-label", `Abrir ${project.title} en GitHub`);

  if (project.image) {
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `Vista del proyecto ${project.title}`;
    image.loading = "lazy";
    imageLink.append(image);
  } else {
    const indexMark = createElement("span", "project-index", String(index + 1).padStart(2, "0"));
    indexMark.setAttribute("aria-hidden", "true");
    imageLink.append(indexMark);
  }

  const content = createElement("div", "project-content");
  const title = createElement("h3", "project-title");
  const titleLink = externalLink(project.url, `${project.title} ↗`);
  const description = createElement("p", "project-description", project.description);
  const tags = createElement("div", "project-tags");
  project.tags.forEach((tag) => tags.append(createTag(tag)));

  title.append(titleLink);
  content.append(title, description, tags);
  article.append(imageLink, content);
  return article;
}

export function initProjects(projects) {
  const filters = document.querySelector("#filters");
  const grid = document.querySelector("#projectsGrid");
  if (!filters || !grid) return;

  const tags = [...new Set(projects.flatMap(({ tags: projectTags }) => projectTags))].sort((a, b) => a.localeCompare(b));
  let activeTag = "Todos";

  function renderProjects() {
    const visibleProjects = activeTag === "Todos"
      ? projects
      : projects.filter((project) => project.tags.includes(activeTag));

    grid.replaceChildren();
    if (!visibleProjects.length) {
      grid.append(createElement("p", "empty-projects", "No hay proyectos disponibles para esta tecnología."));
      return;
    }
    visibleProjects.forEach((project, index) => grid.append(createProjectCard(project, index)));
  }

  function selectFilter(tag, currentButton) {
    activeTag = tag;
    filters.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button === currentButton));
    });
    renderProjects();
  }

  ["Todos", ...tags].forEach((tag) => {
    const button = createElement("button", "filter-button", tag);
    button.type = "button";
    button.setAttribute("aria-pressed", String(tag === activeTag));
    button.addEventListener("click", () => selectFilter(tag, button));
    filters.append(button);
  });

  renderProjects();
}
