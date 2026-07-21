const themeBtn = document.getElementById("theme-btn");

const themeIcon = themeBtn.querySelector("i");

function loadTheme() {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light");

    themeIcon.className = "ri-sun-fill";
  } else {
    document.body.classList.remove("light");

    themeIcon.className = "ri-moon-fill";
  }
}

loadTheme();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const isLight = document.body.classList.contains("light");

  if (isLight) {
    localStorage.setItem("theme", "light");

    themeIcon.className = "ri-sun-fill";

    showThemeToast("☀️ Light Mode Enabled");
  } else {
    localStorage.setItem("theme", "dark");

    themeIcon.className = "ri-moon-fill";

    showThemeToast("🌙 Dark Mode Enabled");
  }
});

function showThemeToast(message) {
  const toast = document.createElement("div");

  toast.classList.add("theme-toast");

  toast.textContent = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2000);
}
