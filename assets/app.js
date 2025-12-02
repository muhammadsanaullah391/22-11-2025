const navIcons = document.querySelector(".nav-icons");
const navLinks = document.querySelectorAll(".link");
const header = document.querySelector(".header");
const cardContainer = document.querySelector(".card-container");
const logo = document.querySelector(".logo");

logo.innerHTML = "<h1>Hellow world<h1/>";

navIcons.addEventListener("click", function () {
  header.classList.toggle("show");
});

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    header.classList.toggle("show");
  });
}
const address = null;
const obj = {
  name: "asad",
  age: 12,
  center: "aptech",
  address: {
    street: "I.I.C Road sadar",
    city: "karachi",
    postalCode: 75650,
  },
  hobbies: ["cricket", "football", "video games"],
};

const data = [
  {
    name: "asad",
    age: 12,
    center: "aptech",
    address: {
      street: "I.I.C Road sadar",
      city: "karachi",
      postalCode: 75650,
    },
    hobbies: ["cricket", "football", "video games"],
  },
  {
    name: "abdul wahab",
    age: 12,
    center: "aptech",
    address: {
      street: "I.I.C Road sadar",
      city: "karachi",
      postalCode: 75650,
    },
    hobbies: ["cricket", "football", "video games"],
  },
  {
    name: "sarim",
    age: 12,
    center: "aptech",
    address: {
      street: "I.I.C Road sadar",
      city: "karachi",
      postalCode: 75650,
    },
    hobbies: ["cricket", "football", "video games"],
  },
  {
    name: "nasir",
    age: 12,
    center: "aptech",
    address: {
      street: "I.I.C Road sadar",
      city: "karachi",
      postalCode: 75650,
    },
    hobbies: ["cricket", "football", "video games"],
  },
  {
    name: "mubashir",
    age: 12,
    center: "aptech",
    address: {
      street: "I.I.C Road sadar",
      city: "karachi",
      postalCode: 75650,
    },
    hobbies: ["cricket", "football", "video games"],
  },
];

for (var i = 0; i < data.length; i++) {
  cardContainer.innerHTML += `
  <div class="card col-6" style="width: 18rem">
          <div class="card-body">
            <h5 class="card-title">${data[i].name}</h5>
            <h6 class="card-subtitle mb-2 text-body-secondary">
              Card subtitle
            </h6>
            <p class="card-text">
              Some quick example text to build on the card title and make up the
              bulk of the card’s content.
            </p>
            <a href="#" class="card-link">Card link</a>
            <a href="#" class="card-link">Another link</a>
          </div>
        </div>
  `;
}
