// Renders the Publications page with year-based filter chips.
// Editing publications only ever requires editing data/publications.json.
let ALL_PUBS = [];
let activeYear = "all";

document.addEventListener("DOMContentLoaded", async () => {
  const listEl = document.getElementById("pub-list");
  const filterEl = document.getElementById("pub-filters");
  if (!listEl) return;

  try {
    ALL_PUBS = await loadData("data/publications.json");
    ALL_PUBS.sort((a, b) => b.year - a.year);

    renderFilters(filterEl);
    renderList(listEl);
  } catch (err) {
    console.error(err);
    listEl.innerHTML = `<p class="empty-state">Could not load publications right now.</p>`;
  }
});

function renderFilters(filterEl) {
  if (!filterEl) return;
  const years = Array.from(new Set(ALL_PUBS.map((p) => p.year))).sort(
    (a, b) => b - a
  );

  const chips = ["all", ...years];
  filterEl.innerHTML = chips
    .map(
      (y) => `
      <button class="chip ${y === activeYear ? "active" : ""}" data-year="${y}">
        ${y === "all" ? "All years" : y}
      </button>`
    )
    .join("");

  filterEl.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeYear = btn.dataset.year;
      filterEl
        .querySelectorAll(".chip")
        .forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      renderList(document.getElementById("pub-list"));
    });
  });
}

function renderList(listEl) {
  const filtered =
    activeYear === "all"
      ? ALL_PUBS
      : ALL_PUBS.filter((p) => String(p.year) === String(activeYear));

  if (!filtered.length) {
    listEl.innerHTML = `<p class="empty-state">No publications match this filter yet.</p>`;
    return;
  }

  listEl.innerHTML = filtered.map(renderPubItem).join("");
}

function renderPubItem(pub) {
  const links = [];
  if (pub.pdf) links.push(`<a href="${escapeAttr(pub.pdf)}" target="_blank" rel="noopener">PDF</a>`);
  if (pub.doi) links.push(`<a href="https://doi.org/${escapeAttr(pub.doi)}" target="_blank" rel="noopener">DOI</a>`);

  if (pub.url) links.unshift(`<a href="${escapeAttr(pub.url)}" target="_blank" rel="noopener">Paper page</a>`);

  const title = pub.url
    ? `<a href="${escapeAttr(pub.url)}" target="_blank" rel="noopener">${escapeHTML(pub.title)}</a>`
    : escapeHTML(pub.title);

  return `
    <article class="pub-item${pub.image ? " has-banner" : ""}">
      ${
        pub.image
          ? `<img class="pub-banner" src="${escapeAttr(pub.image)}" alt="${escapeAttr(pub.title)}" loading="lazy">${
              pub.imageCredit
                ? `<a class="pub-banner-credit" href="${escapeAttr(pub.imageCreditUrl || "#")}" target="_blank" rel="noopener">${escapeHTML(pub.imageCredit)}</a>`
                : ""
            }`
          : ""
      }
      <div class="pub-year">${pub.year}</div>
      <h3>${title}</h3>
      <div class="meta">${escapeHTML(pub.authors.join(", "))} — <em>${escapeHTML(pub.venue)}</em></div>
      ${pub.abstract ? `<p class="abstract">${escapeHTML(pub.abstract)}</p>` : ""}
      ${
        pub.tags && pub.tags.length
          ? `<div class="tags">${pub.tags
              .map((t) => `<span class="tag">${escapeHTML(t)}</span>`)
              .join("")}</div>`
          : ""
      }
      ${links.length ? `<div class="pub-links">${links.join("")}</div>` : ""}
    </article>
  `;
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}
function escapeAttr(str) {
  return escapeHTML(str).replace(/"/g, "&quot;");
}
