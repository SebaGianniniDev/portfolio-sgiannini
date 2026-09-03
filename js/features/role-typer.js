export function initRoleTyper() {
  const target = document.querySelector("#roleTyper");
  if (!target) return;

  let roles;
  try {
    roles = JSON.parse(target.dataset.roles ?? "[]");
  } catch {
    return;
  }

  if (roles.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = false;

  function update() {
    const currentRole = roles[roleIndex];
    target.textContent = currentRole.slice(0, characterIndex);

    if (!deleting && characterIndex === currentRole.length) {
      deleting = true;
      window.setTimeout(update, 1500);
      return;
    }

    if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    characterIndex += deleting ? -1 : 1;
    window.setTimeout(update, deleting ? 34 : 58);
  }

  window.setTimeout(update, 1500);
}
