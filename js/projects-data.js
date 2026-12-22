// ============================================================
//  PROJECTS DATA — your single source of truth
//  Add, edit, or remove projects here. Both the homepage
//  preview and the full projects page read from this list.
//
//  • The FIRST 4 projects show on the homepage preview.
//  • ALL projects show on projects.html.
//  • To feature different projects on the homepage, just
//    reorder the array (top 4 = featured).
//  • Optional fields: context (course, club, lab or event),
//    tags, image/images/video, and either link + linkLabel
//    or links: [{ url, label }] for more than one.
//  • categories sets which filters on projects.html show it.
//    A new category name adds its own filter button.
//  • models: [{ src, label }] adds a 3D viewer (STL files) to the
//    project page; poster is the still image its card shows
//    when the project has no photos.
//  • imagePosition picks which part of a tall photo its card shows
//    ("center 70%" = lower down); the project page shows all of it.
//  • imageLink opens a file (e.g. a PDF) when the picture is clicked.
// ============================================================

const PROJECTS = [
  {
    slug: "seaad-transcriptomics",
    categories: ["Computational"],
    title: "SEA-AD Single-Nucleus Transcriptomics Analysis of Microglia",
    year: "2026",
    //blurb: "A scRNA-seq analysis of 240k microglia that quantifies how they shift into disease-associated activation states across Alzheimer's severity and genetic risk",
    
    
    description:
      "Microglia are the brain's resident immune cells. In Alzheimer's disease (AD) they shift out of their normal surveillance state into an activated one. Keren-Shaul et al. (2017) described this in mice and called the activated cells disease-associated microglia (DAM). They showed the change happens in two steps: a first step that does not need the TREM2 gene, and a second that does. That signature was defined in mouse cells. This project explores whether it holds up in human brain tissue. The data comes from the Seattle Alzheimer's Disease Brain Cell Atlas (SEA-AD), which profiled single nuclei from 84 donors spanning the full range of AD pathology (no disease to severe). Working from this, I scored each microglial nucleus against the mouse DAM and homeostatic gene lists, averaged those scores per donor, and tested them against the donors' neuropathology and cognitive records. What I found out was that the mouse signature transfers only partially.",
    

      tags: ["Scanpy", "AnnData", "Numpy", "Scipy", "pandas", "Matplotlib", "Seaborn"],
    link: "https://github.com/wnguyen36/seaad-microglia-analysis",
    linkLabel: "View on GitHub",
    images: ["assets/seaad1.png","assets/seaad2.png","assets/seaad3.png"]//
  },
  {
    slug: "surgical-grasper-attachment",
    categories: ["Devices"],
    title: "Force-Sensing Surgical Grasper Attachment",
    context: "GT Medical Robotics Club",
    year: "Fall 2026",
    description:
      "Built a clip-on attachment for surgical graspers that measures grip force and sounds an alarm when it passes a set threshold.",
    tags: ["Arduino", "C++", "Fusion 360"],
    image: "assets/grasper1.webp",
    imagePosition: "center 70%",
    poster: "assets/models/grasper-poster.webp",
    models: [
      { src: "assets/models/grasper-load-cell-mount.stl", label: "Load cell mount" },
      { src: "assets/models/grasper-finger-ring-block.stl", label: "Finger ring block" }
    ]
  },
  {
    slug: "iv-failure-mode-detection",
    categories: ["Devices", "Software"],
    title: "Multisensor IV Failure-Mode Detection & Monitoring System",
    year: "2026",
    //blurb: "Designed and prototyped a low-cost, multi-sensor attachment for gravity-based IV systems that detects and classifies three failure modes",


    description:
      "Built a $20 multisensor attachment (SL067, photoresistor) for gravity-based IV systems that detects and classifies three modes: occlusion, leakage, and normal flow. Used C++-implemented hysteresis denoising, EMA filtering, and stability gating to resolve failure modes. Created a prototype dashboard in React that centralizes all IV-bag states across the entire ward. Built as part of the MedTech Hackathon 2026 and won second place on the clinical track.",


    tags: ["C++", "Arduino", "React"],
    link: "https://github.com/wnguyen36/IIIV",
    linkLabel: "View on GitHub",
    video: "assets/IIIV.mp4"
  },
  {
    slug: "roominate",
    categories: ["Software"],
    title: "Roominate: Collaborative 3D Dorm Room Planner",
    context: "HackGT 2026",
    year: "2026",
    description:
      "Built a web app that helps roommates plan a shared dorm before move-in day, checking whether their combined furniture fits the room, budget, and housing rules. I built the 3D room design simulator, where users furnish a true-to-scale model with real IKEA and Amazon products, and the OpenAI-powered optimization features, which recommend room layouts and explain suggested changes. A deterministic TypeScript engine flags collisions, blocked doors, duplicate purchases, and overspending, so AI suggestions never override the fit and budget checks. Built in a team of three for HackGT 2026.",
    tags: ["Next.js", "React", "TypeScript", "React Three Fiber", "Python", "FastAPI", "SQLite", "OpenAI API"],
    links: [
      { url: "https://github.com/jaydendayal/roominate", label: "View on GitHub" },
      { url: "https://devpost.com/software/roominate-w92f1j", label: "View our Devpost" }
    ],
    images: [
      "assets/roominate1.webp", "assets/roominate2.webp", "assets/roominate3.webp", "assets/roominate4.webp",
      "assets/roominate5.webp", "assets/roominate6.webp", "assets/roominate7.webp", "assets/roominate8.webp"
    ]
  },
  {
    slug: "injurfree-basketball",
    categories: ["Software", "Computational"],
    title: "InjurFree: Biomechanical Injury Prevention for Basketball Athletes",
    year: "2026",
    //blurb: "Developed a functional prototype of a web application that analyzes basketball clips to detect injury-prone movements and provide feedback to athletes and coaches",


    description:
      "Developed a web application that processes basketball clips frame-by-frame for any injury-prone poses/movements; labels each timeframe with details on why it can be dangerous, and compiles an overall risk score for users. Used OpenCV and MediaPipe for computer vision analysis, SQLAlchemy and PostgreSQL for database management, and PyTorch for a machine learning framework. Built for SproutGT Hackathon 2026.",


    tags: ["OpenCV", "MediaPipe", "SQLAlchemy", "PostgreSQL", "Numpy", "PyTorch", "Next.js", "TypeScript", "React"],
    link: "https://devpost.com/software/injure-free",
    linkLabel: "View our Devpost",
    image: "assets/injurfree1.png"
  },
  {
    slug: "egg-monitor",
    categories: ["Devices", "Computational"],
    title: "Electrogastrogram (EGG) Monitor for Gallstone-Risk Analysis in GLP-1 Patients",
    context: "BMED 2250",
    year: "2026",
    description:
      "Created a functional EGG monitor prototype that measures and analyzes gastric activity. Uses a Python script for reading and a MATLAB script for signal processing. Developed a MATLAB-only simulation to prove logic with 80 simulated gastric readings.",
    tags: ["Python", "MATLAB", "Signal Processing"],
    image: "assets/egg1.webp",
    imagePosition: "center 62%"
  },
  {
    slug: "electrochemical-sensor-array",
    categories: ["Devices", "Biotech"],
    title: "At-Line Electrochemical Sensor Array & Custom Electroplating Cap",
    context: "Yeo Research Group",
    year: "2026",
    description:
      "Fabricated 10+ configurations of an at-line electrochemical sensor array to measure crucial parameters in bioreactors. Designed and printed 5+ iterations of a custom cap used for electroplating in bulk.",
    tags: ["Fusion 360", "3D Printing", "PDMS Molding", "Electroplating", "Soldering"],
    image: "assets/sensor1.webp",
    imagePosition: "center 55%",
    poster: "assets/models/electroplating-cap-poster.webp",
    models: [{ src: "assets/models/electroplating-cap.stl", label: "Electroplating cap" }]
  },
  {
    slug: "unet-nuclei-prediction",
    categories: ["Computational"],
    title: "U-Net Model for Nuclei Location Prediction",
    context: "Integrative Systems Biology Lab",
    year: "2026",
    description:
      "Currently developing a U-Net (convolutional neural network) trained on local lab data to predict nuclei location, offsetting the need to use dyes which may affect cell dynamics.",
    tags: ["Python", "PyTorch", "Deep Learning"]
  },
  {
    slug: "harlequin-ichthyosis-proposal",
    categories: ["Biotech"],
    title: "Ex Vivo Lentiviral Correction of ABCA12 in Basal Stem Cells for Infantile Harlequin Ichthyosis (Proposal)",
    context: "BMED 3600",
    year: "2026",
    description:
      "Proposed a stem cell and autograft hybrid therapy to address ABCA12 mutations responsible for Harlequin Ichthyosis. Presented proposal in poster and research paper format.",
    tags: ["Gene Therapy", "Stem Cells", "Research Proposal"],
    link: "assets/bmed3600-poster.pdf",
    linkLabel: "View the poster",
    image: "assets/bmed3600-poster.webp",
    imagePosition: "top",
    imageLink: "assets/bmed3600-poster.pdf"
  },
  {
    slug: "tegaderm-redesign",
    categories: ["Devices"],
    title: "Skin-Sensitive Tegaderm Redesign",
    year: "2025",
    //blurb: "Semester-long design and prototyping project to improve the Tegaderm (clear wound dressing) to be more accessible for patients with sensitive skin/eczema",
   
   
    description:
      "Semester-long design and prototyping project to improve the Tegaderm (clear wound dressing) to be more accessible for patients with sensitive skin/eczema. Iterated through 10 different designs, settling on a silicone-based adhesive alternative. Tested a prototype of this adhesive against Tegaderm's, supporting that it is more gentle and thus more suitable for patients with sensitive skin.",
    tags: ["Medical Device Design", "Prototyping"],
    link: "assets/tegaderm1.pdf",


    linkLabel: "View the design report",
    image: "assets/tegaderm2.png"
  }
];

