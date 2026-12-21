const form = document.querySelector("#register-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

function handleRegister(e) {
    e.preventDefault();
    const user = {
        namn: nameInput.value,
        epost: emailInput.value,
        lösenord: passwordInput.value,
    };

    addToStorage(user, "users");
    location.href = "../login/login.html" + location.search;
}

form.addEventListener("submit", handleRegister);