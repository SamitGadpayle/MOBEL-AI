// ========== Theme Change =========
const theme_toogle = document.getElementById("theme_toggle");
const theme_image = document.getElementById("theme_image");

// Theme images
const sun_image = "/assets/light_theme_image.png";
const moon_image = "/assets/dark_theme_image.png";

// Apply selected theme
function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add("dark_theme");

        theme_image.src = sun_image;
        theme_image.alt = "Dark Theme";

        theme_toogle.setAttribute(
            "aria-label", "switch to light mode"
        );
    } else {
        document.body.classList.remove("dark_theme");

        theme_image.src = moon_image;
        theme_image.alt = "Light Theme";

        theme_toogle.setAttribute(
            "aria-label", "switch to dark mode"
        );
    }

    localStorage.setItem("selectedTheme", theme);
}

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

// =========== Filter Options =========

// By Brand Button
function toggleDropdownBrand() {
    document.getElementById("dropdown_menu_brand")
        .classList.toggle("show");
}

// Close dropdown when clicking outside
window.onclick = function(event) {
    if (!event.target.closest(".filter_options")) {
        document.getElementById("dropdown_menu_brand")
            .classList.remove("show");
    }
};

// By Price Button
// By Brand
function toggleDropdownPrice() {
    document.getElementById("dropdown_menu_price")
        .classList.toggle("show");
}

// Close dropdown when clicking outside
window.onclick = function(event) {
    if (!event.target.closest(".filter_options")) {
        document.getElementById("dropdown_menu_price")
            .classList.remove("show");
    }
};