// Normalises a project's image data to a flat array of URLs.
// Supports both `image: "single.png"` and `images: ["a.png", "b.png"]`.
function getImages(p) {
  if (Array.isArray(p.images) && p.images.length) return p.images.filter(Boolean);
  if (p.image && p.image.trim()) return [p.image.trim()];
  return [];
}

// Builds the tag row for a project, or nothing when it has no tags.
function buildTags(p) {
  if (!p.tags || !p.tags.length) return "";
  return `<div class="project-card__tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>`;
}

// Builds the external link row for a project.
// Supports both `link` + `linkLabel` and `links: [{ url, label }]`.
function buildLinks(p) {
  const links = p.links || (p.link ? [{ url: p.link, label: p.linkLabel }] : []);
  if (!links.length) return "";
  const items = links
    .map((l) => `<a class="project-card__link" href="${l.url}" target="_blank" rel="noopener">${l.label || "View"} →</a>`)
    .join("");
  return `<div class="project-card__links">${items}</div>`;
}

// Lazily creates a singleton lightbox overlay on the document body.
function getLightbox() {
  let lb = document.getElementById("_carousel_lightbox");
  if (lb) return lb;

  lb = document.createElement("div");
  lb.id = "_carousel_lightbox";
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.hidden = true;
  lb.innerHTML = `
    <button class="lightbox__close" aria-label="Close image">&#215;</button>
    <img class="lightbox__img" src="" alt="" />
  `;

  function close() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  lb.querySelector(".lightbox__close").addEventListener("click", close);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) close(); });

  document.body.appendChild(lb);
  return lb;
}

