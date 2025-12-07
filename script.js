const tabs = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".cv-section");

// Gérer l'affichage des sections au clic
tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const target = tab.getAttribute("data-section");

        sections.forEach(sec => {
            sec.classList.remove("active-section");
        });

        const activeSection = document.getElementById(target);
        activeSection.classList.add("active-section");

        // Pour toutes les sections sauf Informations
        if (target !== "info") {
            const content = activeSection.querySelector(".section-content");
            if (content) {
                content.classList.remove("visible"); // reset animation
                void content.offsetWidth; // force reflow
                setTimeout(() => {
                    content.classList.add("visible"); // relancer animation
                }, 50);
            }
        }
    });
});

// FADE-IN AUTOMATIQUE POUR LA SECTION INFORMATIONS + SIGNATURE
window.addEventListener("DOMContentLoaded", () => {
    const paragraphs = document.querySelectorAll("#info .fade-paragraph");
    const signature = document.querySelector(".signature-text");

    paragraphs.forEach((p, index) => {
        setTimeout(() => {
            p.classList.add("visible");
        }, index * 400);
    });

    setTimeout(() => {
        signature.classList.add("visible");
    }, paragraphs.length * 400 + 200);
});

