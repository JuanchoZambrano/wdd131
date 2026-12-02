const hamButton = document.querySelector("#menu-button");
const navigation = document.querySelector(".navigation");
const navLinks = document.querySelectorAll(".navigation a");
const currentYearElement = document.querySelector('#currentyear');
const today = new Date();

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
