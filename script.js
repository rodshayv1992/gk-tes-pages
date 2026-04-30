const body = document.body;
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".main-nav a");
const contactForm = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");

function setMenu(open) {
  body.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

function handleHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", handleHeader, { passive: true });
handleHeader();

navToggle.addEventListener("click", () => {
  setMenu(!body.classList.contains("nav-open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const contact = formData.get("contact");
  const message = formData.get("message");
  const subject = encodeURIComponent("Запрос с сайта ГК ТЭС");
  const bodyText = encodeURIComponent(`Имя: ${name}\nКонтакт: ${contact}\n\nСообщение:\n${message}`);

  window.location.href = `mailto:PM@tech-exp.ru?subject=${subject}&body=${bodyText}`;
  formNote.textContent = "Почтовый клиент открыт с заполненными полями.";
});
