const themeColor = {
  dark: "#181514",
  light: "#f3ede5"
};

function setTheme(theme, button) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);

  const isLight = theme === "light";
  button.setAttribute("aria-label", `Cambiar a tema ${isLight ? "oscuro" : "claro"}`);
  button.setAttribute("title", `Cambiar a tema ${isLight ? "oscuro" : "claro"}`);
  button.querySelector("span").textContent = isLight ? "◑" : "◐";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor[theme]);
}

export function initTheme() {
  const button = document.querySelector("#themeToggle");
  if (!button) return;

  const savedTheme = localStorage.getItem("portfolio-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  setTheme(savedTheme ?? preferredTheme, button);

  button.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    setTheme(nextTheme, button);
  });
}
