const form = document.querySelector("#booking-form");
const nameInput = document.querySelector("#name");
const addressInput = document.querySelector("#address");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");

function handleBooking(e) {
    e.preventDefault();
    console.log(nameInput.value, addressInput.value, emailInput.value, phoneInput.value);
};

form.addEventListener("submit", handleBooking);