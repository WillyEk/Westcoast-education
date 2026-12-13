const initApp = () => {
    
    const courseId = Number(location.search.split("=")[1]);
    console.log(courseId);

    const course = courses.find((c) => c.id === courseId);
console.log(course)
};

document.addEventListener("DOMContentLoaded", initApp);