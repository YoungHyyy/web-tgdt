const adressbtn = document.querySelector("#adress-form");
const adressclose = document.querySelector("#adress-close");
//console.log(adressbtn);
adressbtn.addEventListener("click", function () {
  document.querySelector(".adress-form").style.display = "flex";
});
adressclose.addEventListener("click", function () {
  document.querySelector(".adress-form").style.display = "none";
});
//slider
const imgNumber = document.querySelectorAll(".slider-content-left-top img");
console.log(imgNumber.length);
const rightbtn = document.querySelector(
  ".slider-content-left-top-btn .fa-circle-chevron-right"
);
const leftbtn = document.querySelector(
  ".slider-content-left-top-btn .fa-circle-chevron-left"
);

console.log(rightbtn);
let index = 0;
rightbtn.addEventListener("click", function () {
  index = index + 1;
  if (index > imgNumber.length - 1) {
    index = 0;
  }
  document.querySelector(".slider-content-left-top").style.right =
    index * 100 + "%";
});

leftbtn.addEventListener("click", function () {
  {
    index = index - 1;
    if (index <= 0) {
      index = imgNumber.length - 1;
    }
  }
  document.querySelector(".slider-content-left-top").style.right =
    index * 100 + "%";
});
