// projects.js — full projects page

function buildFullCard(p) {
  const card = document.createElement("article");
  card.className = "project-card";
  card.setAttribute("data-reveal", "");
  card.setAttribute("data-reveal-manual", "");
  card.setAttribute("role", "link");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", `View project: ${p.title}`);

  card.innerHTML = `
    <div class="project-card__top">
      <h3 class="project-card__title">${p.title}</h3>
      <span class="project-card__year">${p.year}</span>
    </div>
    ${p.context ? `<p class="project-card__context">${p.context}</p>` : ""}
    ${buildTags(p)}
    ${buildLinks(p)}
  `;

  const carousel = buildCarousel(getCardImages(p), p.title, { contain: !!p.imageContain, position: p.imagePosition, href: p.imageLink });
  if (carousel) card.insertBefore(carousel, card.firstChild);

  const video = buildVideo(p.video);
  if (video) card.insertBefore(video, card.firstChild);

  goToProjectPage(card, p);

  return card;
}

const all = document.getElementById("projectsAll");
if (all) {
  PROJECTS.forEach(p => all.appendChild(buildFullCard(p)));
  Reveal.staggerChildren(all);
  buildFilters(all);
}

// Adds one filter button per category. The choice is kept in the URL
// (?type=Devices) so it survives opening a project and going back.
function buildFilters(grid) {
  const bar = document.getElementById("projectFilters");
  const cards = [...grid.children];
  const names = ["All", ...new Set(PROJECTS.flatMap((p) => p.categories || []))];
  const matches = (p, name) => name === "All" || (p.categories || []).includes(name);

  bar.innerHTML = names
    .map((n) => `<button class="chip" data-filter="${n}">${n} <span class="chip__count">${PROJECTS.filter((p) => matches(p, n)).length}</span></button>`)
    .join("");
  const buttons = [...bar.children];

  function apply(name) {
    buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === name));
    let shown = 0;
    cards.forEach((card, i) => {
      card.hidden = !matches(PROJECTS[i], name);
      if (!card.hidden) card.style.transitionDelay = `${Math.min(shown++ * 60, 300)}ms`;
    });
  }

  buttons.forEach((b) => b.addEventListener("click", () => {
    const name = b.dataset.filter;
    apply(name);
    history.replaceState(null, "", name === "All" ? location.pathname : `?type=${encodeURIComponent(name)}`);
  }));

  const initial = new URLSearchParams(location.search).get("type");
  apply(names.includes(initial) ? initial : "All");
}
