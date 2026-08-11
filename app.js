// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".navbar nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");

        const icon = menuBtn.querySelector("i");
        if (!icon) return;

        if (nav.classList.contains("active")) {
            icon.classList.remove("bi-list");
            icon.classList.add("bi-x-lg");
        } else {
            icon.classList.remove("bi-x-lg");
            icon.classList.add("bi-list");
        }
    });

    document.querySelectorAll(".navbar nav a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");

            const icon = menuBtn.querySelector("i");
            if (!icon) return;

            icon.classList.remove("bi-x-lg");
            icon.classList.add("bi-list");
        });
    });
}

// ================= LEARN MORE =================

const learnMoreBtn = document.getElementById("learnMoreBtn");

if (learnMoreBtn) {
    learnMoreBtn.addEventListener("click", () => {
        document.getElementById("features")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

// ================= NEWSLETTER =================

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const input = document.getElementById("newsletterEmail");
        const email = input?.value.trim() || "";

        if (!email) return;

        localStorage.setItem("graNewsletterEmail", email);
        alert("Thanks for subscribing to GRA EcoCycle!");
        newsletterForm.reset();
    });
}

// ================= SCROLL NAVBAR =================

const navbar = document.querySelector(".navbar");

if (navbar) {
    const updateNavbar = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
}
