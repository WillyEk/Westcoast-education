const detailsArea = document.querySelector("#details-area");

const initApp = () => {
    const courseId = Number(location.search.split("=")[1]);

    const course = courses.find((c) => c.id === courseId);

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
                    <span>Antal dagar</span>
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
                    <a href="../login/login.html?courseId=${course.id}" class="btn">Boka klassrum</a>
                    <a href="../login/login.html?courseId=${course.id}" class="btn">Boka distans</a>
                </div>
            </div>
        </section>
    `;

    return html;
};

document.addEventListener("DOMContentLoaded", initApp);