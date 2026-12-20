const form = document.querySelector("#booking-form");
const nameInput = document.querySelector("#name");
const addressInput = document.querySelector("#address");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");

function handleBooking(e) {
    e.preventDefault();
    console.log(nameInput.value, addressInput.value, emailInput.value, phoneInput.value);

    const courseId = Number(location.search.split("=")[1]);
    const booking = {
        courseId: courseId,
        namn: nameInput.value,
        adress: addressInput.value,
        epost: emailInput.value,
        mobil: phoneInput.value,
    };

    console.log(booking);
    addToStorage(booking, "bookings");
};

form.addEventListener("submit", handleBooking);