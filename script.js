
// ========== Theme Change ==========
const theme_toogle = document.getElementById("theme_toggle");
const theme_image = document.getElementById("theme_image");

// Theme images
const sun_image = "/assets/light_theme_image.png";
const moon_image = "/assets/dark_theme_image.png";

// Apply selected theme
function applyTheme(theme) {

    if (theme === "dark") {
        document.body.classList.add("dark_theme");

        theme_image.src = sun_image;
        theme_image.alt = "Dark Theme";

        theme_toogle.setAttribute("aria-label", "switch to light mode");

    } else {
        document.body.classList.remove("dark_theme");

        theme_image.src = moon_image;
        theme_image.alt = "Light Theme";

        theme_toogle.setAttribute("aria-label", "switch to dark mode");
    }

    localStorage.setItem("selectedTheme", theme);
}

// Run theme code only if elements exist
if (theme_toogle && theme_image) {

    // Load saved theme
    const savedTheme = localStorage.getItem("selectedTheme") || "light";
    applyTheme(savedTheme);

    // Switch theme on click
    theme_toogle.addEventListener("click", () => {

        const isDark = document.body.classList.contains("dark_theme");

        if (isDark) {
            applyTheme("light");
        } else {
            applyTheme("dark");
        }

    });
}


// ======== Free Pop Up Button ========
const freePopUp = document.getElementById("freePopUp");
const close1Popup = document.getElementById("close1Popup");
const freepopup = document.getElementById("freepopup");

if (freePopUp && close1Popup && freepopup) {

    // Open popup
    freePopUp.addEventListener("click", () => {
        freepopup.classList.add("active");
    });

    // Close popup
    close1Popup.addEventListener("click", () => {
        freepopup.classList.remove("active");
    });

    // Close when clicking outside
    freepopup.addEventListener("click", (e) => {
        if (e.target === freepopup) {
            freepopup.classList.remove("active");
        }
    });

}


// ======== Pro Pop Up Button ========
const proPopUp = document.getElementById("proPopUp");
const close2Popup = document.getElementById("close2Popup");
const propopup = document.getElementById("propopup");

if (proPopUp && close2Popup && propopup) {

    // Open popup
    proPopUp.addEventListener("click", () => {
        propopup.classList.add("active");
    });

    // Close popup
    close2Popup.addEventListener("click", () => {
        propopup.classList.remove("active");
    });

    // Close when clicking outside
    propopup.addEventListener("click", (e) => {
        if (e.target === propopup) {
            propopup.classList.remove("active");
        }
    });

}


// ======== Business Pop Up Button ========
const busPopUp = document.getElementById("busPopUp");
const close3Popup = document.getElementById("close3Popup");
const buspopup = document.getElementById("buspopup");

if (busPopUp && close3Popup && buspopup) {

    // Open popup
    busPopUp.addEventListener("click", () => {
        buspopup.classList.add("active");
    });

    // Close popup
    close3Popup.addEventListener("click", () => {
        buspopup.classList.remove("active");
    });

    // Close when clicking outside
    buspopup.addEventListener("click", (e) => {
        if (e.target === buspopup) {
            buspopup.classList.remove("active");
        }
    });

}


// ========= Sort By Button ==========
const reviewCards = document.querySelectorAll(".review_card");

const allButton = document.getElementById("all_button");
const productButton = document.getElementById("product_button");
const serviceButton = document.getElementById("service_button");

// Run review filter code only if buttons exist
if (allButton && productButton && serviceButton) {

    // === All Button ====
    allButton.addEventListener("click", function () {

        reviewCards.forEach(card => {
            card.classList.remove("hidden");
        });

        // Active Button
        allButton.classList.add("active");
        productButton.classList.remove("active");
        serviceButton.classList.remove("active");

    });


    // ===== Product Button =====
    productButton.addEventListener("click", function () {

        reviewCards.forEach(card => {

            if (card.dataset.category === "product") {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

        // Active Button
        productButton.classList.add("active");
        allButton.classList.remove("active");
        serviceButton.classList.remove("active");

    });


    // ===== Service Button ======
    serviceButton.addEventListener("click", function () {

        reviewCards.forEach(card => {

            if (card.dataset.category === "service") {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

        // Active Button
        serviceButton.classList.add("active");
        allButton.classList.remove("active");
        productButton.classList.remove("active");

    });

}


// ======= Digital Clock =======
let hrs = document.getElementById("hrs");
let mins = document.getElementById("mins");
let sec = document.getElementById("sec");

setInterval(() => {
    let currentTime = new Date();

    hrs.innerHTML = (currentTime.getHours() < 10 ? "0" : "") + currentTime.getHours();
    mins.innerHTML = (currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes();
    sec.innerHTML = (currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds();
}, 1000);


// ====== Calender ========
const date = document.getElementById("date");
const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");

const today = new Date();

const weekDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const allMonths = ["JAN", "FEB", "MAR", "APR", "MAY", "JUNE", "JULY", "AUG", "SEP", "OCT", "NOV", "DEC"];

date.innerHTML = (today.getDate() < 10 ? "0" : "") + today.getDate();
day.innerHTML = weekDays[today.getDay()];
month.innerHTML = allMonths[today.getMonth()];
year.innerHTML = today.getFullYear();


// ==========================================
// SCANNING ANIMATION ON PAGE RELOAD
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    const scanElements = document.querySelectorAll(".scan-reveal");

    scanElements.forEach((element) => {
        element.classList.add("scan-active");
    });

});