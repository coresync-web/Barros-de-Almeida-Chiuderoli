const whatsappNumber = "5516996077051";

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-nav");
const filterButtons = document.querySelectorAll("[data-filter]");
const productCards = document.querySelectorAll("[data-category]");

function updateHeader() {
  header?.classList.toggle("site-header--scrolled", window.scrollY > 20);
}

function closeMenu() {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
  mobileMenu.classList.remove("mobile-nav--open");
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  mobileMenu?.classList.toggle("mobile-nav--open", !isOpen);
});

mobileMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("filter-button--active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    productCards.forEach((card) => {
      card.hidden = selectedFilter !== "todos" && card.dataset.category !== selectedFilter;
    });
  });
});

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  const message = link.dataset.message;
  if (message) link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
});

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
