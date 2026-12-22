/* =========================================================
   Portfólio — lógica do site
   Sem dependências. Funciona abrindo o index.html direto.
   ========================================================= */

(function () {
  "use strict";

  var CONFIG = window.SITE_CONFIG || {};
  var PROJECTS = Array.isArray(window.PROJETOS) ? window.PROJETOS : [];
  var CATEGORIES = Array.isArray(window.CATEGORIAS) ? window.CATEGORIAS : [];

  var UI = {
    pt: {
      "site.title": "Portfólio · Ferramentas para After Effects",
      "meta.description": "Scripts, extensões e presets para After Effects: ferramentas para acelerar o fluxo de trabalho.",
      "a11y.skip": "Pular para o conteúdo",
      "a11y.menu": "Abrir menu",
      "a11y.close": "Fechar menu",
      "nav.projects": "Projetos",
      "nav.about": "Sobre",
      "nav.contact": "Contato",
      "nav.support": "Apoiar",
      "hero.eyebrow": "Portfólio · After Effects",
      "hero.line1": "Ferramentas que",
      "hero.line2": "aceleram",
      "hero.line3": "sua criação.",
      "hero.sub":
        "Scripts, painéis e presets para After Effects. Feitos para tirar as tarefas repetitivas do caminho e devolver o tempo para o que importa: criar.",
      "hero.cta1": "Ver projetos",
      "hero.cta2": "Falar comigo",
      "projects.eyebrow": "Portfólio",
      "projects.title": "Projetos",
      "projects.desc":
        "Ferramentas que uso no dia a dia e que agora estão disponíveis para baixar. Escolha uma categoria ou busque por nome e tag.",
      "projects.search": "Buscar por nome ou tag…",
      "projects.searchLabel": "Buscar projetos",
      "projects.emptyTitle": "Nenhum projeto encontrado",
      "projects.emptyText": "Tente outra busca ou selecione outra categoria.",
      "about.eyebrow": "Sobre",
      "about.title": "Quem faz",
      "about.toolsTitle": "Ferramentas & tecnologias",
      "contact.eyebrow": "Contato",
      "contact.title": "Tem uma ideia ou dúvida?",
      "contact.text":
        "Se você quer adaptar uma ferramenta, sugerir uma ideia ou só trocar uma conversa sobre After Effects, me manda uma mensagem.",
      "contact.button": "Enviar e-mail",
      "contact.support": "Apoiar no Live Pix",
      "footer.tagline": "Ferramentas para After Effects",
      "footer.rights": "Todos os direitos reservados.",
      "detail.back": "Voltar para projetos",
      "detail.about": "Sobre o projeto",
      "detail.features": "Principais recursos",
      "detail.version": "Versão",
      "detail.year": "Ano",
      "detail.category": "Categoria",
      "detail.featured": "Destaque",
      "detail.view": "Ver detalhes",
      "detail.next": "Próximo projeto",
      "detail.soon": "Link em breve",
      "detail.resultOne": "projeto",
      "detail.resultMany": "projetos",
    },
    en: {
      "site.title": "Portfolio · Tools for After Effects",
      "meta.description": "Scripts, extensions and presets for After Effects: tools to speed up your workflow.",
      "a11y.skip": "Skip to content",
      "a11y.menu": "Open menu",
      "a11y.close": "Close menu",
      "nav.projects": "Projects",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.support": "Support",
      "hero.eyebrow": "Portfolio · After Effects",
      "hero.line1": "Tools that",
      "hero.line2": "speed up",
      "hero.line3": "your creation.",
      "hero.sub":
        "Scripts, panels and presets for After Effects. Built to clear repetitive tasks out of the way and give the time back to what matters: creating.",
      "hero.cta1": "See projects",
      "hero.cta2": "Get in touch",
      "projects.eyebrow": "Portfolio",
      "projects.title": "Projects",
      "projects.desc":
        "Tools I use every day and that are now available to download. Pick a category or search by name and tag.",
      "projects.search": "Search by name or tag…",
      "projects.searchLabel": "Search projects",
      "projects.emptyTitle": "No projects found",
      "projects.emptyText": "Try another search or pick a different category.",
      "about.eyebrow": "About",
      "about.title": "Who builds it",
      "about.toolsTitle": "Tools & technologies",
      "contact.eyebrow": "Contact",
      "contact.title": "Got an idea or a question?",
      "contact.text":
        "If you want to adapt a tool, suggest an idea or just talk about After Effects, send me a message.",
      "contact.button": "Send email",
      "contact.support": "Support on Live Pix",
      "footer.tagline": "Tools for After Effects",
      "footer.rights": "All rights reserved.",
      "detail.back": "Back to projects",
      "detail.about": "About the project",
      "detail.features": "Key features",
      "detail.version": "Version",
      "detail.year": "Year",
      "detail.category": "Category",
      "detail.featured": "Featured",
      "detail.view": "View details",
      "detail.next": "Next project",
      "detail.soon": "Link coming soon",
      "detail.resultOne": "project",
      "detail.resultMany": "projects",
    },
  };

  var icons = {
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="m8 10 4 4 4-4"/><path d="M5 20h14"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 8.6a4.5 4.5 0 0 0-7.8-3L12 6.6l-1-1a4.5 4.5 0 0 0-7.8 3c0 1.4.6 2.7 1.6 3.6L12 19.5l7.2-7.3c1-.9 1.6-2.2 1.6-3.6Z"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 6.5"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7.5 9 6 9-6"/></svg>',
  };

  var state = {
    lang: loadLang(),
    cat: "todos",
    q: "",
  };
  var currentView = "home";
  var currentProjectId = null;
  var homeScroll = 0;
  var revealObserver = null;

  var els = {
    header: document.querySelector(".site-header"),
    menuToggle: document.querySelector(".menu-toggle"),
    nav: document.getElementById("site-nav"),
    filters: document.getElementById("filters"),
    search: document.getElementById("search"),
    grid: document.getElementById("grid"),
    results: document.getElementById("results"),
    empty: document.getElementById("empty"),
    heroStack: document.getElementById("hero-stack"),
    home: document.getElementById("view-home"),
    detail: document.getElementById("view-projeto"),
    year: document.getElementById("year"),
    metaDescription: document.querySelector('meta[name="description"]'),
    progress: document.querySelector(".scroll-progress span"),
  };

  /* ---------------- helpers ---------------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function t(key) {
    var dict = UI[state.lang] || UI.pt;
    return dict[key] || UI.pt[key] || key;
  }

  function tx(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[state.lang] || value.pt || value.en || "";
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function normalize(value) {
    return String(value == null ? "" : value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function loadLang() {
    try {
      var saved = localStorage.getItem("diih-portfolio-lang");
      if (saved === "pt" || saved === "en") return saved;
    } catch (e) { /* armazenamento indisponível */ }
    return (navigator.language || "pt").toLowerCase().indexOf("pt") === 0 ? "pt" : "en";
  }

  function saveLang() {
    try { localStorage.setItem("diih-portfolio-lang", state.lang); } catch (e) { /* ignore */ }
  }

  function categoryName(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return tx(CATEGORIES[i].rotulo);
    }
    return id || "";
  }

  function sortedProjects() {
    return PROJECTS.slice().sort(function (a, b) {
      return (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0) || (b.ano || 0) - (a.ano || 0);
    });
  }

  function jumpTo(y) {
    var root = document.documentElement;
    var previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, y);
    root.style.scrollBehavior = previous;
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* ---------------- transicao entre paginas ---------------- */

  function playViewEnter(el) {
    if (!el || prefersReducedMotion()) return;
    el.classList.remove("view-enter");
    void el.offsetWidth;
    el.classList.add("view-enter");
    el.addEventListener("animationend", function handler(event) {
      if (event.target !== el) return;
      el.classList.remove("view-enter");
      el.removeEventListener("animationend", handler);
    });
  }

  /* ---------------- scroll: progresso + parallax ---------------- */

  var scrollFrame = 0;

  function queueScrollEffects() {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(updateScrollEffects);
  }

  function updateScrollEffects() {
    scrollFrame = 0;
    updateProgress();
    updateParallax();
  }

  function updateProgress() {
    if (!els.progress) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? (window.scrollY || window.pageYOffset || 0) / max : 0;
    ratio = Math.min(1, Math.max(0, ratio));
    els.progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
  }

  function updateParallax() {
    if (!els.home || els.home.hidden || prefersReducedMotion()) return;
    var hero = els.home.querySelector(".hero");
    if (!hero) return;
    var y = window.scrollY || window.pageYOffset || 0;
    if (y < 0) y = 0;
    else if (y > 820) y = 820;
    hero.style.setProperty("--hero-y", y.toFixed(1) + "px");
  }

  function projectFromHash() {
    var match = (location.hash || "").match(/^#\/projeto\/([^/]+)\/?$/);
    if (!match) return null;
    var id;
    try { id = decodeURIComponent(match[1]); } catch (e) { id = match[1]; }
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].id === id) return PROJECTS[i];
    }
    return null;
  }

  /* ---------------- render: estático ---------------- */

  function injectIcons() {
    $$("[data-icon]").forEach(function (el) {
      var name = el.getAttribute("data-icon");
      if (icons[name]) el.innerHTML = icons[name];
    });
  }

  function applyConfig() {
    $$("[data-brand]").forEach(function (el) { el.textContent = CONFIG.marca || "Portfólio"; });
    $$("[data-role-text]").forEach(function (el) { el.textContent = tx(CONFIG.papel); });
    $$("[data-bio]").forEach(function (el) { el.textContent = tx(CONFIG.bio); });

    var email = CONFIG.email || "";
    $$("[data-email-link]").forEach(function (el) { el.href = "mailto:" + email; });
    $$("[data-email-text]").forEach(function (el) { el.textContent = email; });

    renderSocials();
    if (els.year) els.year.textContent = String(new Date().getFullYear());
  }

  function renderSocials() {
    var redes = (CONFIG.redes || []).filter(function (r) { return r && r.url; });
    $$("[data-social]").forEach(function (container) {
      if (!redes.length) {
        container.hidden = true;
        container.innerHTML = "";
        return;
      }
      container.hidden = false;
      container.innerHTML = redes.map(function (r) {
        return '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
          esc(r.rotulo) + '<span class="icon">' + icons.external + "</span></a>";
      }).join("");
    });
  }

  function applyStatic() {
    document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";

    $$("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (value) el.textContent = value;
    });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });

    $$(".lang-switch button").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (els.metaDescription) els.metaDescription.setAttribute("content", t("meta.description"));
    if (els.menuToggle) updateMenuLabel();
  }

  function updateMenuLabel() {
    if (!els.menuToggle) return;
    var open = els.header && els.header.classList.contains("nav-open");
    var label = els.menuToggle.querySelector(".sr-only");
    if (label) label.textContent = open ? t("a11y.close") : t("a11y.menu");
    els.menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  /* ---------------- render: hero ---------------- */

  function renderHeroStack() {
    if (!els.heroStack) return;
    els.heroStack.innerHTML = sortedProjects().slice(0, 3).map(function (p, i) {
      var loading = i === 0 ? "eager" : "lazy";
      var fetch = i === 0 ? ' fetchpriority="high"' : "";
      return '<div class="stack-card"><img src="' + esc(p.capa) + '" alt="" loading="' + loading + '" decoding="async"' + fetch + ' width="1200" height="750">' +
        "<span>" + esc(tx(p.titulo)) + "</span></div>";
    }).join("");
  }

  /* ---------------- render: lista ---------------- */

  function renderCategories() {
    if (!els.filters) return;
    els.filters.innerHTML = CATEGORIES.map(function (cat) {
      var active = cat.id === state.cat;
      return '<button type="button" class="filter' + (active ? " is-active" : "") +
        '" data-cat="' + esc(cat.id) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
        esc(tx(cat.rotulo)) + "</button>";
    }).join("");
  }

  function filteredProjects() {
    var q = normalize(state.q);
    return sortedProjects().filter(function (p) {
      if (state.cat !== "todos" && p.categoria !== state.cat) return false;
      if (!q) return true;
      var haystack = normalize([
        tx(p.titulo),
        tx(p.resumo),
        categoryName(p.categoria),
        (p.tags || []).join(" "),
      ].join(" "));
      return haystack.indexOf(q) !== -1;
    });
  }

  function cardHTML(p, index) {
    var badge = p.destaque
      ? '<span class="badge">' + esc(t("detail.featured")) + "</span>"
      : "";
    var tags = (p.tags || []).slice(0, 3).map(function (tag) {
      return "<span>" + esc(tag) + "</span>";
    }).join("");
    var hasVideo = !!p.video;
    var preview = hasVideo
      ? '<video class="card-video" muted loop playsinline preload="none" poster="' + esc(p.capa) +
        '" aria-hidden="true" tabindex="-1"><source src="' + esc(p.video) + '" type="video/mp4"></video>' +
        '<span class="card-preview" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">' +
        '<path d="M8 5v14l11-7z"/></svg></span>'
      : "";

    return '<article class="card reveal" style="--reveal-delay:' + Math.min(index % 6, 5) * 55 + 'ms">' +
      '<a class="card-link" href="#/projeto/' + encodeURIComponent(p.id) + '">' +
        '<div class="card-cover' + (hasVideo ? " has-video" : "") + '">' +
          '<img src="' + esc(p.capa) + '" alt="" loading="lazy" width="1200" height="750">' +
          preview +
          badge +
        "</div>" +
        '<div class="card-body">' +
          '<div class="card-top"><span class="card-cat">' + esc(categoryName(p.categoria)) +
            '</span><span class="card-year">' + esc(p.ano || "") + "</span></div>" +
          "<h3>" + esc(tx(p.titulo)) + "</h3>" +
          "<p>" + esc(tx(p.resumo)) + "</p>" +
          '<div class="card-tags">' + tags + "</div>" +
          '<span class="card-more">' + esc(t("detail.view")) +
            '<span class="icon">' + icons.arrow + "</span></span>" +
        "</div>" +
      "</a>" +
    "</article>";
  }

  function renderProjects() {
    if (!els.grid) return;
    var list = filteredProjects();

    els.grid.innerHTML = list.map(cardHTML).join("");
    els.grid.hidden = list.length === 0;
    if (els.empty) els.empty.hidden = list.length !== 0;

    if (els.results) {
      var unit = list.length === 1 ? t("detail.resultOne") : t("detail.resultMany");
      els.results.textContent = list.length + " " + unit;
    }

    observeReveals(els.grid);
    setupCardVideos();
    setupCardTilt();
    queueScrollEffects();
  }

  /* ---------------- render: detalhe ---------------- */
  function supportLinkHTML() {
    return '<a class="btn btn--ghost btn--support" href="https://livepix.gg/ciid" target="_blank" rel="noopener">' +
      '<span class="icon">' + icons.external + "</span>" + esc(t("contact.support")) + "</a>";
  }

  function linksHTML(p) {
    var links = Array.isArray(p.links) ? p.links : [];

    var buttons = links.map(function (link, index) {
      var isDownload = link.tipo === "download";
      var iconName = isDownload ? icons.download : icons.external;
      var label = esc(tx(link.rotulo));

      if (!link.url) {
        return '<span class="btn btn--ghost is-disabled" aria-disabled="true" title="' +
          esc(t("detail.soon")) + '"><span class="icon">' + iconName + "</span>" + label + "</span>";
      }
      var variant = index === 0 && isDownload ? "btn--primary" : "btn--ghost";
      // links externos (ex.: GitHub Releases) abrem em nova aba; o atributo download nao vale para outro dominio
      var isExternal = /^https?:\/\//i.test(link.url);
      var attrs = (isDownload && !isExternal) ? "download" : 'target="_blank" rel="noopener"';
      return '<a class="btn ' + variant + '" href="' + esc(link.url) + '" ' + attrs + ">" +
        '<span class="icon">' + iconName + "</span>" + label + "</a>";
    }).join("");

    buttons += supportLinkHTML();

    return '<div class="detail-actions">' + buttons + "</div>";
  }

  function tagsHTML(p) {
    var tags = p.tags || [];
    if (!tags.length) return "";
    return '<div class="card-tags">' + tags.map(function (tag) {
      return "<span>" + esc(tag) + "</span>";
    }).join("") + "</div>";
  }

  function nextProject(p) {
    var index = PROJECTS.indexOf(p);
    if (index === -1) return PROJECTS[0];
    return PROJECTS[(index + 1) % PROJECTS.length];
  }

  function detailHTML(p) {
    var paragraphs = (p.descricao && (p.descricao[state.lang] || p.descricao.pt)) || [];
    var features = (p.recursos && (p.recursos[state.lang] || p.recursos.pt)) || [];
    var next = nextProject(p);

    return '<div class="wrap detail">' +
      '<a class="detail-back" href="#/"><span class="icon">' + icons.arrow + "</span>" +
        "<span>" + esc(t("detail.back")) + "</span></a>" +
      '<div class="detail-hero">' +
        '<div class="detail-cover reveal' + (p.video ? " has-video" : "") + '">' +
          '<img src="' + esc(p.capa) + '" alt="" width="1200" height="750" decoding="async" fetchpriority="high">' +
          (p.video ? '<video class="detail-video" muted loop playsinline preload="metadata" poster="' + esc(p.capa) +
            '" aria-hidden="true" tabindex="-1"><source src="' + esc(p.video) + '" type="video/mp4"></video>' : "") +
        "</div>" +
        '<div class="detail-info">' +
          '<p class="eyebrow"><span class="eyebrow-dot"></span>' + esc(categoryName(p.categoria)) + "</p>" +
          "<h1>" + esc(tx(p.titulo)) + "</h1>" +
          '<p class="detail-resumo">' + esc(tx(p.resumo)) + "</p>" +
          '<dl class="detail-meta">' +
            "<div><dt>" + esc(t("detail.version")) + "</dt><dd>" + esc(p.versao || "-") + "</dd></div>" +
            "<div><dt>" + esc(t("detail.year")) + "</dt><dd>" + esc(p.ano || "-") + "</dd></div>" +
            "<div><dt>" + esc(t("detail.category")) + "</dt><dd>" + esc(categoryName(p.categoria)) + "</dd></div>" +
          "</dl>" +
          tagsHTML(p) +
          linksHTML(p) +
        "</div>" +
      "</div>" +
      '<div class="detail-body">' +
        '<section class="detail-section reveal"><h2>' + esc(t("detail.about")) + "</h2>" +
          paragraphs.map(function (text) { return "<p>" + esc(text) + "</p>"; }).join("") +
        "</section>" +
        '<section class="detail-section reveal"><h2>' + esc(t("detail.features")) + "</h2>" +
          '<ul class="features">' + features.map(function (feature) {
            return "<li><span class=\"check\">" + icons.check + "</span><span>" + esc(feature) + "</span></li>";
          }).join("") + "</ul>" +
        "</section>" +
      "</div>" +
      '<a class="detail-next reveal" href="#/projeto/' + encodeURIComponent(next.id) + '">' +
        '<span class="next-text"><span class="next-label">' + esc(t("detail.next")) +
          '</span><span class="next-name">' + esc(tx(next.titulo)) + "</span></span>" +
        '<span class="next-side"><span class="next-thumb"><img src="' + esc(next.capa) +
          '" alt="" loading="lazy" decoding="async" width="1200" height="750"></span><span class="icon">' + icons.arrow + "</span></span>" +
      "</a>" +
    "</div>";
  }

  function renderDetail(p) {
    if (currentView === "home") homeScroll = window.scrollY || window.pageYOffset || 0;
    currentView = "detail";
    currentProjectId = p.id;

    if (els.home) els.home.hidden = true;
    if (els.detail) {
      els.detail.hidden = false;
      els.detail.innerHTML = detailHTML(p);
    }
    document.title = tx(p.titulo) + " — " + (CONFIG.marca || "Portfólio");
    closeMenu();
    jumpTo(0);
    observeReveals(els.detail);
    setupDetailVideo();
    playViewEnter(els.detail);
    setupTitleReveals(els.detail);
    queueScrollEffects();
  }

  function renderHome() {
    var cameFromDetail = currentView === "detail";
    currentView = "home";
    currentProjectId = null;

    if (detailVideoObserver) {
      detailVideoObserver.disconnect();
      detailVideoObserver = null;
    }
    if (els.detail) {
      els.detail.hidden = true;
      els.detail.innerHTML = "";
    }
    if (els.home) els.home.hidden = false;
    document.title = (CONFIG.marca || "Portfólio") + " — " + t("site.title");
    closeMenu();

    if (!cameFromDetail) return;
    playViewEnter(els.home);
    setupTitleReveals();
    queueScrollEffects();
    var hash = location.hash;
    if (!hash || hash === "#" || hash === "#/") {
      jumpTo(homeScroll);
    } else {
      scrollToHash(hash);
    }
  }

  function scrollToHash(hash) {
    var id = String(hash || "").replace(/^#/, "");
    if (!id || id === "/") return;
    var target = document.getElementById(id);
    if (target) {
      window.requestAnimationFrame(function () {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  /* ---------------- reveal ---------------- */

  function observeReveals(root) {
    var nodes = $$(".reveal:not(.in)", root || document);
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("in"); });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }

    nodes.forEach(function (node) { revealObserver.observe(node); });
  }

  /* ---------------- titulos com entrada animada ---------------- */

  var titleObserver = null;

  function setupTitleReveals(root) {
    if (prefersReducedMotion()) return;
    if (!("IntersectionObserver" in window)) return;

    var nodes = $$(".section-head h2, .about-grid h2, .contact-card h2, .detail-info > h1", root || document);
    if (!nodes.length) return;

    if (!titleObserver) {
      titleObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            titleObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
    }

    nodes.forEach(function (node) {
      if (node.classList.contains("title-in")) return;
      node.classList.add("title-in");
      titleObserver.observe(node);
    });
  }

  /* ---------------- preview em video nos cards ---------------- */

  var detailVideoObserver = null;

  function setupDetailVideo() {
    if (detailVideoObserver) {
      detailVideoObserver.disconnect();
      detailVideoObserver = null;
    }
    if (!els.detail || !window.matchMedia) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var cover = els.detail.querySelector(".detail-cover.has-video");
    var video = cover && cover.querySelector(".detail-video");
    if (!cover || !video) return;

    video.muted = true;
    video.loop = true;

    function play() {
      var playing = video.play();
      if (playing && typeof playing.catch === "function") {
        playing.catch(function () { cover.classList.remove("is-playing"); });
      }
    }

    function pause() {
      cover.classList.remove("is-playing");
      video.pause();
    }

    if (!("IntersectionObserver" in window)) {
      cover.classList.add("is-playing");
      play();
      return;
    }

    detailVideoObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          cover.classList.add("is-playing");
          play();
        } else {
          pause();
        }
      });
    }, { threshold: 0.45 });

    detailVideoObserver.observe(cover);
  }

  function setupCardVideos() {
    if (!els.grid) return;
    if (!window.matchMedia) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    $$(".card", els.grid).forEach(function (card) {
      var video = card.querySelector(".card-video");
      var cover = card.querySelector(".card-cover");
      if (!video || !cover) return;

      video.muted = true;
      video.loop = true;
      var resetTimer = 0;

      function start() {
        window.clearTimeout(resetTimer);
        cover.classList.add("is-playing");
        var playing = video.play();
        if (playing && typeof playing.catch === "function") {
          playing.catch(function () { cover.classList.remove("is-playing"); });
        }
      }

      function stop() {
        cover.classList.remove("is-playing");
        video.pause();
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          if (!cover.classList.contains("is-playing")) {
            try { video.currentTime = 0; } catch (err) {}
          }
        }, 420);
      }

      video.addEventListener("error", function () {
        cover.classList.remove("is-playing");
      });

      card.addEventListener("mouseenter", start);
      card.addEventListener("mouseleave", stop);
    });
  }

  function setupCardTilt() {
    if (!els.grid || !window.matchMedia) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    $$(".card", els.grid).forEach(function (card) {
      var frame = 0;
      var pointerX = 0;
      var pointerY = 0;

      function update() {
        frame = 0;
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        var x = Math.min(1, Math.max(0, (pointerX - rect.left) / rect.width));
        var y = Math.min(1, Math.max(0, (pointerY - rect.top) / rect.height));

        card.style.setProperty("--rx", ((0.5 - y) * 7).toFixed(2) + "deg");
        card.style.setProperty("--ry", ((x - 0.5) * 9).toFixed(2) + "deg");
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      }

      function move(event) {
        pointerX = event.clientX;
        pointerY = event.clientY;
        card.classList.add("is-tilting");
        if (!frame) frame = window.requestAnimationFrame(update);
      }

      function leave() {
        if (frame) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--mx", "50%");
        card.style.setProperty("--my", "50%");
      }

      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", leave);
    });
  }

  /* ---------------- menu / idioma ---------------- */

  function closeMenu() {
    if (!els.header) return;
    els.header.classList.remove("nav-open");
    updateMenuLabel();
  }
  function bindEvents() {
    window.addEventListener("hashchange", route);

    window.addEventListener("scroll", function () {
      if (els.header) els.header.classList.toggle("scrolled", window.scrollY > 8);
      queueScrollEffects();
    }, { passive: true });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) closeMenu();
      queueScrollEffects();
    }, { passive: true });

    if (els.menuToggle) {
      els.menuToggle.addEventListener("click", function () {
        var open = els.header.classList.toggle("nav-open");
        updateMenuLabel();
        if (open) els.menuToggle.focus();
      });
    }

    if (els.nav) {
      els.nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) closeMenu();
      });
    }

    document.addEventListener("click", function (event) {
      if (!els.header || !els.header.classList.contains("nav-open")) return;
      if (els.header.contains(event.target)) return;
      closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    $$(".lang-switch button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        if (lang === state.lang) return;
        state.lang = lang;
        saveLang();
        refreshAll();
      });
    });

    if (els.filters) {
      els.filters.addEventListener("click", function (event) {
        var button = event.target.closest("[data-cat]");
        if (!button) return;
        state.cat = button.getAttribute("data-cat");
        renderCategories();
        renderProjects();
      });
    }

    if (els.search) {
      els.search.addEventListener("input", function () {
        state.q = els.search.value;
        renderProjects();
      });
    }
  }

  function refreshAll() {
    applyStatic();
    applyConfig();
    renderHeroStack();
    renderCategories();
    renderProjects();

    var project = currentProjectId ? PROJECTS.filter(function (p) { return p.id === currentProjectId; })[0] : null;
    if (currentView === "detail" && project) {
      els.detail.innerHTML = detailHTML(project);
      document.title = tx(project.titulo) + " — " + (CONFIG.marca || "Portfólio");
      observeReveals(els.detail);
      setupDetailVideo();
      setupTitleReveals(els.detail);
      queueScrollEffects();
    } else {
      document.title = (CONFIG.marca || "Portfólio") + " — " + t("site.title");
    }
  }

  function route() {
    var project = projectFromHash();
    if (project) renderDetail(project);
    else renderHome();
  }

  /* ---------------- init ---------------- */

  injectIcons();
  applyStatic();
  applyConfig();
  renderHeroStack();
  renderCategories();
  renderProjects();
  bindEvents();
  setupTitleReveals();
  queueScrollEffects();

  if (location.hash) {
    route();
    if (!projectFromHash()) {
      window.requestAnimationFrame(function () { scrollToHash(location.hash); });
    }
  } else {
    document.title = (CONFIG.marca || "Portfólio") + " — " + t("site.title");
  }
})();
