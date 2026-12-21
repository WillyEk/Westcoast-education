const form = document.querySelector("#booking-form");
const nameInput = document.querySelector("#name");
const addressInput = document.querySelector("#address");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");

function handleBooking(e) {
    e.preventDefault();

    const courseId = Number(location.search.split("=")[1]);
    const booking = {
        courseId: courseId,
        namn: nameInput.value,
        adress: addressInput.value,
        epost: emailInput.value,
        mobil: phoneInput.value,
    };

    addToStorage(booking, "bookings");
};

form.addEventListener("submit", handleBooking);