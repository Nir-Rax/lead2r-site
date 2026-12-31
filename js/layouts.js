/* ==========================================================================
   L2R Lead to Results — 4 Distinct Architectural Layout Renderers
   Each function outputs a genuinely DIFFERENT DOM structure, navigation
   paradigm, hero geometry, section layout, and footer composition.
   All text comes verbatim from window.L2R_DATA.
   ========================================================================== */

(function () {
  "use strict";

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const ICONS = {
    arrowLeft: `<svg class="btn__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>`,
    check: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>`,
    star: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L14.9 9.1L22 12L14.9 14.9L12 22L9.1 14.9L2 12L9.1 9.1L12 2Z" /></svg>`,
    prev: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6" /></svg>`,
    next: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>`,
    phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>`,
    mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></svg>`,
    whatsapp: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>`,
    instagram: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>`,
    linkedin: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>`,
    plan: [
      `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /><path d="M11 8v6M8 11h6" /></svg>`,
      `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8" /><path d="M17 7h4v4" /></svg>`,
      `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></svg>`,
      `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>`
    ]
  };

  function socialBarHTML(d) {
    return `
      <div class="social-bar" aria-label="סרגל קישורים לרשתות חברתיות">
        <a href="${esc(d.contact.whatsappHref)}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="WhatsApp" title="WhatsApp">${ICONS.whatsapp}</a>
        <a href="${esc(d.contact.phoneHref)}" class="social-btn" aria-label="Phone" title="טלפון">${ICONS.phone}</a>
        <a href="${esc(d.contact.emailHref)}" class="social-btn" aria-label="Email" title="מייל">${ICONS.mail}</a>
        <a href="#contact-form" class="social-btn" aria-label="Instagram" title="Instagram">${ICONS.instagram}</a>
        <a href="#contact-form" class="social-btn" aria-label="LinkedIn" title="LinkedIn">${ICONS.linkedin}</a>
      </div>
    `;
  }

  function contactFormHTML(d, twoCol) {
    const f = d.contact.fields;
    return `
      <form id="contact-form" class="contact-form" novalidate>
        <div class="${twoCol ? "form-row" : "form-stack"}">
          <div class="form-field">
            <label for="field-name" class="form-label">${esc(f.name)} <span aria-hidden="true">*</span></label>
            <input type="text" id="field-name" name="fullName" class="form-input" required autocomplete="name" />
            <span class="form-error" id="err-name" role="alert"></span>
          </div>
          <div class="form-field">
            <label for="field-field" class="form-label">${esc(f.field)} <span aria-hidden="true">*</span></label>
            <input type="text" id="field-field" name="businessField" class="form-input" required />
            <span class="form-error" id="err-field" role="alert"></span>
          </div>
        </div>
        <div class="${twoCol ? "form-row" : "form-stack"}">
          <div class="form-field">
            <label for="field-phone" class="form-label">${esc(f.phone)} <span aria-hidden="true">*</span></label>
            <input type="tel" id="field-phone" name="phone" class="form-input" dir="ltr" required autocomplete="tel" />
            <span class="form-error" id="err-phone" role="alert"></span>
          </div>
          <div class="form-field">
            <label for="field-email" class="form-label">${esc(f.email)} <span aria-hidden="true">*</span></label>
            <input type="email" id="field-email" name="email" class="form-input" dir="ltr" required autocomplete="email" />
            <span class="form-error" id="err-email" role="alert"></span>
          </div>
        </div>
        <div class="form-submit-wrap">
          <button type="submit" class="btn btn--primary form-submit-btn">${esc(d.contact.submitBtn)}</button>
        </div>
        <div id="form-success" class="form-success" role="status" aria-live="polite" hidden>
          <p class="form-success__message">${esc(d.contact.successMessage)}</p>
          <div class="form-success__actions">
            <a id="form-wa-handoff" href="${esc(d.contact.whatsappHref)}" target="_blank" rel="noopener noreferrer" class="btn btn--handoff">שליחה מהירה בוואטסאפ</a>
            <a id="form-mail-handoff" href="${esc(d.contact.emailHref)}" class="btn btn--handoff-outline">שליחה במייל</a>
          </div>
        </div>
      </form>
    `;
  }

  function contactInfoHTML(d, includeLogo) {
    return `
      ${includeLogo ? `<div class="footer-logo-wrap"><span class="logo-plate logo-plate--footer"><img src="${esc(d.hero.logo)}" alt="${esc(d.hero.logoAlt)}" class="footer-logo" /></span></div>` : ""}
      <h3 class="footer-info__heading">${esc(d.contact.infoTitle)}</h3>
      <ul class="footer-contact-list">
        <li>
          <a href="${esc(d.contact.phoneHref)}" class="footer-contact-link">
            <span class="footer-contact-icon">${ICONS.phone}</span>
            <span>${esc(d.contact.phoneLabel)}<bdi dir="ltr">${esc(d.contact.phoneDisplay)}</bdi></span>
          </a>
        </li>
        <li>
          <a href="${esc(d.contact.emailHref)}" class="footer-contact-link">
            <span class="footer-contact-icon">${ICONS.mail}</span>
            <span>${esc(d.contact.emailLabel)}<bdi dir="ltr">${esc(d.contact.emailDisplay)}</bdi></span>
          </a>
        </li>
      </ul>
      ${socialBarHTML(d)}
    `;
  }

  /* ========================================================================
     LAYOUT 1: SAPPHIRE — Classic Executive Top-Nav Landing
     Top sticky bar | 60/40 arched hero | 2x2 cards -> modal | Spotlight + logo grid
     ======================================================================== */
  function buildSapphire(d) {
    return `
      <header id="site-header" class="sp-header">
        <div class="sp-header__inner">
          <a href="#hero" class="sp-brand" aria-label="${esc(d.hero.logoAlt)}">
            <img src="${esc(d.hero.logo)}" alt="${esc(d.hero.logoAlt)}" class="sp-brand__logo" />
          </a>
          <nav class="sp-nav" aria-label="אתר">
            ${d.nav.map((n) => `<a href="#${n.id}" class="sp-nav__link" data-nav-target="${n.id}">${esc(n.label)}</a>`).join("")}
          </nav>
          <div class="sp-header__actions">
            <a href="#contact" class="sp-header__cta">${esc(d.hero.cta)}</a>
            <button type="button" class="nav-trigger" data-open-nav aria-label="פתיחת תפריט ניווט">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="hero" class="sp-hero">
          <div class="container sp-hero__grid">
            <div class="sp-hero__content">
              <img src="${esc(d.hero.logo)}" alt="${esc(d.hero.logoAlt)}" class="sp-hero__logo" />
              <h1 class="sp-hero__title">${esc(d.hero.title)}</h1>
              <p class="sp-hero__subtitle">${esc(d.hero.subtitle)}</p>
              <a href="#contact" class="btn btn--primary sp-hero__cta"><span>${esc(d.hero.cta)}</span>${ICONS.arrowLeft}</a>
            </div>
            <div class="sp-hero__media">
              <div class="sp-hero__arch">
                <img src="${esc(d.hero.portrait)}" alt="${esc(d.hero.portraitAlt)}" />
              </div>
            </div>
          </div>
        </section>

        <section id="why" class="section sp-why">
          <div class="container">
            <h2 class="section__title sp-why__title">${esc(d.why.title)}</h2>
            <ul class="sp-questions">
              ${d.why.questions.map((q) => `
                <li class="sp-q-card">
                  <span class="sp-q-icon" aria-hidden="true">?</span>
                  <span>${q}</span>
                </li>
              `).join("")}
            </ul>
            <div class="sp-narrative">
              <h2 class="sp-narrative__sub">${esc(d.why.subhead)}</h2>
              ${d.why.paragraphs.map((p, i) => `<p class="${i === 0 ? "sp-narrative__lead" : ""}">${esc(p)}</p>`).join("")}
              <h2 class="sp-takeaway">${esc(d.why.takeaway)}</h2>
            </div>
          </div>
        </section>

        <section id="plan" class="sp-plan">
          <div class="sp-plan__bg" aria-hidden="true"></div>
          <div class="container sp-plan__inner">
            <h2 class="section__title sp-plan__title">${esc(d.plan.title)}</h2>
            <ol class="sp-plan__grid">
              ${d.plan.items.map((item, i) => `
                <li class="sp-plan-card">
                  <div class="sp-plan-card__head">
                    <span class="sp-plan-card__num">0${i + 1}</span>
                    <span class="sp-plan-card__icon">${ICONS.plan[i]}</span>
                  </div>
                  <h3>${esc(item)}</h3>
                </li>
              `).join("")}
            </ol>
          </div>
          <div class="sp-outcomes">
            <div class="container">
              <h2 class="sp-outcomes__title">${esc(d.plan.outcomesTitle)}</h2>
              <ul class="sp-outcomes__grid">
                ${d.plan.outcomes.map((o) => `
                  <li class="sp-outcome-item">
                    <span class="sp-outcome-check">${ICONS.check}</span>
                    <h3>${o}</h3>
                  </li>
                `).join("")}
              </ul>
            </div>
          </div>
        </section>

        <section id="about" class="section sp-about">
          <div class="container">
            <div class="sp-about__grid">
              <div class="sp-about__copy">
                <h2 class="section__title sp-about__title">${esc(d.about.title)}</h2>
                <p class="sp-about__intro"><strong>${esc(d.about.introLead)}</strong><br />${esc(d.about.introSub)}</p>
                ${d.about.paragraphsBeforeQuote.map((p) => `<p>${esc(p)}</p>`).join("")}
                <blockquote class="sp-quote">${esc(d.about.quote)}</blockquote>
                ${d.about.paragraphsAfterQuote.map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
              <figure class="sp-about__figure">
                <img src="${esc(d.about.photo)}" alt="${esc(d.about.photoAlt)}" />
              </figure>
            </div>
            <a href="#contact" class="sp-about__banner"><span>${esc(d.about.cta)}</span>${ICONS.arrowLeft}</a>
          </div>
        </section>

        <section id="audience" class="section sp-audience">
          <div class="container">
            <h2 class="section__title sp-audience__title">${esc(d.audience.title)}</h2>
            <ul class="sp-audience__grid">
              ${d.audience.items.map((item) => `
                <li class="sp-audience-card">
                  <span class="sp-audience-card__icon">${ICONS.star}</span>
                  <span>${esc(item)}</span>
                </li>
              `).join("")}
            </ul>
          </div>
        </section>

        <section id="services" class="section sp-services">
          <div class="container">
            <h2 class="section__title sp-services__title">${esc(d.servicesSection.title)}</h2>
            <div class="sp-services__grid">
              ${d.servicesSection.items.map((s, idx) => `
                <article class="sp-service-card">
                  <div class="sp-service-card__media">
                    <img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" />
                  </div>
                  <div class="sp-service-card__body">
                    <span class="sp-service-card__num">${esc(s.index)}</span>
                    <h3>${esc(s.title)}</h3>
                    ${s.subtitle ? `<p class="sp-service-card__sub">${esc(s.subtitle)}</p>` : ""}
                    <button type="button" class="sp-service-card__btn" data-open-service="${idx}">
                      <span>${esc(d.servicesSection.moreBtn)}</span>${ICONS.arrowLeft}
                    </button>
                  </div>
                </article>
              `).join("")}
            </div>
          </div>
        </section>

        <section id="benefits" class="section sp-benefits">
          <div class="sp-benefits__bg" aria-hidden="true"></div>
          <div class="container sp-benefits__inner">
            <h2 class="section__title sp-benefits__title">${esc(d.benefits.title)}</h2>
            <ul class="sp-benefits__grid">
              ${d.benefits.items.map((b, i) => `
                <li class="sp-benefit-card">
                  <span class="sp-benefit-card__num">0${i + 1}</span>
                  <h3>${esc(b)}</h3>
                </li>
              `).join("")}
            </ul>
            <div class="sp-benefits__cta">
              <h2>${esc(d.benefits.ctaHeadline)}</h2>
              <p>${esc(d.benefits.ctaSubline)}</p>
              <a href="#contact" class="btn sp-benefits__btn"><span>${esc(d.benefits.ctaBtn)}</span>${ICONS.arrowLeft}</a>
            </div>
          </div>
        </section>

        <section id="testimonials" class="section sp-testimonials">
          <div class="container">
            <div class="sp-test-head">
              <h2 class="section__title">${esc(d.testimonialsSection.title)}</h2>
              <div class="sp-test-controls">
                <button type="button" class="circle-nav-btn" data-t-prev aria-label="${esc(d.testimonialsSection.prevLabel)}">${ICONS.prev}</button>
                <span class="t-counter" data-t-counter></span>
                <button type="button" class="circle-nav-btn" data-t-next aria-label="${esc(d.testimonialsSection.nextLabel)}">${ICONS.next}</button>
              </div>
            </div>
            <div data-t-viewport></div>
            <div class="testimonials-dots" data-t-dots role="tablist" aria-label="שקופיות"></div>
            <div class="client-logos-rail" data-t-logos aria-label="בחירת לקוח ממליץ"></div>
          </div>
        </section>
      </main>

      <footer id="contact" class="sp-footer">
        <div class="sp-footer__bg" aria-hidden="true"></div>
        <div class="container sp-footer__grid">
          <div class="sp-footer__info">${contactInfoHTML(d, true)}</div>
          <div class="sp-footer__card">
            <h2 class="sp-footer__title">${esc(d.contact.formTitle)}</h2>
            ${contactFormHTML(d, true)}
          </div>
        </div>
      </footer>
    `;
  }

  /* ========================================================================
     LAYOUT 2: EDITORIAL — Fixed Right-Sidebar Magazine Dossier
     NO top navbar on desktop! Fixed 260px right sidebar | Vertical magazine cover
     2-column newspaper prose | Reversed About | Accordion Services | 2-col spread
     Centered single-column dark espresso salon footer
     ======================================================================== */
  function buildEditorial(d) {
    return `
      <aside class="ed-sidebar" aria-label="ניווט ראשי">
        <div class="ed-sidebar__top">
          <a href="#hero" aria-label="${esc(d.hero.logoAlt)}">
            <img src="${esc(d.hero.logo)}" alt="${esc(d.hero.logoAlt)}" class="ed-sidebar__logo" />
          </a>
        </div>
        <nav class="ed-sidebar__nav" aria-label="אתר">
          ${d.nav.map((n) => `
            <a href="#${n.id}" class="ed-sidebar__link" data-nav-target="${n.id}">
              <span class="ed-sidebar__idx">${n.index}</span>
              <span>${esc(n.label)}</span>
            </a>
          `).join("")}
        </nav>
        <div class="ed-sidebar__foot">
          <a href="#contact" class="ed-sidebar__cta">${esc(d.hero.cta)}</a>
          <div class="ed-sidebar__meta">
            <a href="${esc(d.contact.phoneHref)}" dir="ltr">${esc(d.contact.phoneDisplay)}</a>
            <a href="${esc(d.contact.emailHref)}" dir="ltr">${esc(d.contact.emailDisplay)}</a>
          </div>
        </div>
      </aside>

      <header class="ed-mobile-bar">
        <a href="#hero" class="ed-mobile-bar__brand">
          <img src="${esc(d.hero.logo)}" alt="${esc(d.hero.logoAlt)}" />
        </a>
        <button type="button" class="nav-trigger" data-open-nav aria-label="פתיחת תפריט ניווט">
          <span></span><span></span><span></span>
        </button>
      </header>

      <div class="ed-shell">
        <main>
          <!-- Vertical Full-Width Magazine Cover (completely different from split hero!) -->
          <section id="hero" class="ed-hero">
            <div class="ed-wrap">
              <div class="ed-cover-rule">
                <h1 class="ed-hero__title">${esc(d.hero.title)}</h1>
              </div>
              <div class="ed-cover-strip">
                <div class="ed-cover-portrait">
                  <img src="${esc(d.hero.portrait)}" alt="${esc(d.hero.portraitAlt)}" />
                </div>
                <div class="ed-cover-copy">
                  <p class="ed-hero__subtitle">${esc(d.hero.subtitle)}</p>
                  <div class="ed-cover-actions">
                    <a href="#contact" class="ed-btn-solid"><span>${esc(d.hero.cta)}</span>${ICONS.arrowLeft}</a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Full-width Hairline List + 2-Column Newspaper Prose -->
          <section id="why" class="ed-section ed-why">
            <div class="ed-wrap">
              <h2 class="ed-h2">${esc(d.why.title)}</h2>
              <ol class="ed-manifesto">
                ${d.why.questions.map((q, i) => `
                  <li class="ed-manifesto__row">
                    <span class="ed-manifesto__num">0${i + 1}</span>
                    <span class="ed-manifesto__text">${q}</span>
                  </li>
                `).join("")}
              </ol>
              <div class="ed-newspaper">
                <h2 class="ed-newspaper__sub">${esc(d.why.subhead)}</h2>
                <div class="ed-newspaper__cols">
                  ${d.why.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
                </div>
              </div>
              <div class="ed-pull-banner">
                <h2>${esc(d.why.takeaway)}</h2>
              </div>
            </div>
          </section>

          <!-- Split Sticky Heading + Stacked Rows + 3x2 Dark Table -->
          <section id="plan" class="ed-section ed-plan">
            <div class="ed-wrap">
              <div class="ed-plan__split">
                <div class="ed-plan__aside">
                  <h2 class="ed-h2 ed-h2--light">${esc(d.plan.title)}</h2>
                </div>
                <ol class="ed-plan__rows">
                  ${d.plan.items.map((item, i) => `
                    <li class="ed-plan__row">
                      <span class="ed-plan__num">0${i + 1}</span>
                      <span class="ed-plan__icon">${ICONS.plan[i]}</span>
                      <h3>${esc(item)}</h3>
                    </li>
                  `).join("")}
                </ol>
              </div>
              <div class="ed-outcomes-table">
                <h2 class="ed-outcomes-table__title">${esc(d.plan.outcomesTitle)}</h2>
                <ul class="ed-outcomes-table__grid">
                  ${d.plan.outcomes.map((o) => `
                    <li>
                      <span class="ed-outcome-check">${ICONS.check}</span>
                      <h3>${o}</h3>
                    </li>
                  `).join("")}
                </ul>
              </div>
            </div>
          </section>

          <!-- Reversed Feature: Photo Sticky RIGHT, Flowing Bio LEFT -->
          <section id="about" class="ed-section ed-about">
            <div class="ed-wrap">
              <div class="ed-about__grid">
                <figure class="ed-about__figure">
                  <img src="${esc(d.about.photo)}" alt="${esc(d.about.photoAlt)}" />
                </figure>
                <div class="ed-about__copy">
                  <h2 class="ed-h2">${esc(d.about.title)}</h2>
                  <p class="ed-about__intro"><strong>${esc(d.about.introLead)}</strong><br />${esc(d.about.introSub)}</p>
                  ${d.about.paragraphsBeforeQuote.map((p) => `<p>${esc(p)}</p>`).join("")}
                  ${d.about.paragraphsAfterQuote.map((p) => `<p>${esc(p)}</p>`).join("")}
                </div>
              </div>
              <blockquote class="ed-about__quote">${esc(d.about.quote)}</blockquote>
              <a href="#contact" class="ed-about__cta"><span>${esc(d.about.cta)}</span>${ICONS.arrowLeft}</a>
            </div>
          </section>

          <!-- Horizontal Hairline Directory Strip -->
          <section id="audience" class="ed-audience">
            <div class="ed-wrap">
              <h2 class="ed-audience__title">${esc(d.audience.title)}</h2>
              <ul class="ed-audience__strip">
                ${d.audience.items.map((item, i) => `
                  <li>
                    <span class="ed-audience__idx">0${i + 1}</span>
                    <span>${esc(item)}</span>
                  </li>
                `).join("")}
              </ul>
            </div>
          </section>

          <!-- Inline Expandable Editorial Dossier Rows (No Modal!) -->
          <section id="services" class="ed-section ed-services">
            <div class="ed-wrap">
              <h2 class="ed-h2">${esc(d.servicesSection.title)}</h2>
              <div class="ed-dossier-list" data-ed-services></div>
            </div>
          </section>

          <!-- Asymmetric 2-Col Split: Stacked Rows RIGHT + Boxed Espresso CTA LEFT -->
          <section id="benefits" class="ed-section ed-benefits">
            <div class="ed-wrap ed-benefits__grid">
              <div class="ed-benefits__rows">
                <h2 class="ed-h2">${esc(d.benefits.title)}</h2>
                <ul>
                  ${d.benefits.items.map((b, i) => `
                    <li><span>0${i + 1}</span><h3>${esc(b)}</h3></li>
                  `).join("")}
                </ul>
              </div>
              <div class="ed-benefits__box">
                <h2>${esc(d.benefits.ctaHeadline)}</h2>
                <p>${esc(d.benefits.ctaSubline)}</p>
                <a href="#contact" class="ed-btn-bronze"><span>${esc(d.benefits.ctaBtn)}</span>${ICONS.arrowLeft}</a>
              </div>
            </div>
          </section>

          <!-- 2-Column Magazine Spread -->
          <section id="testimonials" class="ed-section ed-testimonials">
            <div class="ed-wrap">
              <div class="ed-test-head">
                <h2 class="ed-h2">${esc(d.testimonialsSection.title)}</h2>
                <button type="button" class="ed-toggle-btn" data-ed-toggle-all aria-expanded="false">הצג את כל 12 ההמלצות</button>
              </div>
              <div data-t-viewport></div>
            </div>
          </section>
        </main>

        <!-- Centered Single-Column Salon Form + Horizontal Footer Line -->
        <footer id="contact" class="ed-footer">
          <div class="ed-wrap ed-footer__salon">
            <h2 class="ed-footer__title">${esc(d.contact.formTitle)}</h2>
            ${contactFormHTML(d, false)}
          </div>
          <div class="ed-footer__bar">
            <div class="ed-wrap ed-footer__bar-inner">
              <span class="logo-plate logo-plate--footer"><img src="${esc(d.hero.logo)}" alt="${esc(d.hero.logoAlt)}" class="ed-footer__logo" /></span>
              <div class="ed-footer__links">
                <span>${esc(d.contact.infoTitle)}</span>
                <a href="${esc(d.contact.phoneHref)}">${esc(d.contact.phoneLabel)}<bdi dir="ltr">${esc(d.contact.phoneDisplay)}</bdi></a>
                <a href="${esc(d.contact.emailHref)}">${esc(d.contact.emailLabel)}<bdi dir="ltr">${esc(d.contact.emailDisplay)}</bdi></a>
              </div>
              ${socialBarHTML(d)}
            </div>
          </div>
        </footer>
      </div>
    `;
  }

  /* ========================================================================
     LAYOUT 3: OBSIDIAN — Cinematic Dark Keynote Stage & Floating Bottom Dock
     NO top nav bar! Minimal logo top-right | Floating bottom pill dock
     Centered circular medallion hero | Connected stepper roadmap | Top 4-tab
     service showcase | Master-detail 12-client testimonial directory | Inverted footer
     ======================================================================== */
  function buildObsidian(d) {
    return `
      <div class="ob-topbar">
        <a href="#hero" class="logo-plate logo-plate--ob-mark" aria-label="${esc(d.hero.logoAlt)}">
          <img src="${esc(d.hero.logo)}" alt="${esc(d.hero.logoAlt)}" />
        </a>
      </div>

      <!-- Fixed Floating Bottom Smoked-Glass Pill Dock (NO top nav bar!) -->
      <nav class="ob-dock" aria-label="אתר">
        <div class="ob-dock__links">
          ${d.nav.map((n) => `<a href="#${n.id}" class="ob-dock__link" data-nav-target="${n.id}">${esc(n.label)}</a>`).join("")}
        </div>
        <a href="#contact" class="ob-dock__cta">${esc(d.hero.cta)}</a>
        <button type="button" class="ob-dock__menu nav-trigger" data-open-nav aria-label="פתיחת תפריט ניווט">
          <span></span><span></span><span></span>
        </button>
      </nav>

      <main class="ob-main">
        <!-- 100% Centered Symmetric Keynote Hero with Circular Medallion Portrait -->
        <section id="hero" class="ob-hero">
          <div class="ob-hero__bg" aria-hidden="true"></div>
          <div class="container ob-hero__center">
            <div class="ob-medallion">
              <img src="${esc(d.hero.portrait)}" alt="${esc(d.hero.portraitAlt)}" />
            </div>
            <h1 class="ob-hero__title">${esc(d.hero.title)}</h1>
            <p class="ob-hero__subtitle">${esc(d.hero.subtitle)}</p>
            <a href="#contact" class="btn btn--primary ob-hero__cta"><span>${esc(d.hero.cta)}</span>${ICONS.arrowLeft}</a>
          </div>
        </section>

        <!-- Centered Monolith & 2x2 Dark Tiles -->
        <section id="why" class="section ob-why">
          <div class="container ob-narrow">
            <h2 class="section__title ob-center">${esc(d.why.title)}</h2>
            <ul class="ob-q-grid">
              ${d.why.questions.map((q, i) => `
                <li class="ob-q-tile">
                  <span class="ob-q-tile__idx">0${i + 1}</span>
                  <span>${q}</span>
                </li>
              `).join("")}
            </ul>
            <div class="ob-monolith">
              <h2 class="ob-monolith__sub">${esc(d.why.subhead)}</h2>
              ${d.why.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
              <h2 class="ob-monolith__takeaway">${esc(d.why.takeaway)}</h2>
            </div>
          </div>
        </section>

        <!-- Connected Horizontal Stepper Track + 3x2 Dark Matrix -->
        <section id="plan" class="section ob-plan">
          <div class="container">
            <h2 class="section__title ob-center">${esc(d.plan.title)}</h2>
            <ol class="ob-roadmap">
              ${d.plan.items.map((item, i) => `
                <li class="ob-roadmap__step">
                  <span class="ob-roadmap__node">0${i + 1}</span>
                  <div class="ob-roadmap__card">
                    <span class="ob-roadmap__icon">${ICONS.plan[i]}</span>
                    <h3>${esc(item)}</h3>
                  </div>
                </li>
              `).join("")}
            </ol>
            <div class="ob-outcomes">
              <h2 class="ob-outcomes__title">${esc(d.plan.outcomesTitle)}</h2>
              <ul class="ob-outcomes__grid">
                ${d.plan.outcomes.map((o) => `
                  <li>
                    <span class="ob-outcome-check">${ICONS.check}</span>
                    <h3>${o}</h3>
                  </li>
                `).join("")}
              </ul>
            </div>
          </div>
        </section>

        <!-- Centered Keynote Header + Photo LEFT / Narrative RIGHT -->
        <section id="about" class="section ob-about">
          <div class="container">
            <div class="ob-about__head">
              <h2 class="section__title ob-gold">${esc(d.about.title)}</h2>
              <p class="ob-about__intro"><strong>${esc(d.about.introLead)}</strong> — ${esc(d.about.introSub)}</p>
            </div>
            <div class="ob-about__grid">
              <figure class="ob-about__figure">
                <img src="${esc(d.about.photo)}" alt="${esc(d.about.photoAlt)}" />
              </figure>
              <div class="ob-about__copy">
                ${d.about.paragraphsBeforeQuote.map((p) => `<p>${esc(p)}</p>`).join("")}
                <blockquote class="ob-quote">${esc(d.about.quote)}</blockquote>
                ${d.about.paragraphsAfterQuote.map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
            </div>
            <a href="#contact" class="ob-about__cta"><span>${esc(d.about.cta)}</span>${ICONS.arrowLeft}</a>
          </div>
        </section>

        <!-- 4 Full-Width Stacked Highlight Bars -->
        <section id="audience" class="section ob-audience">
          <div class="container ob-narrow">
            <h2 class="section__title ob-center">${esc(d.audience.title)}</h2>
            <ul class="ob-bars">
              ${d.audience.items.map((item, i) => `
                <li class="ob-bar">
                  <span class="ob-bar__num">0${i + 1}</span>
                  <span class="ob-bar__text">${esc(item)}</span>
                  <span class="ob-bar__star">${ICONS.star}</span>
                </li>
              `).join("")}
            </ul>
          </div>
        </section>

        <!-- TOP 4-Tab Horizontal Selector Bar + Full-Width Master-Detail Stage -->
        <section id="services" class="section ob-services">
          <div class="container">
            <h2 class="section__title ob-center">${esc(d.servicesSection.title)}</h2>
            <div class="ob-tabs" role="tablist" data-ob-tabs></div>
            <article class="ob-stage" data-ob-stage aria-live="polite"></article>
          </div>
        </section>

        <!-- 2x2 Dark-Gold Executive Plaques -->
        <section id="benefits" class="section ob-benefits">
          <div class="container">
            <h2 class="section__title ob-center">${esc(d.benefits.title)}</h2>
            <ul class="ob-plaques">
              ${d.benefits.items.map((b, i) => `
                <li class="ob-plaque">
                  <span class="ob-plaque__num">0${i + 1}</span>
                  <h3>${esc(b)}</h3>
                </li>
              `).join("")}
            </ul>
            <div class="ob-cta-slab">
              <div>
                <h2>${esc(d.benefits.ctaHeadline)}</h2>
                <p>${esc(d.benefits.ctaSubline)}</p>
              </div>
              <a href="#contact" class="btn btn--primary"><span>${esc(d.benefits.ctaBtn)}</span>${ICONS.arrowLeft}</a>
            </div>
          </div>
        </section>

        <!-- Master-Detail Split Client Directory (Vertical 12-client list RIGHT, Quote LEFT) -->
        <section id="testimonials" class="section ob-testimonials">
          <div class="container">
            <div class="ob-test-head">
              <h2 class="section__title">${esc(d.testimonialsSection.title)}</h2>
              <div class="ob-test-nav">
                <button type="button" class="circle-nav-btn" data-t-prev aria-label="${esc(d.testimonialsSection.prevLabel)}">${ICONS.prev}</button>
                <span class="t-counter" data-t-counter></span>
                <button type="button" class="circle-nav-btn" data-t-next aria-label="${esc(d.testimonialsSection.nextLabel)}">${ICONS.next}</button>
              </div>
            </div>
            <div class="ob-test-split" data-t-viewport></div>
          </div>
        </section>
      </main>

      <!-- INVERTED Dark Split Footer: FORM RIGHT, CONTACT INFO LEFT -->
      <footer id="contact" class="ob-footer">
        <div class="container ob-footer__grid">
          <div class="ob-footer__form">
            <h2 class="ob-footer__title">${esc(d.contact.formTitle)}</h2>
            ${contactFormHTML(d, true)}
          </div>
          <div class="ob-footer__info">${contactInfoHTML(d, true)}</div>
        </div>
      </footer>
    `;
  }

  /* ========================================================================
     LAYOUT 4: CANVAS — Edge-to-Edge 50/50 Split-Screen & Full-Screen Menu
     NO horizontal nav bar! Top-right "תפריט" button -> Full-Screen Emerald Overlay
     Edge-to-edge 50/50 split hero | Reversed sticky Why | Asymmetric Plan
     Full-bleed 50/50 About | Staggered Services -> Left Slide-Over Drawer
     Snap-scroll Testimonial Deck | Full-bleed 50/50 Footer
     ======================================================================== */
  function buildCanvas(d) {
    return `
      <!-- Minimal Top-Right Utility Trigger (leaves full-bleed left photo 100% open!) -->
      <div class="cv-top-utility">
        <button type="button" class="cv-menu-btn" data-open-nav aria-label="פתיחת תפריט ניווט">
          <span class="cv-menu-btn__bars" aria-hidden="true"><span></span><span></span></span>
          <span>תפריט</span>
        </button>
      </div>

      <!-- Right-Edge Floating Section Progress Rail (wide desktop) -->
      <nav class="cv-rail" aria-label="ניווט מהיר בין אזורי האתר">
        ${[{ id: "hero", label: "L2R" }, ...d.nav].map((n) => `
          <a href="#${n.id}" class="cv-rail__item" data-rail-target="${n.id}" aria-label="${esc(n.label)}">
            <span class="cv-rail__dot" aria-hidden="true"></span>
            <span class="cv-rail__label">${esc(n.label)}</span>
          </a>
        `).join("")}
      </nav>

      <main>
        <!-- EDGE-TO-EDGE 50/50 FULL-BLEED SPLIT VIEWPORT HERO -->
        <section id="hero" class="cv-hero">
          <div class="cv-hero__pane-right">
            <div class="cv-hero__inner">
              <span class="logo-plate logo-plate--cv-hero">
                <img src="${esc(d.hero.logo)}" alt="${esc(d.hero.logoAlt)}" class="cv-hero__logo" />
              </span>
              <h1 class="cv-hero__title">${esc(d.hero.title)}</h1>
              <p class="cv-hero__subtitle">${esc(d.hero.subtitle)}</p>
              <a href="#contact" class="btn btn--primary cv-hero__cta"><span>${esc(d.hero.cta)}</span>${ICONS.arrowLeft}</a>
            </div>
          </div>
          <div class="cv-hero__pane-left">
            <img src="${esc(d.hero.portrait)}" alt="${esc(d.hero.portraitAlt)}" class="cv-hero__bleed-img" />
          </div>
        </section>

        <!-- REVERSED SPLIT: Narrative RIGHT, Sticky Questions LEFT -->
        <section id="why" class="cv-why">
          <div class="container cv-why__grid">
            <div class="cv-why__narrative">
              <h2 class="cv-why__sub">${esc(d.why.subhead)}</h2>
              ${d.why.paragraphs.map((p, i) => `<p class="${i === 0 ? "cv-why__lead" : ""}">${esc(p)}</p>`).join("")}
            </div>
            <div class="cv-why__sticky">
              <h2 class="section__title cv-why__title">${esc(d.why.title)}</h2>
              <ul class="cv-q-stack">
                ${d.why.questions.map((q, i) => `
                  <li class="cv-q-card">
                    <span class="cv-q-card__num">0${i + 1}</span>
                    <span>${q}</span>
                  </li>
                `).join("")}
              </ul>
            </div>
          </div>
          <div class="cv-statement-band">
            <div class="container">
              <h2>${esc(d.why.takeaway)}</h2>
            </div>
          </div>
        </section>

        <!-- Asymmetric Editorial Plan Grid (1.25fr / 1fr & 1fr / 1.25fr) -->
        <section id="plan" class="cv-plan">
          <div class="container">
            <h2 class="section__title cv-plan__title">${esc(d.plan.title)}</h2>
            <ol class="cv-plan__grid">
              ${d.plan.items.map((item, i) => `
                <li class="cv-plan-card cv-plan-card--${i + 1}">
                  <div class="cv-plan-card__top">
                    <span class="cv-plan-card__num">0${i + 1}</span>
                    <span class="cv-plan-card__icon">${ICONS.plan[i]}</span>
                  </div>
                  <h3>${esc(item)}</h3>
                </li>
              `).join("")}
            </ol>
          </div>
          <div class="cv-outcomes">
            <div class="container">
              <h2 class="cv-outcomes__title">${esc(d.plan.outcomesTitle)}</h2>
              <ul class="cv-outcomes__grid">
                ${d.plan.outcomes.map((o) => `
                  <li>
                    <span class="cv-outcome-check">${ICONS.check}</span>
                    <h3>${o}</h3>
                  </li>
                `).join("")}
              </ul>
            </div>
          </div>
        </section>

        <!-- Full-Bleed 50/50 About Split -->
        <section id="about" class="cv-about">
          <div class="cv-about__split">
            <div class="cv-about__text-pane">
              <div class="cv-about__inner">
                <h2 class="section__title cv-about__title">${esc(d.about.title)}</h2>
                <p class="cv-about__intro"><strong>${esc(d.about.introLead)}</strong><br />${esc(d.about.introSub)}</p>
                ${d.about.paragraphsBeforeQuote.map((p) => `<p>${esc(p)}</p>`).join("")}
                <blockquote class="cv-quote">${esc(d.about.quote)}</blockquote>
                ${d.about.paragraphsAfterQuote.map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
            </div>
            <div class="cv-about__photo-pane">
              <img src="${esc(d.about.photo)}" alt="${esc(d.about.photoAlt)}" />
            </div>
          </div>
          <a href="#contact" class="cv-about__banner">
            <span class="container cv-about__banner-inner">
              <span>${esc(d.about.cta)}</span>
              ${ICONS.arrowLeft}
            </span>
          </a>
        </section>

        <!-- Offset Mosaic Audience Cards -->
        <section id="audience" class="section cv-audience">
          <div class="container">
            <h2 class="section__title cv-audience__title">${esc(d.audience.title)}</h2>
            <ul class="cv-audience__mosaic">
              ${d.audience.items.map((item, i) => `
                <li class="cv-aud-card cv-aud-card--${i % 2 === 0 ? "light" : "tint"}">
                  <span class="cv-aud-card__icon">${ICONS.star}</span>
                  <span>${esc(item)}</span>
                </li>
              `).join("")}
            </ul>
          </div>
        </section>

        <!-- Staggered 2x2 Cards -> Full-Height LEFT Slide-Over Drawer -->
        <section id="services" class="section cv-services">
          <div class="container">
            <h2 class="section__title cv-services__title">${esc(d.servicesSection.title)}</h2>
            <div class="cv-services__grid">
              ${d.servicesSection.items.map((s, idx) => `
                <article class="cv-service-card">
                  <div class="cv-service-card__media">
                    <img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" />
                  </div>
                  <div class="cv-service-card__body">
                    <span class="cv-service-card__num">${esc(s.index)}</span>
                    <h3>${esc(s.title)}</h3>
                    ${s.subtitle ? `<p class="cv-service-card__sub">${esc(s.subtitle)}</p>` : ""}
                    <button type="button" class="cv-service-card__btn" data-open-service="${idx}">
                      <span>${esc(d.servicesSection.moreBtn)}</span>${ICONS.arrowLeft}
                    </button>
                  </div>
                </article>
              `).join("")}
            </div>
          </div>
        </section>

        <!-- Bold Horizontal Split Benefits -->
        <section id="benefits" class="section cv-benefits">
          <div class="container cv-benefits__split">
            <div class="cv-benefits__cta-col">
              <h2 class="section__title cv-benefits__title">${esc(d.benefits.title)}</h2>
              <h3 class="cv-benefits__headline">${esc(d.benefits.ctaHeadline)}</h3>
              <p class="cv-benefits__subline">${esc(d.benefits.ctaSubline)}</p>
              <a href="#contact" class="btn btn--primary cv-benefits__btn"><span>${esc(d.benefits.ctaBtn)}</span>${ICONS.arrowLeft}</a>
            </div>
            <ul class="cv-benefits__stack">
              ${d.benefits.items.map((b, i) => `
                <li><span>0${i + 1}</span><h3>${esc(b)}</h3></li>
              `).join("")}
            </ul>
          </div>
        </section>

        <!-- Horizontal Multi-Card Snap-Scroll Deck -->
        <section id="testimonials" class="section cv-testimonials">
          <div class="container">
            <div class="cv-test-head">
              <h2 class="section__title cv-test-title">${esc(d.testimonialsSection.title)}</h2>
              <div class="cv-test-controls">
                <button type="button" class="circle-nav-btn" data-t-prev aria-label="${esc(d.testimonialsSection.prevLabel)}">${ICONS.prev}</button>
                <span class="t-counter" data-t-counter></span>
                <button type="button" class="circle-nav-btn" data-t-next aria-label="${esc(d.testimonialsSection.nextLabel)}">${ICONS.next}</button>
              </div>
            </div>
            <div data-t-viewport></div>
            <div class="testimonials-dots" data-t-dots role="tablist" aria-label="שקופיות"></div>
          </div>
        </section>
      </main>

      <!-- Full-Bleed 50/50 Two-Tone Studio Footer -->
      <footer id="contact" class="cv-footer">
        <div class="cv-footer__split">
          <div class="cv-footer__info-pane">
            <div class="cv-footer__inner">${contactInfoHTML(d, true)}</div>
          </div>
          <div class="cv-footer__form-pane">
            <div class="cv-footer__inner">
              <h2 class="cv-footer__title">${esc(d.contact.formTitle)}</h2>
              ${contactFormHTML(d, true)}
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  window.L2R_LAYOUTS = {
    sapphire: buildSapphire,
    editorial: buildEditorial,
    obsidian: buildObsidian,
    canvas: buildCanvas
  };
})();
