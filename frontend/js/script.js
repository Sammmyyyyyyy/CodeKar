const themeToggle = document.getElementById("theme-toggle");

const themeIcon = themeToggle.querySelector("span");

const root = document.documentElement;

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    if (theme === "light") {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    } else {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    }
}

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "dark";

applyTheme(savedTheme);

// Handle button click
themeToggle.addEventListener("click", function () {
    const currentTheme = root.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    localStorage.setItem("theme", newTheme);
});
