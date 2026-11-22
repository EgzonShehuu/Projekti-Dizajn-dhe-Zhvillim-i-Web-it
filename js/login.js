const fusha = document.getElementById("fjalekalimi");
const butoni = document.getElementById("shfaq-fshih");

butoni.addEventListener("click", function () {
    if (fusha.type === "password") {
        fusha.type = "text";
        butoni.textContent = "Fshih";
    } else {
        fusha.type = "password";
        butoni.textContent = "Shfaq";
    }
});