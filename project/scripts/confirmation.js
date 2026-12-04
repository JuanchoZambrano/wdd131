const userInformationDiv = document.querySelector(".user-information");
const currentYearElement = document.querySelector("#currentyear");
const hamButton = document.querySelector("#menu-button");
const navigation = document.querySelector(".navigation");
const navLinks = document.querySelectorAll(".navigation a");
const today = new Date();

const LAST_SUBMISSION_KEY = "dj_scratch_last_submission";

function getSavedSubmission() {
  const submission = localStorage.getItem(LAST_SUBMISSION_KEY);
  return submission ? JSON.parse(submission) : null;
}

function userSummaryData(submission) {
  const entriesArray = [
    { label: "Name", value: submission.name },
    { label: "Email", value: submission.email },
    { label: "Phone Number", value: submission.phone },
    { label: "Sent at", value: submission.sentAt },
  ];

  const validateEntries = entriesArray.filter(
    (entry) => entry.value && `${entry.value}`.trim() !== "",
  );

  return validateEntries
    .map(
      (entry) => `
      <div class="info-item">
        <span class="info-label"><strong>${entry.label}:</strong></span>
        <span class="info-value">${entry.value}</span>
      </div>
    `,
    )
    .join("");
}

function showConfirmation() {
  if (!userInformationDiv) {
    return;
  }

  const submission = getSavedSubmission();

  if (!submission) {
    userInformationDiv.innerHTML = `
      <div class="card">
        <p class="follow-up-message">No submission data found. Please submit the form on the Contact Us page first.</p>
      </div>
    `;
    return;
  }

  const followUpText = submission.phone
    ? `We will reach out to you soon at <strong>${submission.email}</strong> or <strong>${submission.phone}</strong>.`
    : `We will reach out to you soon at <strong>${submission.email}</strong>.`;

  userInformationDiv.innerHTML = `
    <div class="card">
      ${userSummaryData(submission)}
      <p class="follow-up-message">${followUpText}</p>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  showConfirmation();
});

if (currentYearElement) {
  currentYearElement.textContent = `${today.getFullYear()}`;
}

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
