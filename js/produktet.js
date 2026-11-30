const butonat = document.querySelectorAll(".filter");
const kategorite = document.querySelectorAll(".kategoria");

function filtro(emri) {
    for (let i = 0; i < kategorite.length; i++) {
        kategorite[i].classList.toggle("fshehur", emri !== "te-gjitha" && kategorite[i].id !== emri);
    }
    for (let i = 0; i < butonat.length; i++) {
        butonat[i].classList.toggle("active", butonat[i].value === emri);
    }
}

for (let i = 0; i < butonat.length; i++) {
    butonat[i].addEventListener("click", function () {
        filtro(butonat[i].value);
    });
}

const emri = location.hash.slice(1);
filtro(document.getElementById(emri) ? emri : "te-gjitha");