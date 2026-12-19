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

// ANIMATED DATA PARTICLE NETWORK

const canvas = document.getElementById("fireworksCanvas");

if (canvas) {
    const ctx = canvas.getContext("2d");

    let particles = [];
    let animationFrame;

    function resizeCanvas() {
        const hero = document.querySelector(".hero");

        canvas.width = hero.clientWidth;
        canvas.height = hero.clientHeight;

        createParticles();
    }

    function createParticles() {
        particles = [];

        const numberOfParticles = Math.min(
            75,
            Math.floor(canvas.width / 15)
        );

        for (let i = 0; i < numberOfParticles; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2.5 + 1,
                speedX: (Math.random() - 0.5) * 0.7,
                speedY: (Math.random() - 0.5) * 0.7
            });
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle, index) => {

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < 0 || particle.x > canvas.width) {
                particle.speedX *= -1;
            }

            if (particle.y < 0 || particle.y > canvas.height) {
                particle.speedY *= -1;
            }

            // Draw glowing particles
            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = "#8060d9";
            ctx.shadowBlur = 12;
            ctx.shadowColor = "#8060d9";
            ctx.fill();

            ctx.shadowBlur = 0;

            // Connect nearby particles
            for (let j = index + 1; j < particles.length; j++) {

                const other = particles[j];

                const dx = particle.x - other.x;
                const dy = particle.y - other.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 145) {

                    ctx.beginPath();

                    ctx.strokeStyle = `rgba(64, 190, 180, ${1 - distance / 145})`;

                    ctx.lineWidth = 0.7;

                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(other.x, other.y);

                    ctx.stroke();
                }
            }
        });

        animationFrame = requestAnimationFrame(animateParticles);
    }

    resizeCanvas();
    animateParticles();

    window.addEventListener("resize", resizeCanvas);
}