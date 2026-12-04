const hamButton = document.querySelector("#menu-button");
const navigation = document.querySelector(".navigation");
const navLinks = document.querySelectorAll(".navigation a");
const currentYearElement = document.querySelector("#currentyear");
const today = new Date();

const contactForm = document.querySelector(".contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const messageInput = document.querySelector("#message");

const LAST_SUBMISSION_KEY = "dj_scratch_last_submission";

function submissionObject() {
  const cleanName = nameInput.value.trim();
  const cleanEmail = emailInput.value.trim();
  const cleanPhone = phoneInput.value.trim();
  const cleanMessage = messageInput.value.trim();

  return {
    id: Date.now(),
    name: `${cleanName}`,
    email: `${cleanEmail}`,
    phone: `${cleanPhone}`,
    message: `${cleanMessage}`,
    sentAt: `${new Date().toLocaleString()}`,
  };
}

function saveAndRedirect(submissionData) {
  localStorage.setItem(LAST_SUBMISSION_KEY, JSON.stringify(submissionData));
  window.location.href = "./confirmation.html";
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const submissionData = submissionObject();

  saveAndRedirect(submissionData);
});

currentYearElement.innerHTML = today.getFullYear();

hamButton.addEventListener("click", () => {
  navigation.classList.toggle("show");
  hamButton.classList.toggle("show");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("show");
    hamButton.classList.remove("show");
    hamButton.setAttribute("aria-expanded", "false");

    navLinks.forEach((navLink) => {
      navLink.classList.remove("active");
    });
    link.classList.add("active");
  });
});
