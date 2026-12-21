const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const registerLink = document.querySelector("#register-link");
registerLink.href = "../register/register.html" + location.search;

function handleLogin(e) {
    e.preventDefault();

    const users = getFromStorage("users");

    const user = users.find((u) => u.epost === emailInput.value && u.lösenord === passwordInput.value);

    if (user) {
        location.href = "../booking/booking.html" + location.search;
    }
    else {
        console.log("Fel Email eller Lösenord");
    }
};

form.addEventListener("submit", handleLogin);