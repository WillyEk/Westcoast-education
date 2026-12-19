const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

function handleLogin(e) {
    e.preventDefault();
    console.log(emailInput.value, passwordInput.value);

    const users = getFromStorage("users");
    console.log(users);
};

form.addEventListener("submit", handleLogin);