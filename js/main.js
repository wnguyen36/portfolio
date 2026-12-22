// main.js — homepage

// The hero is always visible on load, so reveal it once immediately
// instead of routing it through the scroll-triggered IntersectionObserver.
// That observer's rootMargin is viewport-relative, and on mobile the
// address bar resizes window.innerHeight by ~50-60px while scrolling —
// which sits right where the hero's bottom edge falls, so its
// intersection ratio was flickering across the threshold and re-firing
// the reveal transition on every resize.
requestAnimationFrame(() => {
  document.querySelectorAll(".intro [data-reveal]").forEach((el) => el.classList.add("is-revealed"));
});

// Build a project card from a data object.
// Shared shape so homepage + projects page look identical.
// The whole card links through to that project's dedicated page.
function buildCard(p) {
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

// Homepage shows only the first 4 projects.
const preview = document.getElementById("projectsPreview");
if (preview) {
  PROJECTS.slice(0, 4).forEach(p => preview.appendChild(buildCard(p)));
  Reveal.staggerChildren(preview);
}

// Build the real email address only on click, so it never appears in the
// page source where scrapers could collect it.
const emailLink = document.getElementById("emailLink");
if (emailLink) {
  emailLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = `mailto:${emailLink.dataset.user}@${emailLink.dataset.domain}`;
  });
}

// Hide the photo placeholder once a real image loads.
const photo = document.getElementById("profilePhoto");
if (photo && photo.getAttribute("src")) {
  photo.addEventListener("load", () => {
    const ph = document.querySelector(".intro__photo-placeholder");
    if (ph) ph.style.display = "none";
  });
}

// Rotate "Hello" through native scripts every few seconds, sliding
// downward as one word scrolls out and the next scrolls in underneath.
const GREETINGS = [
  "Hello!",      // English
  "你好!",        // Chinese
  "こんにちは!",    // Japanese
  "안녕하세요!",    // Korean
  "Xin chào!",   // Vietnamese
  "Ciao!",       // Italian
  "Hola!",       // Spanish
  "Bonjour!",    // French
  "Hallo!",      // German
  "Привет!",     // Russian
  "مرحباً!",      // Arabic
];

const greetingWord = document.getElementById("greetingWord");
if (greetingWord) {
  const ROTATE_MS = 3000;
  const TRANSITION_MS = 500;
  let current = 0; // GREETINGS starts on "Hello"

  function nextGreetingIndex() {
    let i = Math.floor(Math.random() * GREETINGS.length);
    while (i === current && GREETINGS.length > 1) {
      i = Math.floor(Math.random() * GREETINGS.length);
    }
    return i;
  }

  setInterval(() => {
    current = nextGreetingIndex();
    greetingWord.classList.add("intro__greeting-word--out");

    setTimeout(() => {
      greetingWord.textContent = GREETINGS[current];
      // Jump above the viewport with transitions off, then let the
      // normal transition carry it back down into place.
      greetingWord.style.transitionDuration = "0s";
      greetingWord.classList.remove("intro__greeting-word--out");
      greetingWord.classList.add("intro__greeting-word--in");
      void greetingWord.offsetWidth; // force reflow
      greetingWord.style.transitionDuration = "";
      greetingWord.classList.remove("intro__greeting-word--in");
    }, TRANSITION_MS);
  }, ROTATE_MS);
}