// Builds a carousel DOM element for the given image list.
// Pass contain=true to use object-fit:contain (shows full image, no cropping).
// Pass position to choose which part of a cropped image shows.
// Pass href to open that file on click instead of the lightbox.
// Returns null when images is empty.
function buildCarousel(images, altText, { contain = false, position = "", href = "" } = {}) {
  if (!images || images.length === 0) return null;

  const el = document.createElement("div");
  el.className = contain ? "carousel carousel--contain" : "carousel";

  el.innerHTML = `
    <img class="carousel__img" src="${images[0]}" alt="${altText}" />
    ${images.length > 1 ? `
      <button class="carousel__btn carousel__btn--prev" aria-label="Previous image">&#8249;</button>
      <button class="carousel__btn carousel__btn--next" aria-label="Next image">&#8250;</button>
      <span class="carousel__counter">1 / ${images.length}</span>
    ` : ""}
  `;

  const img = el.querySelector(".carousel__img");
  img.style.objectPosition = position;
  if (href) img.style.cursor = "pointer";

  img.addEventListener("click", (e) => {
    e.stopPropagation();
    if (href) {
      window.open(href, "_blank", "noopener");
      return;
    }
    const lb = getLightbox();
    lb.querySelector(".lightbox__img").src = img.src;
    lb.querySelector(".lightbox__img").alt = img.alt;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lb.querySelector(".lightbox__close").focus();
  });

  if (images.length > 1) {
    let current = 0;
    const counter = el.querySelector(".carousel__counter");

    function go(delta) {
      current = (current + delta + images.length) % images.length;
      img.src = images[current];
      img.alt = `${altText} — image ${current + 1} of ${images.length}`;
      counter.textContent = `${current + 1} / ${images.length}`;

      const cls = delta > 0 ? "carousel__img--in-right" : "carousel__img--in-left";
      img.classList.remove("carousel__img--in-right", "carousel__img--in-left");
      void img.offsetWidth; // force reflow to restart animation
      img.classList.add(cls);
    }

    el.querySelector(".carousel__btn--prev").addEventListener("click", (e) => { e.stopPropagation(); go(-1); });
    el.querySelector(".carousel__btn--next").addEventListener("click", (e) => { e.stopPropagation(); go(1); });
  }

  return el;
}

