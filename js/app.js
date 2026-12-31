/* ==========================================================================
   L2R Lead to Results — Multi-Design Interactive Controller
   Adapts Services UX & Testimonials UX cleanly per active design theme
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.L2R_DATA;
  if (!DATA) return;

  const VALID_THEMES = DATA.themes.map((t) => t.id);
  const STORAGE_KEY = "l2r_theme";

  const state = {
    theme: document.documentElement.getAttribute("data-theme") || "sapphire",
    activeTestimonial: 0,
    activeServiceStage: 0,
    editorialShowAll: false,
    expandedServiceIds: new Set()
  };

  // DOM Elements
  const html = document.documentElement;
  const header = document.getElementById("site-header");
  const metaThemeColor = document.getElementById("meta-theme-color");
  const themeButtons = document.querySelectorAll("[data-theme-btn]");
  const servicesList = document.getElementById("services-list");
  const serviceStage = document.getElementById("service-stage");
  const serviceOverlay = document.getElementById("service-overlay");
  const overlayImg = document.getElementById("service-overlay-img");
  const overlayTitle = document.getElementById("service-overlay-title");
  const overlayHeading = document.getElementById("service-overlay-heading");
  const overlayBullets = document.getElementById("service-overlay-bullets");

  const testimonialsViewport = document.getElementById("testimonials-viewport");
  const testimonialsDots = document.getElementById("testimonials-dots");
  const clientLogosRail = document.getElementById("client-logos-rail");
  const testimonialCounter = document.getElementById("testimonial-counter");
  const btnPrev = document.getElementById("testimonial-prev");
  const btnNext = document.getElementById("testimonial-next");
  const btnEditorialAll = document.getElementById("editorial-toggle-all");

  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const contactForm = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");
  const formWaHandoff = document.getElementById("form-wa-handoff");
  const formMailHandoff = document.getElementById("form-mail-handoff");

  // Utility: safe HTML escaping
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. THEME SWITCHING (Top-left 4 circular buttons)
     ------------------------------------------------------------------------ */
  function setTheme(nextTheme, options = { animate: true, persist: true }) {
    if (!VALID_THEMES.includes(nextTheme)) nextTheme = "sapphire";

    if (options.animate) {
      document.body.classList.add("theme-switching");
      window.setTimeout(() => document.body.classList.remove("theme-switching"), 260);
    }

    state.theme = nextTheme;
    html.setAttribute("data-theme", nextTheme);

    const meta = DATA.themes.find((t) => t.id === nextTheme);
    if (meta && metaThemeColor) {
      metaThemeColor.setAttribute("content", meta.metaColor);
    }

    themeButtons.forEach((btn) => {
      const isCurrent = btn.getAttribute("data-theme-btn") === nextTheme;
      btn.setAttribute("aria-pressed", String(isCurrent));
    });

    if (options.persist) {
      try { localStorage.setItem(STORAGE_KEY, nextTheme); } catch (e) {}
    }

    closeServiceOverlay();
    renderServices();
    renderTestimonials();
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(btn.getAttribute("data-theme-btn"));
    });
  });

  /* ------------------------------------------------------------------------
     2. SERVICES (Adaptive UX per theme)
        - sapphire: 2x2 cards -> centered modal
        - editorial: inline expandable dossier
        - obsidian: tabbed split master-detail stage (desktop) / inline (mobile)
        - canvas: staggered cards -> left slide-over drawer
     ------------------------------------------------------------------------ */
  function renderServices() {
    if (!servicesList) return;

    servicesList.innerHTML = DATA.services
      .map((srv, idx) => {
        const isStageActive = state.theme === "obsidian" && idx === state.activeServiceStage;
        const isExpanded = state.expandedServiceIds.has(srv.id);
        const btnLabel =
          (state.theme === "editorial" || (state.theme === "obsidian" && window.innerWidth <= 900)) && isExpanded
            ? "חזרה לאתר"
            : "לפרטים נוספים";

        return `
          <article class="service-card ${isStageActive ? "is-stage-active" : ""} ${isExpanded ? "is-expanded" : ""}" data-service-idx="${idx}">
            <div class="service-card__media">
              <img src="${esc(srv.image)}" alt="${esc(srv.imageAlt)}" class="service-card__img" width="960" height="540" />
            </div>
            <div class="service-card__body">
              <span class="service-card__index" aria-hidden="true">${esc(srv.index)}</span>
              <h3 class="service-card__title">${esc(srv.title)}</h3>
              ${srv.subtitle ? `<p class="service-card__subtitle">${esc(srv.subtitle)}</p>` : ""}
              <div class="service-card__action">
                <button type="button" class="service-card__btn" data-service-action="${idx}" aria-expanded="${isExpanded ? "true" : "false"}">
                  <span>${btnLabel}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                </button>
              </div>
              <div class="service-card__inline-panel" aria-live="polite">
                <p class="inline-panel__heading">${esc(srv.detailHeading)}</p>
                <ul class="inline-panel__bullets">
                  ${srv.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
                </ul>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Render Obsidian split stage
    renderServiceStage();

    // Bind interactions
    servicesList.querySelectorAll("[data-service-idx]").forEach((card) => {
      const idx = Number(card.getAttribute("data-service-idx"));
      const btn = card.querySelector("[data-service-action]");

      const handleActivate = (e) => {
        if (e) e.preventDefault();
        const srv = DATA.services[idx];

        if (state.theme === "editorial") {
          toggleInlineService(srv.id);
          return;
        }

        if (state.theme === "obsidian") {
          if (window.innerWidth <= 900) {
            toggleInlineService(srv.id);
          } else {
            state.activeServiceStage = idx;
            renderServices();
          }
          return;
        }

        // Sapphire (Modal) & Canvas (Off-Canvas Left Slide-Over Drawer)
        openServiceOverlay(srv);
      };

      if (btn) btn.addEventListener("click", (e) => {
        e.stopPropagation();
        handleActivate(e);
      });

      if (state.theme === "obsidian") {
        card.addEventListener("click", handleActivate);
      }
    });
  }

  function toggleInlineService(id) {
    if (state.expandedServiceIds.has(id)) {
      state.expandedServiceIds.delete(id);
    } else {
      state.expandedServiceIds.add(id);
    }
    renderServices();
  }

  function renderServiceStage() {
    if (!serviceStage) return;
    const srv = DATA.services[state.activeServiceStage] || DATA.services[0];
    serviceStage.innerHTML = `
      <div class="service-stage__media">
        <img src="${esc(srv.image)}" alt="${esc(srv.imageAlt)}" width="960" height="540" />
      </div>
      <div class="service-stage__body">
        <h3 class="service-stage__title">${esc(srv.title)}</h3>
        ${srv.subtitle ? `<p class="service-stage__subtitle">${esc(srv.subtitle)}</p>` : ""}
        <p class="service-stage__heading">${esc(srv.detailHeading)}</p>
        <ul class="service-stage__bullets">
          ${srv.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  let lastFocusedTrigger = null;

  function openServiceOverlay(srv) {
    if (!serviceOverlay) return;
    lastFocusedTrigger = document.activeElement;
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
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll("[data-close-service]").forEach((el) => {
    el.addEventListener("click", closeServiceOverlay);
  });

  /* ------------------------------------------------------------------------
     3. TESTIMONIALS (Adaptive UX per theme — All 12 verbatim)
     ------------------------------------------------------------------------ */
  function renderTestimonials() {
    if (!testimonialsViewport) return;
    const items = DATA.testimonials;
    const total = items.length;

    if (testimonialCounter) {
      testimonialCounter.textContent = `${state.activeTestimonial + 1} / ${total}`;
    }

    if (state.theme === "editorial") {
      const visible = state.editorialShowAll ? items : items.slice(0, 4);
      testimonialsViewport.innerHTML = `
        <div class="editorial-spread">
          ${visible
            .map(
              (item) => `
            <article class="editorial-quote-card">
              <div class="editorial-quote-card__body">
                ${item.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
              <div class="editorial-quote-card__meta">
                <div class="testimonial-card__logo-wrap">
                  <img src="${esc(item.logo)}" alt="${esc(item.logoAlt)}" class="testimonial-card__logo" />
                </div>
                <div>
                  <h3 class="editorial-quote-card__title">${esc(item.title)}</h3>
                  ${item.signature ? `<p class="editorial-quote-card__sig">${esc(item.signature)}</p>` : ""}
                </div>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      `;
      if (btnEditorialAll) {
        btnEditorialAll.setAttribute("aria-expanded", String(state.editorialShowAll));
        btnEditorialAll.textContent = state.editorialShowAll
          ? "הצג פחות המלצות"
          : "הצג את כל 12 ההמלצות";
      }
      return;
    }

    if (state.theme === "canvas") {
      testimonialsViewport.innerHTML = `
        <div id="snap-deck" class="snap-deck">
          ${items
            .map(
              (item, idx) => `
            <article class="snap-card" data-snap-idx="${idx}">
              <div class="snap-card__head">
                <div class="testimonial-card__logo-wrap">
                  <img src="${esc(item.logo)}" alt="${esc(item.logoAlt)}" class="testimonial-card__logo" />
                </div>
                <h3 class="snap-card__title">${esc(item.title)}</h3>
              </div>
              <div class="snap-card__body">
                ${item.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
              ${item.signature ? `<p class="snap-card__sig">${esc(item.signature)}</p>` : ""}
            </article>
          `
            )
            .join("")}
        </div>
      `;
      renderDotsAndRail(total);
      const deck = document.getElementById("snap-deck");
      if (deck) {
        deck.addEventListener("scroll", () => {
          const card = deck.querySelector(".snap-card");
          if (!card) return;
          const step = card.offsetWidth + 20;
          const idx = Math.min(total - 1, Math.max(0, Math.round(Math.abs(deck.scrollLeft) / step)));
          if (idx !== state.activeTestimonial) {
            state.activeTestimonial = idx;
            updateActiveTestimonialIndicators();
          }
        }, { passive: true });
      }
      return;
    }

    // Default Spotlight Carousel (Sapphire & Obsidian)
    const active = items[state.activeTestimonial] || items[0];
    testimonialsViewport.innerHTML = `
      <article class="testimonial-spotlight" aria-live="polite">
        <div class="testimonial-card__head">
          <div class="testimonial-card__logo-wrap">
            <img src="${esc(active.logo)}" alt="${esc(active.logoAlt)}" class="testimonial-card__logo" />
          </div>
          <h3 class="testimonial-card__title">${esc(active.title)}</h3>
        </div>
        <div class="testimonial-card__quote">
          ${active.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>
        ${active.signature ? `<p class="testimonial-card__sig">${esc(active.signature)}</p>` : ""}
      </article>
    `;

    renderDotsAndRail(total);
  }

  function renderDotsAndRail(total) {
    if (testimonialsDots) {
      testimonialsDots.innerHTML = DATA.testimonials
        .map(
          (item, idx) => `
          <button type="button" class="t-dot ${idx === state.activeTestimonial ? "is-active" : ""}"
            role="tab" aria-selected="${idx === state.activeTestimonial}"
            aria-label="${esc(item.title)}" data-t-goto="${idx}"></button>
        `
        )
        .join("");

      testimonialsDots.querySelectorAll("[data-t-goto]").forEach((btn) => {
        btn.addEventListener("click", () => goToTestimonial(Number(btn.getAttribute("data-t-goto"))));
      });
    }

    if (clientLogosRail) {
      clientLogosRail.innerHTML = DATA.testimonials
        .map(
          (item, idx) => `
          <button type="button" class="client-logo-btn ${idx === state.activeTestimonial ? "is-active" : ""}"
            aria-label="${esc(item.title)}" title="${esc(item.title)}" data-logo-goto="${idx}">
            <img src="${esc(item.logo)}" alt="${esc(item.logoAlt)}" />
          </button>
        `
        )
        .join("");

      clientLogosRail.querySelectorAll("[data-logo-goto]").forEach((btn) => {
        btn.addEventListener("click", () => goToTestimonial(Number(btn.getAttribute("data-logo-goto"))));
      });
    }
  }

  function updateActiveTestimonialIndicators() {
    if (testimonialCounter) {
      testimonialCounter.textContent = `${state.activeTestimonial + 1} / ${DATA.testimonials.length}`;
    }
    if (testimonialsDots) {
      testimonialsDots.querySelectorAll(".t-dot").forEach((dot, idx) => {
        const isCurrent = idx === state.activeTestimonial;
        dot.classList.toggle("is-active", isCurrent);
        dot.setAttribute("aria-selected", String(isCurrent));
      });
    }
    if (clientLogosRail) {
      clientLogosRail.querySelectorAll(".client-logo-btn").forEach((b, idx) => {
        b.classList.toggle("is-active", idx === state.activeTestimonial);
      });
    }
  }

  function goToTestimonial(idx) {
    const total = DATA.testimonials.length;
    state.activeTestimonial = ((idx % total) + total) % total;

    if (state.theme === "canvas") {
      const deck = document.getElementById("snap-deck");
      const target = deck ? deck.querySelector(`[data-snap-idx="${state.activeTestimonial}"]`) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      }
      updateActiveTestimonialIndicators();
      return;
    }

    renderTestimonials();
  }

  if (btnPrev) btnPrev.addEventListener("click", () => goToTestimonial(state.activeTestimonial - 1));
  if (btnNext) btnNext.addEventListener("click", () => goToTestimonial(state.activeTestimonial + 1));

  if (btnEditorialAll) {
    btnEditorialAll.addEventListener("click", () => {
      state.editorialShowAll = !state.editorialShowAll;
      renderTestimonials();
    });
  }

  /* ------------------------------------------------------------------------
     4. MOBILE DRAWER & KEYBOARD HANDLING
     ------------------------------------------------------------------------ */
  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }

  if (mobileToggle) mobileToggle.addEventListener("click", openDrawer);
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeServiceOverlay();
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     5. SCROLL HEADER, SCROLL-SPY & REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
  }, { passive: true });

  const trackedSections = ["hero", "about", "services", "testimonials", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    document.body.classList.add("js-ready");

    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    // Safety fallback so nothing remains hidden
    window.setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }, 1200);

    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          document.querySelectorAll("[data-nav-target]").forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-nav-target") === id);
          });
          document.querySelectorAll("[data-rail-target]").forEach((item) => {
            item.classList.toggle("is-active", item.getAttribute("data-rail-target") === id);
          });
        });
      },
      { threshold: 0.35 }
    );
    trackedSections.forEach((sec) => spyObs.observe(sec));
  }

  /* ------------------------------------------------------------------------
     6. CONTACT FORM VALIDATION & STATIC HANDOFF (WhatsApp + Email)
     ------------------------------------------------------------------------ */
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("field-name").value.trim();
      const field = document.getElementById("field-field").value.trim();
      const phone = document.getElementById("field-phone").value.trim();
      const email = document.getElementById("field-email").value.trim();

      const errName = document.getElementById("err-name");
      const errField = document.getElementById("err-field");
      const errPhone = document.getElementById("err-phone");
      const errEmail = document.getElementById("err-email");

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
      if (formWaHandoff) {
        formWaHandoff.href = `https://wa.me/972587811018?text=${msg}`;
      }
      if (formMailHandoff) {
        formMailHandoff.href = `mailto:lotem.to.r@gmail.com?subject=${encodeURIComponent("פנייה לשיחת ייעוץ ללא עלות - " + name)}&body=${msg}`;
      }

      if (formSuccess) {
        formSuccess.hidden = false;
        formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     INITIALIZE
     ------------------------------------------------------------------------ */
  setTheme(state.theme, { animate: false, persist: false });
})();
