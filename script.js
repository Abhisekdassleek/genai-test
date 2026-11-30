const toggle = document.getElementById("themeToggle");
const label = document.getElementById("toggleLabel");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const themeColor = document.querySelector('meta[name="theme-color"]');

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

function setTheme(theme) {
  const isDark = theme === "dark";

  document.body.classList.toggle("dark", isDark);
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  label.textContent = isDark ? "Dark mode" : "Light mode";
  title.textContent = isDark ? "Good evening" : "Good morning";
  subtitle.textContent = isDark
    ? "Settle in and enjoy the calm."
    : "Choose the atmosphere that feels right.";
  themeColor.setAttribute("content", isDark ? "#171925" : "#eef1f7");
  localStorage.setItem("theme", theme);
}

toggle.addEventListener("click", () => {
  setTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

setTheme(initialTheme);
