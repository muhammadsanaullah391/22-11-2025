const navIcons = document.querySelector(".nav-icons");
const navLinks = document.querySelectorAll(".link");
const header = document.querySelector(".header");

navIcons.addEventListener("click", function () {
  header.classList.toggle("show");
});

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    header.classList.toggle("show");
  });
}
console.log(navLinks);
