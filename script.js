// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "Close" : "Menu";
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
    });
});


// CONTACT FORM — FORMSPREE

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = contactForm.querySelector(".submit-btn");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {
            formStatus.textContent =
                "Thank you! Your inquiry has been sent successfully.";

            formStatus.style.color = "#8bc99b";
            contactForm.reset();

        } else {
            formStatus.textContent =
                "Unable to send your inquiry. Please try again.";

            formStatus.style.color = "#e88b8b";
        }

    } catch (error) {
        formStatus.textContent =
            "Connection error. Please try again later.";

        formStatus.style.color = "#e88b8b";

    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send inquiry ↗";
    }
});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".section-heading, .project-card, .about-content, .service, .contact-layout, .footer-top"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// NAVIGATION SCROLL



document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        const section = document.querySelector(
            link.getAttribute("href")
        );

        if (!section) return;

        const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

        const offset = Math.max(
            0,
            (window.innerHeight - section.offsetHeight) / 2
        );

        window.scrollTo({
            top: sectionTop - offset,
            behavior: "smooth"
        });
    });
});