
// ==============================
// WASEL - Website Interactions
// ==============================

// Language Switching
const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "ar";

languageBtn.addEventListener("click", function () {

    currentLanguage = currentLanguage === "ar" ? "en" : "ar";

    document.documentElement.lang = currentLanguage;

    document.documentElement.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar]").forEach(element => {

        element.innerHTML = element.getAttribute(
            `data-${currentLanguage}`
        );

    });

    languageBtn.textContent =
        currentLanguage === "ar" ? "EN" : "AR";

});

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });

});

console.log("WASEL website is ready!");
