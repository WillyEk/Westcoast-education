const form = document.querySelector("#register-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

function handleRegister(e) {
    e.preventDefault();
    console.log(nameInput.value, emailInput.value, passwordInput.value);
}

form.addEventListener("submit", handleRegister);