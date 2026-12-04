// Renders and controls the photo card slider that sits beside the
// breathing circle in the hero. Reads data/gallery.json — add or remove
// photo entries there and the slider updates automatically.
document.addEventListener("DOMContentLoaded", async () => {
  const frame = document.getElementById("hero-slider-frame");
  if (!frame) return;

  let slides = [];
  try {
    slides = await loadData("data/gallery.json");
  } catch (err) {
    console.error(err);
    return;
  }
  if (!slides.length) return;

  let current = 0;
  const track = document.createElement("div");
  track.className = "slider-track";
  track.innerHTML = slides
    .map(
      (s, i) => `
      <div class="slide tone-${i % 4}" ${
        s.image ? `style="background-image:url('${escapeAttr(s.image)}')"` : ""
      } role="img" aria-label="${escapeAttr(s.alt || s.caption || "")}">
        <div class="slide-caption">${escapeHTML(s.caption || "")}${
          s.credit
            ? `<a class="slide-credit" href="${escapeAttr(s.creditUrl || "#")}" target="_blank" rel="noopener">${escapeHTML(s.credit)}</a>`
            : ""
        }</div>
      </div>`
    )
    .join("");

  const prevBtn = document.createElement("button");
  prevBtn.className = "slider-nav prev";
  prevBtn.setAttribute("aria-label", "Previous photo");
  prevBtn.innerHTML = "&#8592;";

  const nextBtn = document.createElement("button");
  nextBtn.className = "slider-nav next";
  nextBtn.setAttribute("aria-label", "Next photo");
  nextBtn.innerHTML = "&#8594;";

  frame.append(track, prevBtn, nextBtn);

  const dotsWrap = document.getElementById("hero-slider-dots");
  if (dotsWrap) {
    dotsWrap.innerHTML = slides
      .map((_, i) => `<button aria-label="Go to photo ${i + 1}"></button>`)
      .join("");
  }
  const dots = dotsWrap ? Array.from(dotsWrap.children) : [];

  function render() {
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  function go(delta) {
    current = (current + delta + slides.length) % slides.length;
    render();
  }

  prevBtn.addEventListener("click", () => go(-1));
  nextBtn.addEventListener("click", () => go(1));
  dots.forEach((d, i) =>
    d.addEventListener("click", () => {
      current = i;
      render();
    })
  );

  render();

  // Auto-advance, paused on hover/focus and disabled for reduced motion.
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (!prefersReducedMotion && slides.length > 1) {
    let timer = setInterval(() => go(1), 4500);
    frame.addEventListener("mouseenter", () => clearInterval(timer));
    frame.addEventListener("mouseleave", () => {
      timer = setInterval(() => go(1), 4500);
    });
  }
});

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}
function escapeAttr(str) {
  return escapeHTML(str).replace(/"/g, "&quot;");
}
