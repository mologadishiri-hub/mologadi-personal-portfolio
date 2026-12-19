// Wait for the website to finish loading
document.addEventListener("DOMContentLoaded", function () {

    // Select the sections of the website
    const sections = document.querySelectorAll("main section, footer");

    // Create an observer to detect scrolling
    const observer = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    // Apply the animation to each section
    sections.forEach(function (section) {

        section.classList.add("reveal");

        observer.observe(section);

    });

});

// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});