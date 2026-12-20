const form = document.querySelector("#course-form");
const titleInput = document.querySelector("#title");
const numberInput = document.querySelector("#number");
const daysInput = document.querySelector("#days");
const costInput = document.querySelector("#cost");

function handleAddCourse(e) {
    e.preventDefault();
    console.log(titleInput.value, numberInput.value, daysInput.value, costInput.value);
};

form.addEventListener("submit", handleAddCourse);