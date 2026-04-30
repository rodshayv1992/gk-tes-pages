const body = document.body;
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".main-nav a");
const tabs = Array.from(document.querySelectorAll("[data-direction-tab]"));
const panels = Array.from(document.querySelectorAll("[data-direction-panel]"));
const prevButton = document.querySelector("[data-direction-prev]");
const nextButton = document.querySelector("[data-direction-next]");
const contactForm = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");

let currentDirection = 0;

function setHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 18);
}

function setMenu(open) {
  body.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

function setDirection(index) {
  currentDirection = (index + tabs.length) % tabs.length;

  tabs.forEach((tab, tabIndex) => {
    const isActive = tabIndex === currentDirection;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  panels.forEach((panel, panelIndex) => {
    panel.classList.toggle("active", panelIndex === currentDirection);
  });
}

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle.addEventListener("click", () => {
  setMenu(!body.classList.contains("nav-open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => setDirection(index));
});

prevButton.addEventListener("click", () => setDirection(currentDirection - 1));
nextButton.addEventListener("click", () => setDirection(currentDirection + 1));

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const contact = formData.get("contact");
  const message = formData.get("message");
  const subject = encodeURIComponent("Заявка с сайта ГК ТЭС");
  const bodyText = encodeURIComponent(
    `Имя: ${name}\nКонтакт: ${contact}\n\nЗадача:\n${message}`,
  );

  window.location.href = `mailto:info@silatoka.pro?subject=${subject}&body=${bodyText}`;
  formNote.textContent = "Открываем письмо с заполненными данными.";
});
