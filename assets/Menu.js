const navigation = document.querySelector("header > nav");
navigation.id = "primary";
navigation.setAttribute("aria-label", "Primary");

const toggle = document.createElement("button");
toggle.type = "button";
toggle.className = "menuToggle";
toggle.setAttribute("aria-label", "Menu");
toggle.setAttribute("aria-controls", navigation.id);
toggle.setAttribute("aria-expanded", "false");
toggle.innerHTML = '<span></span>';
navigation.before(toggle);

function menuOpen() {
  return toggle.getAttribute("aria-expanded") === "true";
}

toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", String(!menuOpen()));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuOpen()) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }
});

document.addEventListener("click", event => {
  if (!toggle.parentElement.contains(event.target)) {
    toggle.setAttribute("aria-expanded", "false");
  }
});

matchMedia("(min-width: 48rem)").addEventListener("change", () => {
  toggle.setAttribute("aria-expanded", "false");
});
