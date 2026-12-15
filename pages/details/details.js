const detailsArea = document.querySelector("#details-area");

const initApp = () => {
    const courseId = Number(location.search.split("=")[1]);
    console.log(courseId);

    const course = courses.find((c) => c.id === courseId);
    console.log(course)

    detailsArea.innerHTML = createDisplay(course);
};

function createDisplay(course){
   const html = `
        <section class="card">
            <img src="${course.imageUrl}" alt="${course.kurstitel}" />
            <div class="info">
                <h2>${course.kurstitel}</h2>
            </div>
        </section>
    `;

    return html;
};

document.addEventListener("DOMContentLoaded", initApp);