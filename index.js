const gallery = document.querySelector("#courses-gallery");

const createCourseCard = () => {
    const card = document.createElement("section");
    card.classList.add("course-card");
    return card;
};

const createSpan = (text, className) => {
    const span = document.createElement("span");
    span.textContent = text;
    span.classList.add(className);
    return span;
}

const createImage = (src, alt, id) => {
    const image = document.createElement("img");
    image.setAttribute("src", src);
    image.setAttribute("alt", alt);
    image.setAttribute("id", id);
    return image;
}

const displayCourses = (courseList) => {
    courseList.map((course) => {
        const card = createCourseCard();
        const info = createSpan(
            `${course.kursbeskrivning}`,
            'image-info',
        );

        const image = createImage(course.imageUrl, course.kurstitel, course.id);
        card.appendChild(image);
        card.appendChild(info);
        gallery.appendChild(card);
    });
    const images = Array.from(document.querySelectorAll(".course-card img"));
    addImageNavigationClickHandler(images, "./pages/details/details.html?");
};

const addImageNavigationClickHandler = (images, url) => {
    images.map((image) => {
        const id = image.getAttribute("id");
        image.addEventListener("click", () => {
            location.href = `${url}courseId=${id}`;
        });
    });
};

const initApp = () => {
    const populäraKurser = courses.filter(
        (course) => course.populär === true
    );
    console.log(populäraKurser);

    displayCourses(populäraKurser);
};

document.addEventListener("DOMContentLoaded", initApp);