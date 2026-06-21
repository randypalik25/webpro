const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function () {
  menu.classList.toggle("active");

  if (menu.classList.contains("active")) {
    menuToggle.textContent = "×";
  } else {
    menuToggle.textContent = "☰";
  }
});

const menuLinks = document.querySelectorAll("nav a");

menuLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});