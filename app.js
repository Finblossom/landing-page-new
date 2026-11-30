/**
 * Finblossom Portal — Interactive "Select Your Project" Engine
 */
(function () {
  "use strict";

  const config = window.FINBLOSSOM_CONFIG;
  if (!config || !Array.isArray(config.projects)) return;

  const projects = config.projects;
  const rosterEl = document.getElementById("projectRoster");
  const mobileTabsEl = document.getElementById("mobileTabs");
  const hudSlotTag = document.getElementById("hudSlotTag");
  const hudActiveTitle = document.getElementById("hudActiveTitle");
  const hudActiveSub = document.getElementById("hudActiveSub");
  const hudLaunchBtn = document.getElementById("hudLaunchBtn");
  const hudLaunchLabel = document.getElementById("hudLaunchLabel");

  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");

  const sfxToggle = document.getElementById("sfxToggle");
  const sfxIcon = document.getElementById("sfxIcon");

  const warpOverlay = document.getElementById("warpOverlay");
  const warpTitle = document.getElementById("warpTitle");
  const warpUrl = document.getElementById("warpUrl");

  // Sync brand links & year
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const waQuickLink = document.getElementById("waQuickLink");
  const footerWa = document.getElementById("footerWa");
  const footerEmail = document.getElementById("footerEmail");
  if (config.brand.whatsappUrl) {
    if (waQuickLink) waQuickLink.href = config.brand.whatsappUrl;
    if (footerWa) footerWa.href = config.brand.whatsappUrl;
  }
  if (config.brand.email && footerEmail) {
    footerEmail.href = `mailto:${config.brand.email}`;
    footerEmail.textContent = config.brand.email;
  }

  // Default active index = center flagship project (Website & Aplikasi)
  let activeIndex = Math.max(
    0,
    projects.findIndex((p) => p.isPrimary)
  );
  let sfxEnabled = false;
  let audioCtx = null;

  /* ------------------------------------------------------------------------
     Optional Lightweight Web Audio Synthesizer (Zero External Assets)
     ------------------------------------------------------------------------ */
  function playTone(type) {
    if (!sfxEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === "select") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(740, now + 0.06);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === "launch") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      }
    } catch (_) {
      // Ignore audio errors
    }
  }

  /* ------------------------------------------------------------------------
     Render Cards & Mobile Tabs
     ------------------------------------------------------------------------ */
  function renderRoster() {
    rosterEl.innerHTML = "";
    mobileTabsEl.innerHTML = "";

    projects.forEach((proj, idx) => {
      // Mobile quick tab
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "mobile-tab";
      tab.setAttribute("role", "tab");
      tab.dataset.index = String(idx);
      tab.textContent = proj.id === "web-app" ? "★ Web & App" : proj.id === "nfc" ? "NFC" : "Wedding";
      tab.addEventListener("click", () => {
        setActiveProject(idx, true);
        const card = rosterEl.children[idx];
        if (card && window.innerWidth <= 860) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
      mobileTabsEl.appendChild(tab);

      // Project Card (semantic <a> so middle-click, right-click, screen-reader all work)
      const card = document.createElement("a");
      card.href = proj.url;
      card.className = `project-card${proj.isPrimary ? " project-card--primary" : ""}`;
      card.dataset.index = String(idx);
      card.dataset.position = proj.position;
      card.setAttribute("aria-label", `${proj.title} — ${proj.subtitle}`);

      const highlightsHtml = proj.highlights
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");

      const visualBgStyle = proj.imageBg ? `style="background: ${escapeAttr(proj.imageBg)};"` : "";
      const imgFitClass = proj.imageFit === "cover" ? "card-visual__img--cover" : "card-visual__img--contain";

      card.innerHTML = `
        <span class="card-reticle card-reticle--tl" aria-hidden="true"></span>
        <span class="card-reticle card-reticle--tr" aria-hidden="true"></span>

        <div class="card-top">
          <span class="card-slot">SLOT ${escapeHtml(proj.slotNumber)}</span>
          <span class="card-badge">${escapeHtml(proj.roleBadge)}</span>
        </div>

        <div class="card-visual" ${visualBgStyle}>
          <img class="${imgFitClass}" src="${escapeAttr(proj.image)}" alt="${escapeAttr(proj.imageAlt)}" loading="${proj.isPrimary ? "eager" : "lazy"}" />
          <div class="card-visual__glow" aria-hidden="true"></div>
          <span class="card-visual__selected-tag" aria-hidden="true">SELECTED</span>
        </div>

        <div class="card-body">
          <div class="card-title-group">
            <h2 class="card-title">${escapeHtml(proj.title)}</h2>
            <p class="card-subtitle">${escapeHtml(proj.subtitle)}</p>
          </div>

          <p class="card-desc">${escapeHtml(proj.description)}</p>

          <ul class="card-highlights" aria-label="Fitur utama ${escapeAttr(proj.title)}">
            ${highlightsHtml}
          </ul>

          <span class="card-cta">
            <span>${escapeHtml(proj.ctaLabel)}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </span>
        </div>
      `;

      // Hover / Focus selection
      card.addEventListener("mouseenter", () => setActiveProject(idx, true));
      card.addEventListener("focus", () => setActiveProject(idx, false));

      // Subtle 3D tilt on desktop pointer move
      card.addEventListener("mousemove", (e) => {
        if (window.innerWidth <= 860) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateY = x * 6;
        const rotateX = -y * 5;
        const lift = proj.isPrimary ? -16 : -12;
        const scale = proj.isPrimary ? 1.025 : 1.015;
        card.style.transform = `translateY(${lift}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });

      // Click -> snappy warp transition then navigate
      card.addEventListener("click", (e) => {
        // Respect modifier keys (Ctrl/Cmd/Shift click opens in new tab natively)
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        e.preventDefault();
        launchProject(proj);
      });

      rosterEl.appendChild(card);
    });

    setActiveProject(activeIndex, false);
  }

  function setActiveProject(index, withSound) {
    const prev = activeIndex;
    activeIndex = (index + projects.length) % projects.length;

    const cards = rosterEl.querySelectorAll(".project-card");
    cards.forEach((card, idx) => {
      const isActive = idx === activeIndex;
      card.classList.toggle("is-active", isActive);
      card.setAttribute("aria-current", isActive ? "true" : "false");
      if (!isActive) card.style.transform = "";
    });

    const tabs = mobileTabsEl.querySelectorAll(".mobile-tab");
    tabs.forEach((tab, idx) => {
      const isActive = idx === activeIndex;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    const active = projects[activeIndex];
    if (active) {
      hudSlotTag.textContent = `SLOT ${active.slotNumber} // ${active.roleBadge}`;
      hudActiveTitle.textContent = active.title;
      hudActiveSub.textContent = active.subtitle;
      hudLaunchBtn.href = active.url;
      hudLaunchLabel.textContent = active.ctaLabel;
    }

    if (withSound && prev !== activeIndex) {
      playTone("select");
    }
  }

  function launchProject(proj) {
    playTone("launch");
    warpTitle.textContent = proj.title;
    try {
      warpUrl.textContent = new URL(proj.url).host;
    } catch (_) {
      warpUrl.textContent = proj.url;
    }
    warpOverlay.classList.add("is-visible");
    warpOverlay.setAttribute("aria-hidden", "false");

    window.setTimeout(() => {
      window.location.href = proj.url;
    }, 320);
  }

  /* ------------------------------------------------------------------------
     HUD Launch Button & Keyboard Navigation
     ------------------------------------------------------------------------ */
  hudLaunchBtn.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const active = projects[activeIndex];
    if (active) launchProject(active);
  });

  document.addEventListener("keydown", (e) => {
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveProject(activeIndex + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveProject(activeIndex - 1, true);
    } else if (e.key === "1") {
      setActiveProject(0, true);
    } else if (e.key === "2") {
      setActiveProject(1, true);
    } else if (e.key === "3") {
      setActiveProject(2, true);
    } else if (e.key === "Enter" && document.activeElement === document.body) {
      e.preventDefault();
      const active = projects[activeIndex];
      if (active) launchProject(active);
    }
  });

  /* ------------------------------------------------------------------------
     Theme Toggle (Dark Arena <-> Finblossom Light)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isLight = theme === "light";
    themeToggle.setAttribute("aria-checked", String(isLight));
    themeLabel.textContent = isLight ? "Light" : "Dark";
    try {
      localStorage.setItem("finblossom_portal_theme", theme);
    } catch (_) {}
  }

  try {
    const savedTheme = localStorage.getItem("finblossom_portal_theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      applyTheme(savedTheme);
    }
  } catch (_) {}

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
    playTone("select");
  });

  /* ------------------------------------------------------------------------
     SFX Toggle
     ------------------------------------------------------------------------ */
  sfxToggle.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    sfxToggle.setAttribute("aria-pressed", String(sfxEnabled));
    sfxIcon.textContent = sfxEnabled ? "🔊" : "🔇";
    const textEl = sfxToggle.querySelector(".hud-btn__text");
    if (textEl) textEl.textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF";
    if (sfxEnabled) playTone("select");
  });

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  // Initialize
  renderRoster();
})();
