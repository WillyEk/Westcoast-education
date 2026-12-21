const form = document.querySelector("#course-form");
const titleInput = document.querySelector("#title");
const numberInput = document.querySelector("#number");
const daysInput = document.querySelector("#days");
const costInput = document.querySelector("#cost");
const bookingList = document.querySelector("#bookings-list");

const initApp = () => {
    const bookings = getFromStorage("bookings");
    courses.forEach((course) => {
        const courseBookings = bookings.filter((b) => b.courseId === course.id);
        bookingList.innerHTML += `<h3>${course.kurstitel}</h3>`;
        courseBookings.forEach((b) => {
            bookingList.innerHTML += `<p>${b.namn}, ${b.epost}</p>`;
        });
    });
};

function handleAddCourse(e) {
    e.preventDefault();

    const course = {
        kurstitel: titleInput.value,
        kursnummer: numberInput.value,
        antalDagar: daysInput.value,
        kostnad: costInput.value,
    };
    addToStorage(course, "courses");
};

form.addEventListener("submit", handleAddCourse);
document.addEventListener("DOMContentLoaded", initApp);