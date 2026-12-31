/* ==========================================================================
   L2R Lead to Results — Multi-Layout Switcher & Interactive Controller
   Dynamically swaps entire DOM layouts while keeping scroll anchor intact
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.L2R_DATA;
  const LAYOUTS = window.L2R_LAYOUTS;
  if (!DATA || !LAYOUTS) return;

  const VALID_THEMES = DATA.themes.map((t) => t.id);
  const STORAGE_KEY = "l2r_theme";
  const SECTION_IDS = ["hero", "why", "plan", "about", "audience", "services", "benefits", "testimonials", "contact"];

  const state = {
    theme: document.documentElement.getAttribute("data-theme") || "sapphire",
    activeTestimonial: 0,
    activeObsidianTab: 0,
    editorialShowAll: false,
    expandedEditorialIds: new Set(["strategy"]) // Open first dossier cleanly or empty? Keep collapsed initially for clean scan!
  };
  state.expandedEditorialIds.clear();

  const html = document.documentElement;
  const appRoot = document.getElementById("app-root");
  const metaThemeColor = document.getElementById("meta-theme-color");
  const themeButtons = document.querySelectorAll("[data-theme-btn]");
  const navOverlay = document.getElementById("nav-overlay");
  const serviceOverlay = document.getElementById("service-overlay");
  const overlayImg = document.getElementById("service-overlay-img");
  const overlayTitle = document.getElementById("service-overlay-title");
  const overlayHeading = document.getElementById("service-overlay-heading");
  const overlayBullets = document.getElementById("service-overlay-bullets");

  let activeObservers = [];
  let lastTrigger = null;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function detectCurrentSection() {
    if (window.scrollY < 160) return "hero";
    let bestId = "hero";
    let bestDist = Infinity;
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const dist = Math.abs(el.getBoundingClientRect().top);
      if (dist < bestDist) {
        bestDist = dist;
        bestId = id;
      }
    });
    return bestId;
  }

  function cleanupObservers() {
    activeObservers.forEach((obs) => obs.disconnect());
    activeObservers = [];
  }

  /* ------------------------------------------------------------------------
     RENDER & SWITCH ENTIRE LAYOUT
     ------------------------------------------------------------------------ */
  function setTheme(nextTheme, options = { animate: true, persist: true, keepScroll: true }) {
    if (!VALID_THEMES.includes(nextTheme)) nextTheme = "sapphire";

    const anchorId = options.keepScroll ? detectCurrentSection() : "hero";

    if (options.animate) {
      document.body.classList.add("theme-switching");
    }

    closeNavOverlay();
    closeServiceOverlay();
    cleanupObservers();

    state.theme = nextTheme;
    html.setAttribute("data-theme", nextTheme);

    const meta = DATA.themes.find((t) => t.id === nextTheme);
    if (meta && metaThemeColor) metaThemeColor.setAttribute("content", meta.metaColor);

    themeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-theme-btn") === nextTheme));
    });

    if (options.persist) {
      try { localStorage.setItem(STORAGE_KEY, nextTheme); } catch (e) {}
    }

    // Inject the completely different DOM architecture for this layout
    appRoot.innerHTML = LAYOUTS[nextTheme](DATA);

    // Bind dynamic features for this newly mounted layout
    bindNavTriggers();
    bindServices();
    bindTestimonials();
    bindContactForm();
    bindScrollSpy();

    // Restore scroll cleanly to matching section (top if hero)
    if (anchorId === "hero") {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      const target = document.getElementById(anchorId);
      if (target) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
      }
    }

    if (options.animate) {
      window.setTimeout(() => document.body.classList.remove("theme-switching"), 180);
    }
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setTheme(btn.getAttribute("data-theme-btn")));
  });

  /* ------------------------------------------------------------------------
     NAVIGATION OVERLAY (Mobile Drawer / Full-Screen Canvas Emerald Menu)
     ------------------------------------------------------------------------ */
  function openNavOverlay() {
    if (!navOverlay) return;
    navOverlay.classList.add("is-open");
    navOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeNavOverlay() {
    if (!navOverlay || !navOverlay.classList.contains("is-open")) return;
    navOverlay.classList.remove("is-open");
    navOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function bindNavTriggers() {
    appRoot.querySelectorAll("[data-open-nav]").forEach((btn) => {
      btn.addEventListener("click", openNavOverlay);
    });
  }

  document.querySelectorAll("[data-close-nav]").forEach((el) => {
    el.addEventListener("click", closeNavOverlay);
  });

  /* ------------------------------------------------------------------------
     SERVICES (Each layout uses a DIFFERENT interaction paradigm!)
     ------------------------------------------------------------------------ */
  function bindServices() {
    // Sapphire (Modal) & Canvas (Left Slide-Over Drawer)
    appRoot.querySelectorAll("[data-open-service]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const srv = DATA.servicesSection.items[Number(btn.getAttribute("data-open-service"))];
        if (srv) openServiceOverlay(srv, btn);
      });
    });

    // Editorial (Inline Accordion Dossier Rows)
    if (state.theme === "editorial") {
      renderEditorialServices();
    }

    // Obsidian (Top 4-Tab Horizontal Selector Bar + Full-Width Live Showcase)
    if (state.theme === "obsidian") {
      renderObsidianServices();
    }
  }

  function renderEditorialServices() {
    const host = appRoot.querySelector("[data-ed-services]");
    if (!host) return;
    host.innerHTML = DATA.servicesSection.items
      .map((s) => {
        const open = state.expandedEditorialIds.has(s.id);
        return `
          <article class="ed-dossier ${open ? "is-open" : ""}">
            <div class="ed-dossier__row">
              <div class="ed-dossier__thumb"><img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" /></div>
              <div class="ed-dossier__info">
                <span class="ed-dossier__num">${esc(s.index)}</span>
                <h3>${esc(s.title)}</h3>
                ${s.subtitle ? `<p class="ed-dossier__sub">${esc(s.subtitle)}</p>` : ""}
                <button type="button" class="ed-dossier__btn" data-ed-toggle="${esc(s.id)}" aria-expanded="${open}">
                  <span>${open ? esc(DATA.servicesSection.closeBtn) : esc(DATA.servicesSection.moreBtn)}</span>
                  <span class="ed-dossier__plus" aria-hidden="true">${open ? "−" : "+"}</span>
                </button>
              </div>
            </div>
            ${open ? `
              <div class="ed-dossier__body" aria-live="polite">
                <p class="ed-dossier__heading">${esc(s.detailHeading)}</p>
                <ul>${s.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
              </div>
            ` : ""}
          </article>
        `;
      })
      .join("");

    host.querySelectorAll("[data-ed-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-ed-toggle");
        if (state.expandedEditorialIds.has(id)) state.expandedEditorialIds.delete(id);
        else state.expandedEditorialIds.add(id);
        renderEditorialServices();
      });
    });
  }

  function renderObsidianServices() {
    const tabsHost = appRoot.querySelector("[data-ob-tabs]");
    const stageHost = appRoot.querySelector("[data-ob-stage]");
    if (!tabsHost || !stageHost) return;

    const items = DATA.servicesSection.items;
    tabsHost.innerHTML = items
      .map((s, idx) => `
        <button type="button" role="tab" aria-selected="${idx === state.activeObsidianTab}"
          class="ob-tab ${idx === state.activeObsidianTab ? "is-active" : ""}" data-ob-tab="${idx}">
          <span class="ob-tab__num">${esc(s.index)}</span>
          <span class="ob-tab__title">${esc(s.title)}</span>
        </button>
      `)
      .join("");

    const active = items[state.activeObsidianTab] || items[0];
    stageHost.innerHTML = `
      <div class="ob-stage__media"><img src="${esc(active.image)}" alt="${esc(active.imageAlt)}" /></div>
      <div class="ob-stage__body">
        <span class="ob-stage__num">${esc(active.index)}</span>
        <h3>${esc(active.title)}</h3>
        ${active.subtitle ? `<p class="ob-stage__sub">${esc(active.subtitle)}</p>` : ""}
        <p class="ob-stage__heading">${esc(active.detailHeading)}</p>
        <ul>${active.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        <a href="#contact" class="btn btn--primary ob-stage__cta"><span>${esc(DATA.hero.cta)}</span></a>
      </div>
    `;

    tabsHost.querySelectorAll("[data-ob-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeObsidianTab = Number(btn.getAttribute("data-ob-tab"));
        renderObsidianServices();
      });
    });
  }

  function openServiceOverlay(srv, trigger) {
    if (!serviceOverlay) return;
    lastTrigger = trigger || document.activeElement;
    overlayImg.src = srv.image;
    overlayImg.alt = srv.imageAlt;
    overlayTitle.textContent = srv.title;
    overlayHeading.textContent = srv.detailHeading;
    overlayBullets.innerHTML = srv.bullets.map((b) => `<li>${esc(b)}</li>`).join("");
    serviceOverlay.classList.add("is-open");
    serviceOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeServiceOverlay() {
    if (!serviceOverlay || !serviceOverlay.classList.contains("is-open")) return;
    serviceOverlay.classList.remove("is-open");
    serviceOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  document.querySelectorAll("[data-close-service]").forEach((el) => {
    el.addEventListener("click", closeServiceOverlay);
  });

  /* ------------------------------------------------------------------------
     TESTIMONIALS (Each layout uses a DIFFERENT UI pattern — All 12 verbatim)
     ------------------------------------------------------------------------ */
  function bindTestimonials() {
    const prev = appRoot.querySelector("[data-t-prev]");
    const next = appRoot.querySelector("[data-t-next]");
    const toggleAll = appRoot.querySelector("[data-ed-toggle-all]");

    if (prev) prev.addEventListener("click", () => goToTestimonial(state.activeTestimonial - 1));
    if (next) next.addEventListener("click", () => goToTestimonial(state.activeTestimonial + 1));
    if (toggleAll) {
      toggleAll.addEventListener("click", () => {
        state.editorialShowAll = !state.editorialShowAll;
        renderTestimonials();
      });
    }

    renderTestimonials();
  }

  function renderTestimonials() {
    const viewport = appRoot.querySelector("[data-t-viewport]");
    if (!viewport) return;

    const items = DATA.testimonialsSection.items;
    const total = items.length;
    const counter = appRoot.querySelector("[data-t-counter]");
    if (counter) counter.textContent = `${state.activeTestimonial + 1} / ${total}`;

    // EDITORIAL: 2-Column Magazine Spread
    if (state.theme === "editorial") {
      const visible = state.editorialShowAll ? items : items.slice(0, 4);
      viewport.innerHTML = `
        <div class="ed-spread">
          ${visible.map((item) => `
            <article class="ed-quote-card">
              <div class="ed-quote-card__body">
                ${item.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
              <div class="ed-quote-card__meta">
                <div class="t-logo-circle"><img src="${esc(item.logo)}" alt="${esc(item.logoAlt)}" /></div>
                <div>
                  <h3>${esc(item.title)}</h3>
                  ${item.signature ? `<p>${esc(item.signature)}</p>` : ""}
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      `;
      const toggleAll = appRoot.querySelector("[data-ed-toggle-all]");
      if (toggleAll) {
        toggleAll.setAttribute("aria-expanded", String(state.editorialShowAll));
        toggleAll.textContent = state.editorialShowAll ? "הצג פחות המלצות" : "הצג את כל 12 ההמלצות";
      }
      return;
    }

    // OBSIDIAN: Master-Detail Split Client Directory (list RIGHT, full quote LEFT)
    if (state.theme === "obsidian") {
      const active = items[state.activeTestimonial] || items[0];
      viewport.innerHTML = `
        <div class="ob-dir-list" role="tablist" aria-label="רשימת ממליצים">
          ${items.map((item, idx) => `
            <button type="button" role="tab" aria-selected="${idx === state.activeTestimonial}"
              class="ob-dir-item ${idx === state.activeTestimonial ? "is-active" : ""}" data-t-goto="${idx}">
              <span class="ob-dir-logo"><img src="${esc(item.logo)}" alt="${esc(item.logoAlt)}" /></span>
              <span class="ob-dir-title">${esc(item.title)}</span>
            </button>
          `).join("")}
        </div>
        <article class="ob-quote-stage" aria-live="polite">
          <div class="ob-quote-stage__head">
            <div class="t-logo-circle"><img src="${esc(active.logo)}" alt="${esc(active.logoAlt)}" /></div>
            <h3>${esc(active.title)}</h3>
          </div>
          <div class="ob-quote-stage__body">
            ${active.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>
          ${active.signature ? `<p class="ob-quote-stage__sig">${esc(active.signature)}</p>` : ""}
        </article>
      `;
      viewport.querySelectorAll("[data-t-goto]").forEach((btn) => {
        btn.addEventListener("click", () => goToTestimonial(Number(btn.getAttribute("data-t-goto"))));
      });
      return;
    }

    // CANVAS: Horizontal Multi-Card Snap-Scroll Deck
    if (state.theme === "canvas") {
      viewport.innerHTML = `
        <div id="snap-deck" class="cv-deck">
          ${items.map((item, idx) => `
            <article class="cv-deck-card" data-snap-idx="${idx}">
              <div class="cv-deck-card__head">
                <div class="t-logo-circle"><img src="${esc(item.logo)}" alt="${esc(item.logoAlt)}" /></div>
                <h3>${esc(item.title)}</h3>
              </div>
              <div class="cv-deck-card__body">
                ${item.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
              ${item.signature ? `<p class="cv-deck-card__sig">${esc(item.signature)}</p>` : ""}
            </article>
          `).join("")}
        </div>
      `;
      renderDotsAndRail(total);
      const deck = document.getElementById("snap-deck");
      if (deck) {
        deck.addEventListener("scroll", () => {
          const card = deck.querySelector(".cv-deck-card");
          if (!card) return;
          const idx = Math.min(total - 1, Math.max(0, Math.round(Math.abs(deck.scrollLeft) / (card.offsetWidth + 20))));
          if (idx !== state.activeTestimonial) {
            state.activeTestimonial = idx;
            updateTestimonialIndicators();
          }
        }, { passive: true });
      }
      return;
    }

    // SAPPHIRE: Spotlight Carousel + 12-Client Logo Grid
    const active = items[state.activeTestimonial] || items[0];
    viewport.innerHTML = `
      <article class="sp-spotlight" aria-live="polite">
        <div class="sp-spotlight__head">
          <div class="t-logo-circle"><img src="${esc(active.logo)}" alt="${esc(active.logoAlt)}" /></div>
          <h3>${esc(active.title)}</h3>
        </div>
        <div class="sp-spotlight__body">
          ${active.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>
        ${active.signature ? `<p class="sp-spotlight__sig">${esc(active.signature)}</p>` : ""}
      </article>
    `;
    renderDotsAndRail(total);
  }

  function renderDotsAndRail(total) {
    const dots = appRoot.querySelector("[data-t-dots]");
    const rail = appRoot.querySelector("[data-t-logos]");
    if (dots) {
      dots.innerHTML = DATA.testimonialsSection.items
        .map((item, idx) => `
          <button type="button" class="t-dot ${idx === state.activeTestimonial ? "is-active" : ""}"
            role="tab" aria-selected="${idx === state.activeTestimonial}" aria-label="${esc(item.title)}" data-t-goto="${idx}"></button>
        `)
        .join("");
      dots.querySelectorAll("[data-t-goto]").forEach((btn) => {
        btn.addEventListener("click", () => goToTestimonial(Number(btn.getAttribute("data-t-goto"))));
      });
    }
    if (rail) {
      rail.innerHTML = DATA.testimonialsSection.items
        .map((item, idx) => `
          <button type="button" class="client-logo-btn ${idx === state.activeTestimonial ? "is-active" : ""}"
            aria-label="${esc(item.title)}" title="${esc(item.title)}" data-t-goto="${idx}">
            <img src="${esc(item.logo)}" alt="${esc(item.logoAlt)}" />
          </button>
        `)
        .join("");
      rail.querySelectorAll("[data-t-goto]").forEach((btn) => {
        btn.addEventListener("click", () => goToTestimonial(Number(btn.getAttribute("data-t-goto"))));
      });
    }
  }

  function updateTestimonialIndicators() {
    const counter = appRoot.querySelector("[data-t-counter]");
    if (counter) counter.textContent = `${state.activeTestimonial + 1} / ${DATA.testimonialsSection.items.length}`;
    appRoot.querySelectorAll(".t-dot").forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === state.activeTestimonial);
      dot.setAttribute("aria-selected", String(idx === state.activeTestimonial));
    });
    appRoot.querySelectorAll(".client-logo-btn").forEach((b, idx) => {
      b.classList.toggle("is-active", idx === state.activeTestimonial);
    });
  }

  function goToTestimonial(idx) {
    const total = DATA.testimonialsSection.items.length;
    state.activeTestimonial = ((idx % total) + total) % total;

    if (state.theme === "canvas") {
      const deck = document.getElementById("snap-deck");
      const target = deck ? deck.querySelector(`[data-snap-idx="${state.activeTestimonial}"]`) : null;
      if (target) target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      updateTestimonialIndicators();
      return;
    }

    renderTestimonials();
  }

  /* ------------------------------------------------------------------------
     CONTACT FORM VALIDATION & WHATSAPP/EMAIL HANDOFF
     ------------------------------------------------------------------------ */
  function bindContactForm() {
    const form = appRoot.querySelector("#contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#field-name").value.trim();
      const field = form.querySelector("#field-field").value.trim();
      const phone = form.querySelector("#field-phone").value.trim();
      const email = form.querySelector("#field-email").value.trim();

      const errName = form.querySelector("#err-name");
      const errField = form.querySelector("#err-field");
      const errPhone = form.querySelector("#err-phone");
      const errEmail = form.querySelector("#err-email");

      errName.textContent = "";
      errField.textContent = "";
      errPhone.textContent = "";
      errEmail.textContent = "";

      let valid = true;
      if (!name) { errName.textContent = "נא למלא שם מלא"; valid = false; }
      if (!field) { errField.textContent = "נא למלא תחום עיסוק"; valid = false; }
      if (!phone || phone.replace(/\D/g, "").length < 7) { errPhone.textContent = "נא למלא מספר טלפון תקין"; valid = false; }
      if (!email || !/^.+@.+\.[a-zA-Z]{2,63}$/.test(email)) { errEmail.textContent = "נא למלא כתובת אימייל תקינה"; valid = false; }

      if (!valid) return;

      const msg = `היי לוטם, אשמח לשיחת ייעוץ ללא עלות.%0Aשם מלא: ${encodeURIComponent(name)}%0Aתחום עיסוק: ${encodeURIComponent(field)}%0Aטלפון: ${encodeURIComponent(phone)}%0Aאימייל: ${encodeURIComponent(email)}`;
      const wa = form.querySelector("#form-wa-handoff");
      const mail = form.querySelector("#form-mail-handoff");
      const success = form.querySelector("#form-success");

      if (wa) wa.href = `${DATA.contact.whatsappHref}?text=${msg}`;
      if (mail) mail.href = `${DATA.contact.emailHref}?subject=${encodeURIComponent("פנייה לשיחת ייעוץ ללא עלות - " + name)}&body=${msg}`;
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     SCROLL-SPY FOR TOP NAV / SIDEBAR / BOTTOM DOCK / CANVAS RAIL
     ------------------------------------------------------------------------ */
  function bindScrollSpy() {
    if (!("IntersectionObserver" in window)) return;
    const tracked = ["hero", "about", "services", "testimonials", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          appRoot.querySelectorAll("[data-nav-target]").forEach((el) => {
            el.classList.toggle("is-active", el.getAttribute("data-nav-target") === id);
          });
          appRoot.querySelectorAll("[data-rail-target]").forEach((el) => {
            el.classList.toggle("is-active", el.getAttribute("data-rail-target") === id);
          });
        });
      },
      { threshold: 0.28 }
    );
    tracked.forEach((el) => obs.observe(el));
    activeObservers.push(obs);
  }

  /* ------------------------------------------------------------------------
     GLOBAL ESCAPE KEY
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeServiceOverlay();
      closeNavOverlay();
    }
  });

  // Boot initial layout
  setTheme(state.theme, { animate: false, persist: false, keepScroll: false });
})();
