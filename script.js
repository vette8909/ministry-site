const root = document.documentElement;
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const yearNode = document.querySelector("#year");
const currentPage = document.body.dataset.page;
const themeToggle = document.querySelector(".theme-toggle");
const themeToggleLabel = document.querySelector(".theme-toggle-label");
const themeStorageKey = "timm-theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function getStoredTheme() {
  const savedTheme = localStorage.getItem(themeStorageKey);
  return savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
}

function getPreferredTheme() {
  const storedTheme = getStoredTheme();
  if (storedTheme) {
    return storedTheme;
  }
  return systemTheme.matches ? "dark" : "light";
}

function updateThemeToggleLabel(activeTheme, storedTheme) {
  if (!themeToggle || !themeToggleLabel) {
    return;
  }

  const usingSystem = !storedTheme;
  themeToggleLabel.textContent = usingSystem ? "Auto" : activeTheme === "dark" ? "Dark" : "Light";
  themeToggle.setAttribute("aria-pressed", String(activeTheme === "dark"));
  themeToggle.classList.toggle("is-dark", activeTheme === "dark");
  themeToggle.setAttribute(
    "aria-label",
    usingSystem
      ? "Theme follows your device setting. Click to set a manual theme."
      : "Manual theme enabled. Click to return to automatic theme."
  );
  themeToggle.title = usingSystem
    ? "Following your device theme. Click to set a manual theme."
    : "Manual theme enabled. Click to return to automatic theme.";
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  updateThemeToggleLabel(theme, getStoredTheme());
}

applyTheme(getPreferredTheme());

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const storedTheme = getStoredTheme();

    if (storedTheme) {
      localStorage.removeItem(themeStorageKey);
      applyTheme(getPreferredTheme());
      return;
    }

    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(themeStorageKey, nextTheme);
    applyTheme(nextTheme);
  });
}

systemTheme.addEventListener("change", () => {
  if (!getStoredTheme()) {
    applyTheme(getPreferredTheme());
  }
});

if (menuToggle && siteNav) {
  if (currentPage) {
    siteNav.querySelectorAll("a").forEach((link) => {
      const matches = link.dataset.page === currentPage;
      if (matches) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.classList.toggle("is-open", isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
