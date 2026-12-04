// Populates homepage stats and preview cards from the same JSON data
// used on the People and Publications pages, so numbers never go stale.
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const [peopleData, pubsData, newsData, partnersData] = await Promise.all([
        loadData("data/people.json"),
        loadData("data/publications.json"),
        loadData("data/news.json"),
        loadData("data/partners.json"),
    ]);

    const memberCount = peopleData.groups.reduce(
      (sum, g) => sum + g.members.length,
      0
    );
    const years = pubsData.map((p) => p.year);
    const yearSpan = years.length
      ? `${Math.min(...years)}–${Math.max(...years)}`
      : "—";

    setText("stat-people", memberCount);
    setText("stat-pubs", pubsData.length);
    setText("stat-years", yearSpan);

    renderPreviewPeople(peopleData);
    renderPreviewPubs(pubsData);
    renderNewsStrip(newsData);
      renderPartners(partnersData);
  } catch (err) {
    console.error(err);
  }
});

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function renderPreviewPeople(data) {
  const container = document.getElementById("people-preview");
  if (!container) return;
  // Show PI + Co-PIs first, cap at 3 cards on the homepage.
  const flat = data.groups.flatMap((g) =>
    g.members.map((m) => ({ ...m, role: g.role }))
  );
  container.innerHTML = flat
    .slice(0, 3)
    .map(
      (m) => `
    <div class="card">
      ${
        m.photo
          ? `<img src="${escapeAttr(m.photo)}" alt="${escapeAttr(m.name)}" class="avatar" style="border-radius:50%;object-fit:cover;">`
          : `<div class="avatar">${initials(m.name)}</div>`
      }
      <h3>${escapeHTML(m.name)}</h3>
      <div class="role">${escapeHTML(m.title || m.role)}</div>
      <div class="aff">${escapeHTML(m.affiliation)}</div>
    </div>`
    )
    .join("");
}

function renderPreviewPubs(pubs) {
  const container = document.getElementById("pubs-preview");
  if (!container) return;
  const sorted = [...pubs].sort((a, b) => b.year - a.year).slice(0, 3);
  container.innerHTML = sorted
    .map(
      (p) => `
    <div class="pub-item${p.image ? " has-banner" : ""}">
      ${p.image ? `<img class="pub-banner" src="${escapeAttr(p.image)}" alt="${escapeAttr(p.title)}" loading="lazy">${
        p.imageCredit ? `<a class="pub-banner-credit" href="${escapeAttr(p.imageCreditUrl || "#")}" target="_blank" rel="noopener">${escapeHTML(p.imageCredit)}</a>` : ""
      }` : ""}
      <div class="pub-year">${p.year}</div>
      <h3>${
        p.url
          ? `<a href="${escapeAttr(p.url)}" target="_blank" rel="noopener">${escapeHTML(p.title)}</a>`
          : escapeHTML(p.title)
      }</h3>
      <div class="meta">${escapeHTML(p.authors.join(", "))} — ${escapeHTML(
        p.venue
      )}</div>
    </div>`
    )
    .join("");
}

function renderNewsStrip(items) {
  const container = document.getElementById("news-strip");
  if (!container) return;
  const sorted = [...items].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
  container.innerHTML = sorted
    .map(
      (item) => `
    <div class="news-row">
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
    </div>`
    )
    .join("");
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

function renderPartners(partners) {
    const container = document.getElementById("partner-row");
    if (!container) return;
    container.innerHTML = partners
        .map(
            (p) => `
    <a class="partner-logo" href="${escapeAttr(p.url || "#")}" ${
                p.url ? 'target="_blank" rel="noopener"' : ""
            } title="${escapeAttr(p.name)}">
      <img src="${escapeAttr(p.logo)}" alt="${escapeAttr(p.name)} logo"
           onerror="this.replaceWith(Object.assign(document.createElement('div'), {textContent: '${escapeAttr(
                p.name
            )}', style: 'font-weight:700;color:var(--primary-dark);font-family:var(--font-display);'}))">
      <span class="partner-role">${escapeHTML(p.role || "")}</span>
    </a>`
        )
        .join("");
}
