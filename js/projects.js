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

  const carousel = buildCarousel(getImages(p), p.title, { contain: !!p.imageContain });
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
}