// Images for a project's card: its own photos, or the still of its 3D model.
function getCardImages(p) {
  const images = getImages(p);
  return images.length || !p.poster ? images : [p.poster];
}

// Builds the 3D viewer for a project's STL models. three.js is only
// downloaded here; if it can't run, the poster image stays in place.
function buildModelViewer(p) {
  const el = document.createElement("div");
  el.className = "model-viewer";
  el.innerHTML = `
    <div class="model-viewer__stage">
      <img class="model-viewer__poster" src="${p.poster}" alt="3D model of ${p.title}" />
    </div>
    <div class="model-viewer__bar">
      <div class="model-viewer__parts">
        ${p.models.map((m, i) => `<button class="chip" aria-pressed="${i === 0}">${m.label}</button>`).join("")}
      </div>
      <span class="model-viewer__hint">Loading 3D model…</span>
      <div class="model-viewer__tools" hidden>
        <button class="chip" data-tool="out" aria-label="Zoom out">−</button>
        <button class="chip" data-tool="in" aria-label="Zoom in">+</button>
        <button class="chip" data-tool="reset">Reset</button>
      </div>
    </div>
  `;

  const stage = el.querySelector(".model-viewer__stage");
  const hint = el.querySelector(".model-viewer__hint");
  const parts = [...el.querySelectorAll(".model-viewer__parts .chip")];
  const fail = () => { hint.textContent = "The 3D model couldn't load."; };

  import("./model-viewer.js").then(async ({ mountViewer }) => {
    const viewer = mountViewer(stage);
    try {
      await viewer.show(p.models[0]);
    } catch (err) {
      viewer.canvas.remove();
      throw err;
    }
    el.querySelector(".model-viewer__poster").remove();
    hint.textContent = "Drag to rotate";

    const tools = el.querySelector(".model-viewer__tools");
    tools.hidden = false;
    tools.addEventListener("click", (e) => {
      const tool = e.target.dataset.tool;
      if (tool === "in") viewer.zoomBy(1.25);
      if (tool === "out") viewer.zoomBy(0.8);
      if (tool === "reset") viewer.reset();
    });

    parts.forEach((btn, i) => btn.addEventListener("click", () => {
      parts.forEach((b) => b.setAttribute("aria-pressed", b === btn));
      viewer.show(p.models[i]).catch(fail);
    }));
  }).catch(fail);

  return el;
}

// Builds a <video> element for a project that has a video field.
function buildVideo(src) {
  if (!src) return null;
  const el = document.createElement("video");
  el.src = src;
  el.controls = true;
  el.muted = true;
  el.loop = true;
  el.playsInline = true;
  el.className = "project-video";
  return el;
}

// Wires up a project card so clicking (or pressing Enter/Space) navigates
// to that project's dedicated page. Clicks on the card's own external
// link are left alone so they open in their own tab as normal.
function goToProjectPage(card, p) {
  const url = `project.html?slug=${encodeURIComponent(p.slug)}`;

  card.addEventListener("click", (e) => {
    if (e.target.closest(".project-card__link")) return;
    window.location.href = url;
  });

  card.addEventListener("keydown", (e) => {
    if (e.target.closest(".project-card__link")) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      window.location.href = url;
    }
  });
}
