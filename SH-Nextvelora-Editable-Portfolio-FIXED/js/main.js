// Shared website behavior for every page.
const $ = (selector) => document.querySelector(selector);
const placeholder = (title = "Add image", kind = "project") =>
  `<div class="image-slot ${kind}-slot" role="img" aria-label="${title} image placeholder"><span>＋</span><strong>${title}</strong></div>`;
const imageMarkup = (src, alt, kind = "project") =>
  src ? `<img class="card-image" src="${src}" alt="${alt}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'image-slot',innerHTML:'<span>＋</span><strong>Image not found</strong><small>Check the image path in js/data.js</small>'}))">`
    : placeholder(alt, kind);

(() => {
  const themeKey = "sh-nextvelora-theme";
  const legacyThemeKey = "awt-theme";
  const applyTheme = (value) => {
    const next = value === "dark" ? "dark" : "light";
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.classList.toggle("light", next === "light");
    document.body.classList.toggle("dark", next === "dark");
    document.body.classList.toggle("light", next === "light");
    const button = $(".theme");
    if (button) {
      button.textContent = next === "dark" ? "☼" : "☾";
      button.setAttribute("aria-label", next === "dark" ? "Switch all pages to light mode" : "Switch all pages to dark mode");
      button.setAttribute("title", "Change theme for the entire website");
      button.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
    }
    return next;
  };
  let theme = "light";
  try {
    theme = localStorage.getItem(themeKey) || localStorage.getItem(legacyThemeKey) || "light";
  } catch (e) { }
  theme = applyTheme(theme);
  const themeButton = $(".theme");
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      theme = applyTheme(document.body.classList.contains("dark") ? "light" : "dark");
      try {
        localStorage.setItem(themeKey, theme);
        localStorage.setItem(legacyThemeKey, theme);
      } catch (e) { }
    });
  }
  // If the theme is changed in another open tab, synchronize this page too.
  window.addEventListener("storage", (event) => {
    if (event.key === themeKey || event.key === legacyThemeKey) {
      theme = applyTheme(event.newValue || "light");
    }
  });

  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
    a.addEventListener("click", () => { const n = $(".nav"); if (n) n.classList.remove("open"); if (menu) menu.setAttribute("aria-expanded", "false"); });
  });
  const menu = $(".menu");
  if (menu) menu.addEventListener("click", () => {
    const nav = $(".nav");
    if (nav) { nav.classList.toggle("open"); menu.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false"); }
  });
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  if (typeof portfolioData !== 'undefined') {
    const skillGrid = $("#skillGrid"), projectGrid = $("#projectGrid"), certificateGrid = $("#certificateGrid");
    const timelineGrid = $("#timelineGrid"), educationGrid = $("#educationGrid"), blogGrid = $("#blogGrid");
    if (skillGrid) portfolioData.skills.forEach(item => skillGrid.insertAdjacentHTML("beforeend",
      `<article class="card skill-card">${imageMarkup(item.image, item.title, "skill")}<div class="card-icon">${item.icon || "✧"}</div><h3>${item.title}</h3><p>${item.description}</p></article>`));
    if (projectGrid) portfolioData.projects.forEach((item, i) => projectGrid.insertAdjacentHTML("beforeend",
      `<article class="card project-card" style="--card-index:${i}">${imageMarkup(item.image, item.title, "project")}<div class="project-card-body"><div class="project-topline"><span class="project-icon">${item.icon || "⌘"}</span><span class="project-label">PROJECT ${String(i + 1).padStart(2, "0")}</span></div><h3>${item.title}</h3><p>${item.description}</p><div class="tag-list">${(item.tags || []).map(t => `<span>${t}</span>`).join("")}</div><button class="btn project-view" type="button" data-project-view="${i}">View Project <span aria-hidden="true">↗</span></button></div></article>`));
    if (certificateGrid) portfolioData.certificates.forEach((item, i) => certificateGrid.insertAdjacentHTML("beforeend",
      `<article class="card certificate-card" style="--card-index:${i}">${imageMarkup(item.image, item.title, "certificate")}<div class="certificate-number">CERTIFICATE ${String(i + 1).padStart(2, "0")}</div><h3>${item.title}</h3><p>${item.description}</p><div class="certificate-actions"><button class="btn primary" type="button" data-certificate-view="${i}">View Certificate ↗</button></div><p class="edit-hint"></p></article>`));
    if (timelineGrid) {
      const entries = [...portfolioData.education, ...portfolioData.experience.map(x => ({ period: x.date, level: "Experience", title: x.title, institution: x.organization, description: x.description }))];
      entries.forEach(item => timelineGrid.insertAdjacentHTML("beforeend",
        `<article class="timeline-card"><span class="timeline-period">${item.period}</span><small>${item.level || "Experience"}</small><h3>${item.title}</h3><h4>${item.institution}</h4><p>${item.description}</p></article>`));
    }
    if (educationGrid) portfolioData.education.forEach(item => educationGrid.insertAdjacentHTML("beforeend",
      `<article class="card education-card"><div class="card-icon">${item.level.includes("Bachelor") ? "🎓" : item.level.includes("Pre") ? "▣" : "▤"}</div><span class="timeline-period">${item.period}</span><small>${item.level}</small><h3>${item.title}</h3><h4>${item.institution}</h4><p>${item.description}</p></article>`));
    if (blogGrid) portfolioData.blogs.forEach(item => blogGrid.insertAdjacentHTML("beforeend",
      `<article class="card blog-card"><div class="blog-art"><span>✦</span><small>${item.read}</small></div><p class="blog-date">▣ ${item.date}　◷ ${item.read}</p><h3>${item.title}</h3><p>${item.description}</p><span class="text-link">Portfolio article preview</span></article>`));
  }

  // Accessible image/detail viewer for project and certificate cards.
  const openViewer = (title, description, image, label) => {
    let modal = $("#portfolioViewer");
    if (!modal) {
      document.body.insertAdjacentHTML("beforeend", `<div class="portfolio-viewer" id="portfolioViewer" role="dialog" aria-modal="true" aria-labelledby="viewerTitle" hidden><div class="viewer-backdrop" data-viewer-close></div><div class="viewer-panel"><button class="viewer-close" type="button" aria-label="Close preview" data-viewer-close>×</button><div id="viewerContent"></div></div></div>`);
      modal = $("#portfolioViewer");
    }
    const content = $("#viewerContent");
    const media = image ? `<img class="viewer-image" src="${image}" alt="${title}">` : `<div class="viewer-empty"><span>＋</span><strong>Image not added yet</strong><p>Add the original ${label.toLowerCase()} image in <code>js/data.js</code> to preview it here.</p></div>`;
    content.innerHTML = `${media}<p class="eyebrow">${label}</p><h2 id="viewerTitle">${title}</h2><p>${description}</p>`;
    modal.hidden = false;
    document.body.classList.add("viewer-open");
    const close = () => { modal.hidden = true; document.body.classList.remove("viewer-open"); };
    modal.querySelectorAll("[data-viewer-close]").forEach(el => el.onclick = close);
    const esc = e => { if (e.key === "Escape" && !modal.hidden) { close(); document.removeEventListener("keydown", esc); } };
    document.addEventListener("keydown", esc);
  };
  document.addEventListener("click", (event) => {
    const certButton = event.target.closest("[data-certificate-view]");
    if (certButton && typeof portfolioData !== "undefined") {
      const item = portfolioData.certificates[Number(certButton.dataset.certificateView)];
      if (item) openViewer(item.title, item.description, item.image, "CERTIFICATE PREVIEW");
    }
    const projectButton = event.target.closest("[data-project-view]");
    if (projectButton && typeof portfolioData !== "undefined") {
      const item = portfolioData.projects[Number(projectButton.dataset.projectView)];
      if (item) openViewer(item.title, item.description, item.image, "PROJECT PREVIEW");
    }
  });

  const speechText = $("#speechText"), speak = $("#speakIntro"), pause = $("#pauseIntro"), stop = $("#stopIntro");
  if (speak && speechText && "speechSynthesis" in window) {
    speak.addEventListener("click", () => { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(speechText.textContent); u.rate = .95; window.speechSynthesis.speak(u); });
    if (pause) pause.addEventListener("click", () => { if (window.speechSynthesis.speaking) window.speechSynthesis.pause(); });
    if (stop) stop.addEventListener("click", () => window.speechSynthesis.cancel());
  } else[speak, pause, stop].filter(Boolean).forEach(b => b.disabled = true);
})();