export function initJourneyTabs() {
  const source = document.querySelector("#recorrido .journey-panels");
  if (!source || source.querySelector('[role="tablist"]')) return;

  // Prepare the component off-screen so a failed setup leaves the HTML intact.
  const container = source.cloneNode(true);
  const panels = [...container.querySelectorAll(".journey-panel")];
  if (!panels.length || panels.some((panel) => !panel.id || !panel.querySelector("h3"))) return;

  const list = document.createElement("div");
  list.className = "journey-tabs";
  list.setAttribute("role", "tablist");
  list.setAttribute("aria-labelledby", "journey-title");

  function selectTab(index) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
    });
  }

  function handleKey(event, index) {
    const last = tabs.length - 1;
    let next;
    switch (event.key) {
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    selectTab(next);
    tabs[next].focus();
  }

  const tabs = panels.map((panel, index) => {
    const heading = panel.querySelector("h3");
    const tab = document.createElement("button");
    tab.type = "button";
    tab.id = `tab-${panel.id}`;
    tab.textContent = heading.textContent;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    tab.addEventListener("click", () => selectTab(index));
    tab.addEventListener("keydown", (event) => handleKey(event, index));

    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;
    heading.hidden = true;
    list.append(tab);
    return tab;
  });

  selectTab(0);
  container.prepend(list);
  source.replaceWith(container);
}
