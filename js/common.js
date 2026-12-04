// Shared behavior across all pages: mobile nav toggle + footer year.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// Small helper used by page scripts to fetch a local JSON data file.
async function loadData(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
  return res.json();
}

function initials(name) {
  return name
    .split(" ")
    .filter((n) => n && !/^(dr|prof|mr|ms|mrs|md)\.?$/i.test(n))
    .map((n) => n[0])
    .filter((c) => /[A-Za-z]/.test(c))
    .join("")
    .replace(/^(.).*(.)$/, "$1$2")
    .toUpperCase();
}
