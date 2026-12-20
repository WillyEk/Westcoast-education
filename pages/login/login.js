const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const registerLink = document.querySelector("#register-link");
registerLink.href = "../register/register.html" + location.search;

function handleLogin(e) {
    e.preventDefault();
    console.log(emailInput.value, passwordInput.value);

    const users = getFromStorage("users");
    console.log(users);

    const user = users.find((u) => u.epost === emailInput.value && u.lösenord === passwordInput.value);
    console.log(user);

    if (user){
        console.log("Inloggad");
        location.href = "../booking/booking.html" + location.search;
    }
    else{
        console.log("Fel Email eller Lösenord");
    }
};

form.addEventListener("submit", handleLogin);