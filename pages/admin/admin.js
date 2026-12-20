const form = document.querySelector("#course-form");
const titleInput = document.querySelector("#title");
const numberInput = document.querySelector("#number");
const daysInput = document.querySelector("#days");
const costInput = document.querySelector("#cost");
const bookingList = document.querySelector("#bookings-list");

const initApp = () => {
    const bookings = getFromStorage("bookings");
    console.log(bookings);
    courses.forEach((course) => {
        const courseBookings = bookings.filter((b) => b.courseId === course.id);
        console.log(course.kurstitel, courseBookings);
    });
};

function handleAddCourse(e) {
    e.preventDefault();
    console.log(titleInput.value, numberInput.value, daysInput.value, costInput.value);

    const course = {
        kurstitel: titleInput.value,
        kursnummer: numberInput.value,
        antalDagar: daysInput.value,
        kostnad: costInput.value,
    };
    console.log(course);
    addToStorage(course, "courses");
};

form.addEventListener("submit", handleAddCourse);
document.addEventListener("DOMContentLoaded", initApp);