const detailsArea = document.querySelector("#details-area");

const initApp = () => {
    const courseId = Number(location.search.split("=")[1]);
    console.log(courseId);

    const course = courses.find((c) => c.id === courseId);
    console.log(course)

    const image = document.createElement("img");
    image.setAttribute("src", course.imageUrl);
    detailsArea.appendChild(image);
};

document.addEventListener("DOMContentLoaded", initApp);