// Renders the Blog page from data/blog.json. Posts expand in place
// rather than linking to separate pages, so adding a post only ever
// means adding an object to the JSON file.
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("blog-list");
  if (!container) return;

  try {
    const posts = await loadData("data/blog.json");
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    if (!posts.length) {
      container.innerHTML = `<p class="empty-state">No posts yet — check back soon.</p>`;
      return;
    }

    container.innerHTML = posts.map(renderBlogCard).join("");

    container.querySelectorAll(".read-more").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".blog-card");
        const expanded = card.classList.toggle("expanded");
        btn.textContent = expanded ? "Show less ↑" : "Read more →";
      });
    });
  } catch (err) {
    console.error(err);
    container.innerHTML = `<p class="empty-state">Could not load posts right now.</p>`;
  }
});

function renderBlogCard(post) {
  return `
    <article class="blog-card">
      <div class="meta">${formatDate(post.date)} · ${escapeHTML(post.author || "")}</div>
      <h2>${escapeHTML(post.title)}</h2>
      <p class="excerpt">${escapeHTML(post.excerpt)}</p>
      <div class="content">${escapeHTML(post.content || "")}</div>
      ${
        post.tags && post.tags.length
          ? `<div class="tags">${post.tags
              .map((t) => `<span class="tag">${escapeHTML(t)}</span>`)
              .join("")}</div>`
          : ""
      }
      <p style="margin-top:14px;"><button class="read-more">Read more →</button></p>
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
