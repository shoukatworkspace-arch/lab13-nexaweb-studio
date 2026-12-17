// NexaWeb Studio — DOM interaction and client-side form validation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after a navigation link is selected.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");
const fields = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  service: document.getElementById("service"),
  message: document.getElementById("message")
};

function showError(fieldName, message) {
  document.getElementById(`${fieldName}Error`).textContent = message;
  fields[fieldName].setAttribute("aria-invalid", message ? "true" : "false");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.textContent = "";
  let valid = true;

  const name = fields.name.value.trim();
  const email = fields.email.value.trim();
  const service = fields.service.value;
  const message = fields.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const checks = {
    name: name.length >= 2 ? "" : "Please enter a name with at least 2 characters.",
    email: emailPattern.test(email) ? "" : "Please enter a valid email address.",
    service: service ? "" : "Please select a service.",
    message: message.length >= 10 ? "" : "Please enter at least 10 characters."
  };

  Object.entries(checks).forEach(([key, error]) => {
    showError(key, error);
    if (error) valid = false;
  });

  if (valid) {
    feedback.textContent = `Thanks, ${name}! Your demo form is valid. No message was sent.`;
    form.reset();
    Object.keys(fields).forEach((key) => showError(key, ""));
  }
});

// Clear each field's error as the user edits it.
Object.entries(fields).forEach(([key, field]) => {
  field.addEventListener("input", () => showError(key, ""));
  field.addEventListener("change", () => showError(key, ""));
});
