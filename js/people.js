// Renders the People page. Editing team members only ever requires
// editing data/people.json — this script handles all the markup.
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("people-container");
  if (!container) return;

  try {
    const data = await loadData("data/people.json");
    if (!data.groups.length) {
      container.innerHTML = `<p class="empty-state">No team members listed yet.</p>`;
      return;
    }

    container.innerHTML = data.groups
      .map((group) => {
        const cards = group.members.map(renderPersonCard).join("");
        return `
          <h2 class="role-heading">${escapeHTML(group.role)}</h2>
          <div class="grid">${cards}</div>
        `;
      })
      .join("");
  } catch (err) {
    console.error(err);
    container.innerHTML = `<p class="empty-state">Could not load team data right now.</p>`;
  }
});

function renderPersonCard(person) {
  const links = [];
  if (person.email) {
    links.push(`<a href="mailto:${escapeAttr(person.email)}">Email</a>`);
  }
  if (person.website) {
    links.push(
      `<a href="${escapeAttr(person.website)}" target="_blank" rel="noopener">Website</a>`
    );
  }

  return `
    <div class="card">
      ${
        person.photo
          ? `<img src="${escapeAttr(
              person.photo
            )}" alt="${escapeAttr(person.name)}" class="avatar" style="border-radius:50%;object-fit:cover;">`
          : `<div class="avatar">${initials(person.name)}</div>`
      }
      <h3>${escapeHTML(person.name)}</h3>
      <div class="role">${escapeHTML(person.title)}</div>
      <div class="aff">${escapeHTML(person.affiliation)}</div>
      ${person.bio ? `<p class="bio">${escapeHTML(person.bio)}</p>` : ""}
      ${links.length ? `<div class="links">${links.join("")}</div>` : ""}
    </div>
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
