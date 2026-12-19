const detailsArea = document.querySelector("#details-area");

const initApp = () => {
    const courseId = Number(location.search.split("=")[1]);
    console.log(courseId);

    const course = courses.find((c) => c.id === courseId);
    console.log(course)

    detailsArea.innerHTML = createDisplay(course);
};

function createDisplay(course) {
    const html = `
        <section class="card">
            <img src="${course.imageUrl}" alt="${course.kurstitel}" />
            <div class="info">
                <h2>${course.kurstitel}</h2>
            <div>
                <span>Kursnummer</span>
                <span>${course.kursnummer}</span>
            </div>
            <div>
                <span>Kurslängd</span>
                <span>${course.kurslängd}</span>
            </div>
            <div>
                <span>Plats</span>
                <span>${course.plats}</span>
            </div>
            <div>
                <span>Datum</span>
                <span>${course.kursdatum}</span>
            </div>
            
                <h3>Beskrivning:</h3>
                <p>${course.kursbeskrivning}</p>

            <div>
                <button class="btn">Boka klassrum</button>
                <button class="btn">Boka distans</button>
            </div>
        </div>
        </section>
    `;

    return html;
};

document.addEventListener("DOMContentLoaded", initApp);