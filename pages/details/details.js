const initApp = () => {
    const courseId = location.search.split("=")[1];
    console.log(courseId);
};

document.addEventListener("DOMContentLoaded", initApp);