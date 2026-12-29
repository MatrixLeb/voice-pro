const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".site-nav");
const mobileMenu = window.matchMedia("(max-width: 900px)");

function closeMenu() {
  menu.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.hidden = false;
document.documentElement.classList.add("menu-enhanced");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

menu.addEventListener("click", (event) => {
  if (!mobileMenu.matches || !event.target.closest("a")) return;
  closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !menu.classList.contains("is-open")) return;
  closeMenu();
  menuButton.focus();
});

mobileMenu.addEventListener("change", closeMenu);
