const form = document.querySelector("#booking-form");
const nameInput = document.querySelector("#name");
const addressInput = document.querySelector("#address");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const message = document.querySelector("#message");

if (!location.search) {
    location.href = "../courses/courses.html";
}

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
    form.reset();
    message.textContent = "Tack! Din bokning är klar.";
};

form.addEventListener("submit", handleBooking);