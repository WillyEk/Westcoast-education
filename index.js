const initApp = () => {
    const populäraKurser = courses.filter(
        (course) => course.populär === true
    );
    console.log(populäraKurser)
};

document.addEventListener("DOMContentLoaded", initApp);