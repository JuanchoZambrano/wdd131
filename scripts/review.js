const countElement = document.querySelector("#review-count");

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
reviewCount += 1;
localStorage.setItem("reviewCount", reviewCount);

if (countElement) {
  countElement.textContent = reviewCount;
}

const currentYearElement = document.querySelector("#currentyear");
const today = new Date();

document.getElementById("lastModified").textContent = document.lastModified;
currentYearElement.textContent = today.getFullYear();