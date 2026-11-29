const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
let index = 0;

function shfaq(n) {
    index = (n + slides.length) % slides.length;

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
        dots[i].classList.remove("active");
    }

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

prev.addEventListener("click", function () {
    shfaq(index - 1);
});

next.addEventListener("click", function () {
    shfaq(index + 1);
});

for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener("click", function () {
        shfaq(i);
    });
}

setInterval(function () {
    shfaq(index + 1);
}, 5000);
