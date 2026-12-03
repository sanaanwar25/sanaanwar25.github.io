
// ==================================
// SANA - PORTFOLIO INTERACTIONS
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    // Reveal sections when they enter the screen
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.12
    });

    sections.forEach((section) => {
        observer.observe(section);
    });

    // Update footer year automatically
    const footerText = document.querySelector("footer p:last-child");

    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} · Learning, Building & Growing.`;
    }

    // Active navigation link
    const navLinks = document.querySelectorAll(".navbar nav a");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.forEach((item) => item.classList.remove("active"));
            link.classList.add("active");
        });
    });

});
