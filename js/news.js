// Renders the News page from data/news.json.
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("news-list-full");
  if (!container) return;

  try {
    const items = await loadData("data/news.json");
    items.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (!items.length) {
      container.innerHTML = `<p class="empty-state">No news yet — check back soon.</p>`;
      return;
    }

    container.innerHTML = items.map(renderNewsCard).join("");
  } catch (err) {
    console.error(err);
    container.innerHTML = `<p class="empty-state">Could not load news right now.</p>`;
  }
});

function renderNewsCard(item) {
  return `
    <article class="news-card">
      <div class="news-date">${formatDate(item.date)}</div>
      <div>
        ${item.tag ? `<span class="news-tag">${escapeHTML(item.tag)}</span>` : ""}
        <h3>${
          item.link
            ? `<a href="${escapeAttr(item.link)}" target="_blank" rel="noopener">${escapeHTML(item.title)}</a>`
            : escapeHTML(item.title)
        }</h3>
        <p>${escapeHTML(item.summary)}</p>
      </div>
    </article>
  `;
}

function formatDate(iso) {
  // Parse "YYYY-MM-DD" as a local date so it doesn't shift a day west of UTC.
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}
function escapeAttr(str) {
  return escapeHTML(str).replace(/"/g, "&quot;");
}
