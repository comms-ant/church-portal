/* ==================================================================
   A NEW THING LONDON · PORTAL — SITE SCRIPT
   Builds the header, footer, search and every page from
   assets/content.js. To change words or links, edit content.js;
   you shouldn't need to touch this file.
   ================================================================== */
(function () {
  "use strict";

  const P = window.PORTAL;
  const main = document.getElementById("main");

  if (!P) {
    if (main) {
      main.innerHTML =
        '<div class="container" style="padding:56px 16px"><h1>Something isn’t right</h1>' +
        '<p style="margin-top:12px">The portal couldn’t read <code>assets/content.js</code>. ' +
        "That usually means a missing comma or quote mark in the last edit.</p></div>";
    }
    return;
  }

  /* ---------------- Setup ---------------- */
  const PAGE = document.body.dataset.page || "home";
  const ORDER = ["directory", "prayer", "guides", "serve", "book", "safeguarding"];
  const FILE = {
    home: "index.html",
    directory: "directory.html",
    prayer: "prayer.html",
    guides: "guides.html",
    serve: "serve.html",
    book: "book.html",
    safeguarding: "safeguarding.html",
  };
  const site = P.site || {};
  const pages = P.pages || {};
  const LIVE = ORDER.filter((k) => pages[k]);

  /* ---------------- Helpers ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const SWOOSH = '<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 10 C 50 3, 120 2, 197 7"/></svg>';
  // *word* = underline swoosh, **words** = purple
  const fmt = (s) =>
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>')
      .replace(/\*(.+?)\*/g, '<span class="swoosh">$1' + SWOOSH + "</span>");
  const isExternal = (url) => /^https?:\/\//i.test(url || "");
  const mail = (e) => (!e ? "" : /^mailto:/i.test(e) ? e : "mailto:" + e);
  const tel = (p) => String(p || "").replace(/[^\d+]/g, "");
  const initials = (name) =>
    esc(String(name || "?").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase());
  const norm = (s) =>
    String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

  // Link attributes. Empty links get a "coming soon" message instead of going nowhere.
  function href(url) {
    if (!url || url === "#") return 'href="#" data-missing';
    if (isExternal(url)) return 'href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"';
    return 'href="' + esc(url) + '"';
  }
  const newTab = (url) => (isExternal(url) ? '<span class="sr-only"> (opens in a new tab)</span>' : "");

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function dateParts(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || "").trim());
    if (!m) return { mon: "", day: String(s || ""), full: String(s || "") };
    const mon = MONTHS[+m[2] - 1] || "";
    const day = String(+m[3]);
    return { mon: mon, day: day, full: day + " " + mon + " " + m[1] };
  }

  /* ---------------- Icons ---------------- */
  const ICONS = {
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    sunrise: '<path d="M12 2v5M4.9 9.4l1.4 1.4M19.1 9.4l-1.4 1.4M2 17h2M20 17h2M22 21H2M17 17a5 5 0 0 0-10 0"/><path d="m9 5 3-3 3 3"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    coffee: '<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M7 2v3M11 2v3M15 2v3"/>',
    shield: '<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M7 17 17 7M8 7h9v9"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar: '<rect x="3" y="4.5" width="18" height="17" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10 6-3.5v11L16 14"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    heart: '<path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  };
  const icon = (n) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    (ICONS[n] || ICONS.star) + "</svg>";

  const SOCIAL = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.5 7.2a3 3 0 0 0-2.1-2.1C18.5 4.6 12 4.6 12 4.6s-6.5 0-8.4.5A3 3 0 0 0 1.5 7.2 31 31 0 0 0 1 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.4.5 8.4.5s6.5 0 8.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23 12a31 31 0 0 0-.5-4.8zM9.8 15.1V8.9L15.2 12z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.3 6.3 0 1 0 5.3 6.2V8.6a7.9 7.9 0 0 0 4.6 1.5V6.8a4.6 4.6 0 0 1-4.6-4.6z"/></svg>',
  };

  /* ---------------- Logo ---------------- */
  const words = String(site.shortName || "N").trim().split(/\s+/);
  const LOGO_LETTER = (words[1] || words[0] || "N")[0].toUpperCase();
  const logo = (size) =>
    site.logo
      ? '<img src="' + esc(site.logo) + '" alt="" width="' + size + '" height="' + size + '" data-logo>'
      : '<span class="logo-mark" aria-hidden="true">' + esc(LOGO_LETTER) + "</span>";
  function fixLogos() {
    $$("img[data-logo]").forEach((img) => {
      const swap = () => {
        const s = document.createElement("span");
        s.className = "logo-mark";
        s.setAttribute("aria-hidden", "true");
        s.textContent = LOGO_LETTER;
        img.replaceWith(s);
      };
      if (img.complete && img.naturalWidth === 0) swap();
      else img.addEventListener("error", swap, { once: true });
    });
  }

  /* ---------------- Header & footer ---------------- */
  function headerHTML() {
    const current = (k) => (k === PAGE ? ' aria-current="page"' : "");
    const links = LIVE.map((k) => '<a class="nav-link" href="' + FILE[k] + '"' + current(k) + ">" + esc(pages[k].nav) + "</a>").join("");
    const menuItems = [["home", { nav: "Portal home", icon: "home", color: "brand" }]]
      .concat(LIVE.map((k) => [k, pages[k]]))
      .map(([k, p]) =>
        '<a class="mm-link c-' + esc(p.color) + '" href="' + FILE[k] + '"' + current(k) + '><span class="icon-badge">' + icon(p.icon) + "</span>" + esc(p.nav) + "</a>")
      .join("");
    return (
      (site.sampleContent ? '<div class="sample-bar" role="note">' + esc(site.sampleText || "Preview with sample content.") + "</div>" : "") +
      '<header class="site-header"><div class="container">' +
      '<nav class="nav" aria-label="Main">' +
      '<a class="brand" href="index.html">' + logo(36) + "<span>" + esc(site.shortName) + " <small>" + esc(site.portalName) + "</small></span></a>" +
      '<div class="nav-links">' + links + "</div>" +
      '<div class="nav-actions">' +
      '<button class="search-btn" type="button" data-open-search aria-label="Search the portal">' + icon("search") + "<span>Search</span><kbd>/</kbd></button>" +
      '<button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Menu">' + icon("menu") + "</button>" +
      "</div></nav>" +
      '<div class="mobile-menu" id="mobile-menu" hidden>' + menuItems + "</div>" +
      "</div></header>"
    );
  }

  function footerHTML() {
    const pageLinks = [["home", "Portal home"]]
      .concat(LIVE.map((k) => [k, pages[k].nav]))
      .map(([k, l]) => '<li><a href="' + FILE[k] + '">' + esc(l) + "</a></li>")
      .join("");
    const quick = (P.quickActions || []).map((q) => "<li><a " + href(q.url) + ">" + esc(q.label) + newTab(q.url) + "</a></li>").join("");
    const hover = ["coral", "sun", "sky", "mint"];
    const socials = (P.socials || [])
      .map((s, i) => '<a class="social c-' + hover[i % hover.length] + '" ' + href(s.url) + ' aria-label="' + esc(s.name) + '">' + (SOCIAL[String(s.name || "").toLowerCase()] || icon("external")) + "</a>")
      .join("");
    return (
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid"><div>' +
      '<a class="brand" href="index.html">' + logo(46) + "<span>" + esc(site.name) + "</span></a>" +
      '<p class="about">' + esc(site.about) + "</p>" +
      (socials ? '<div class="socials">' + socials + "</div>" : "") +
      "</div>" +
      '<div class="footer-col"><h3>The portal</h3><ul>' + pageLinks + "</ul></div>" +
      '<div class="footer-col"><h3>Quick actions</h3><ul>' + quick + "</ul></div>" +
      "</div>" +
      '<div class="footer-bottom">' +
      '<span class="private">' + icon("lock") + esc(site.privateNote) + "</span>" +
      (site.sunday ? "<a " + href(site.sunday.url) + ">" + esc(site.sunday.text) + newTab(site.sunday.url) + "</a>" : "") +
      "</div></div></footer>"
    );
  }

  function bandHTML() {
    const n = P.newsletter;
    if (!n) return "";
    return (
      '<section class="section" aria-labelledby="nl-title"><div class="container"><div class="band reveal">' +
      '<span class="deco d1" aria-hidden="true"></span><span class="deco d2" aria-hidden="true"></span><span class="deco d3" aria-hidden="true"></span>' +
      '<p class="eyebrow">' + esc(n.eyebrow) + "</p>" +
      '<h2 id="nl-title">' + fmt(n.title) + "</h2>" +
      "<p>" + esc(n.text) + "</p>" +
      '<a class="btn" ' + href(n.url) + ">" + icon("mail") + esc(n.button) + newTab(n.url) + "</a>" +
      "</div></div></section>"
    );
  }

  /* ---------------- Search ---------------- */
  let INDEX = [];
  let SUGGESTED = [];

  function buildIndex() {
    const out = [];
    const add = (o) => {
      o.hay = " " + norm([o.title, o.desc, o.kind].concat(o.keywords || []).join(" ")) + " ";
      o.nt = norm(o.title);
      out.push(o);
    };
    LIVE.forEach((k) => {
      const p = pages[k];
      add({ title: p.nav, desc: p.tile, url: FILE[k], kind: "Page", icon: p.icon, color: p.color, keywords: p.keywords, boost: 2 });
    });
    (P.quickActions || []).forEach((q) =>
      add({ title: q.label, desc: q.desc, url: q.url, kind: "Quick action", emoji: q.emoji, color: q.color, keywords: q.keywords, boost: 1 }));

    const d = pages.directory;
    if (d) {
      (d.people || []).forEach((p) =>
        add({ title: p.name, desc: p.role + " · " + p.team, url: "directory.html?q=" + encodeURIComponent(p.name), kind: "Person", icon: "user", color: d.color, keywords: [p.about] }));
      ((d.ask && d.ask.items) || []).forEach((a) =>
        add({ title: a.question, desc: "Ask: " + a.who, url: a.url || "directory.html#ask", kind: "Who to ask", icon: "info", color: d.color }));
    }
    const pr = pages.prayer;
    if (pr) {
      if (pr.folder) add({ title: pr.folder.title, desc: pr.folder.text, url: pr.folder.url || "prayer.html#folder", kind: "Prayer", icon: "folder", color: pr.color, keywords: ["drive", "google", "notes", "rise and shine"] });
      if (pr.meeting) add({ title: "Rise & Shine prayer meeting", desc: (pr.meeting.details || []).map((x) => x.text).join(" · "), url: "prayer.html", kind: "Prayer", icon: "video", color: pr.color, keywords: ["zoom", "call", "meeting", "times", "when"] });
      if (pr.request) add({ title: pr.request.button, desc: pr.request.text, url: "prayer.html#request", kind: "Prayer", icon: "heart", color: pr.color, keywords: ["prayer request", "pray for me"] });
      (pr.notes || []).forEach((n) =>
        add({ title: n.title, desc: dateParts(n.date).full + " · " + n.summary, url: n.url || "prayer.html#notes", kind: "Prayer notes", icon: "file", color: pr.color, keywords: ["notes", "rise and shine"] }));
    }
    const g = pages.guides;
    if (g) (g.items || []).forEach((it) =>
      add({ title: it.title, desc: it.summary, url: "guides.html#" + it.id, kind: "Guide", emoji: it.emoji, color: g.color, keywords: [it.category, (it.steps || []).join(" ")] }));
    const s = pages.serve;
    if (s) (s.teams || []).forEach((t) =>
      add({ title: t.name, desc: t.text, url: "serve.html#" + t.id, kind: "Serve team", emoji: t.emoji, color: t.color, keywords: ["serve", "volunteer", t.lead, t.dbs ? "dbs" : ""] }));
    const b = pages.book;
    if (b) (b.options || []).forEach((o) =>
      add({ title: o.title, desc: "With " + o.with + " · " + o.length, url: "book.html#" + o.id, kind: "Book a 1:1", emoji: o.emoji, color: o.color, keywords: ["book", "one to one", "121", "one2one"] }));
    const sg = pages.safeguarding;
    if (sg) {
      (sg.actions || []).forEach((a) =>
        add({ title: a.label, desc: a.text, url: "safeguarding.html#" + a.id, kind: "Safeguarding", emoji: a.emoji, color: "ink", keywords: ["safeguarding"] }));
      if (sg.dbs) add({ title: sg.dbs.title, desc: sg.dbs.text, url: "safeguarding.html#dbs", kind: "Safeguarding", icon: "shield", color: "ink", keywords: ["dbs", "criminal record", "check", "disclosure"] });
      if (sg.steps) add({ title: "If you're worried about someone", desc: sg.stepsTitle, url: "safeguarding.html#steps", kind: "Safeguarding", icon: "alert", color: "ink", keywords: ["concern", "worried", "abuse", "disclosure"] });
      if (sg.helplines) add({ title: sg.helplinesTitle || "Helplines", desc: sg.helplines.map((h) => h.name).join(" · "), url: "safeguarding.html#helplines", kind: "Safeguarding", icon: "phone", color: "ink", keywords: ["helpline", "nspcc", "childline", "999", "emergency"] });
    }
    return out;
  }

  function search(q) {
    const terms = norm(q).split(" ").filter(Boolean);
    if (!terms.length) return [];
    const res = [];
    INDEX.forEach((it) => {
      let score = it.boost || 0;
      for (const t of terms) {
        if (!it.hay.includes(t)) return;
        if (it.nt.startsWith(t)) score += 8;
        else if ((" " + it.nt).includes(" " + t)) score += 6;
        else if (it.nt.includes(t)) score += 4;
        else if (it.hay.includes(" " + t)) score += 2;
        else score += 1;
      }
      res.push([score, it]);
    });
    return res.sort((a, b) => b[0] - a[0]).slice(0, 8).map((x) => x[1]);
  }

  function resultHTML(it, i, pid) {
    const badge = it.emoji ? esc(it.emoji) : icon(it.icon);
    return (
      '<a class="result c-' + esc(it.color || "brand") + '" role="option" id="' + pid + "-" + i + '" ' + href(it.url) + ">" +
      '<span class="ri" aria-hidden="true">' + badge + "</span>" +
      '<span class="rtext"><span class="rt">' + esc(it.title) + '</span><span class="rd">' + esc(it.desc || "") + "</span></span>" +
      '<span class="rk">' + esc(it.kind) + "</span>" + newTab(it.url) + "</a>"
    );
  }

  function attachSearch(input, panel, opts) {
    opts = opts || {};
    let active = -1;
    const results = () => $$(".result", panel);
    const setActive = (i) => {
      const els = results();
      els.forEach((e) => e.classList.remove("is-active"));
      active = els.length ? (i + els.length) % els.length : -1;
      if (active >= 0) {
        els[active].classList.add("is-active");
        input.setAttribute("aria-activedescendant", els[active].id);
        els[active].scrollIntoView({ block: "nearest" });
      } else input.removeAttribute("aria-activedescendant");
    };
    const close = () => {
      if (opts.alwaysOpen) return;
      panel.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      active = -1;
    };
    const draw = () => {
      const q = input.value.trim();
      if (!q && !opts.showSuggestions) return close();
      const list = q ? search(q) : SUGGESTED;
      panel.innerHTML = list.length
        ? (q ? "" : '<p class="panel-label">Quick actions</p>') + list.map((it, i) => resultHTML(it, i, panel.id)).join("")
        : '<p class="no-results">No matches for “' + esc(q) + '”. Try another word, or see <a href="directory.html#ask">who to ask</a>.</p>';
      panel.hidden = false;
      input.setAttribute("aria-expanded", "true");
      input.removeAttribute("aria-activedescendant");
      active = -1;
    };
    input.addEventListener("input", draw);
    input.addEventListener("focus", () => { if (input.value.trim() || opts.showSuggestions) draw(); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); if (panel.hidden) draw(); setActive(active + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
      else if (e.key === "Enter") {
        const t = results()[active >= 0 ? active : 0];
        if (t) { e.preventDefault(); t.click(); }
      } else if (e.key === "Escape") {
        if (opts.onEscape) opts.onEscape();
        else close();
      }
    });
    if (!opts.alwaysOpen) {
      document.addEventListener("click", (e) => {
        if (!panel.contains(e.target) && e.target !== input && !e.target.closest("[data-try]")) close();
      });
    }
    return { draw: draw, close: close };
  }

  function overlayHTML() {
    return (
      '<div class="search-overlay" id="search-overlay" hidden>' +
      '<div class="search-dialog" role="dialog" aria-modal="true" aria-label="Search the portal">' +
      '<div class="searchbox"><div class="searchbox__field">' + icon("search") +
      '<input id="overlay-search" type="search" placeholder="' + esc((P.home && P.home.searchPlaceholder) || "Search the portal…") +
      '" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="overlay-results" aria-autocomplete="list" aria-label="Search the portal"></div>' +
      '<button class="icon-btn" type="button" data-close-search aria-label="Close search">' + icon("close") + "</button></div>" +
      '<div class="search-panel" id="overlay-results" role="listbox" aria-label="Search results"></div>' +
      '<p class="search-hint">↑ ↓ to move · Enter to open · Esc to close</p>' +
      "</div></div>"
    );
  }

  let overlaySearch = null;
  let lastFocus = null;
  function openOverlay() {
    const ov = $("#search-overlay");
    if (!ov || !overlaySearch) return;
    lastFocus = document.activeElement;
    ov.hidden = false;
    document.documentElement.style.overflow = "hidden";
    const inp = $("#overlay-search");
    overlaySearch.draw();
    inp.focus();
    inp.select();
  }
  function closeOverlay() {
    const ov = $("#search-overlay");
    if (!ov || ov.hidden) return;
    ov.hidden = true;
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function setupOverlay() {
    const ov = $("#search-overlay");
    const inp = $("#overlay-search");
    const closeBtn = $("[data-close-search]");
    overlaySearch = attachSearch(inp, $("#overlay-results"), { showSuggestions: true, alwaysOpen: true, onEscape: closeOverlay });
    ov.addEventListener("click", (e) => { if (e.target === ov) closeOverlay(); });
    closeBtn.addEventListener("click", closeOverlay);
    ov.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      e.preventDefault();
      (document.activeElement === inp ? closeBtn : inp).focus();
    });
    $$("[data-open-search]").forEach((b) => b.addEventListener("click", () => { closeMenu(); openOverlay(); }));
  }

  /* ---------------- Menu, toast, reveal, anchors ---------------- */
  function setIcon(btn, name) { btn.innerHTML = icon(name); }
  function closeMenu() {
    const btn = $(".menu-btn");
    const menu = $("#mobile-menu");
    if (!btn || !menu || menu.hidden) return;
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    setIcon(btn, "menu");
  }
  function setupMenu() {
    const btn = $(".menu-btn");
    const menu = $("#mobile-menu");
    if (!btn || !menu) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const opening = menu.hidden;
      menu.hidden = !opening;
      btn.setAttribute("aria-expanded", String(opening));
      setIcon(btn, opening ? "close" : "menu");
    });
    document.addEventListener("click", (e) => {
      if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) closeMenu();
    });
    const wide = window.matchMedia("(min-width: 1120px)");
    if (wide.addEventListener) wide.addEventListener("change", closeMenu);
  }

  let toastTimer = null;
  function toast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
  }

  let io = null;
  function reveal() {
    const els = $$(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-visible")); return; }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    }
    els.forEach((el) => io.observe(el));
  }

  function openHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id || id === "main") return;
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("is-visible");
    const wrap = el.closest(".reveal");
    if (wrap) wrap.classList.add("is-visible");
    if (el.tagName === "DETAILS") el.open = true;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" }));
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
  }

  function setupLinks() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || a.classList.contains("skip")) return;
      if (a.closest("#search-overlay")) setTimeout(closeOverlay, 0);
      if (a.hasAttribute("data-missing")) {
        e.preventDefault();
        toast("This link hasn’t been added yet.");
        return;
      }
      if (a.target || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const url = new URL(a.getAttribute("href"), location.href);
      if (url.origin === location.origin && url.pathname === location.pathname && url.search === location.search && url.hash) {
        e.preventDefault();
        closeMenu();
        history.pushState(null, "", url.hash);
        openHash();
      }
    });
    window.addEventListener("hashchange", openHash);
  }

  function globalKeys(e) {
    const el = document.activeElement;
    const typing = el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable);
    const isK = (e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K");
    if (isK || (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) {
      e.preventDefault();
      const hs = $("#home-search");
      if (hs && !isK) {
        const r = hs.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= window.innerHeight) { hs.focus(); return; }
      }
      openOverlay();
    } else if (e.key === "Escape") {
      closeOverlay();
      closeMenu();
    }
  }

  /* ---------------- Shared page pieces ---------------- */
  function heroHTML(k, o) {
    o = o || {};
    const p = pages[k];
    return (
      '<section class="page-hero dot-grid c-' + esc(p.color) + '">' +
      '<div class="blob" aria-hidden="true"></div>' +
      '<div class="container">' + (o.top || "") +
      '<nav class="crumbs reveal" aria-label="Breadcrumb"><a href="index.html">' + icon("home") + 'Portal</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(p.nav) + "</span></nav>" +
      '<div class="page-hero__grid"><div>' +
      '<span class="icon-badge lg reveal" style="--d:40ms">' + icon(p.icon) + "</span>" +
      '<h1 class="reveal" style="--d:80ms">' + fmt(p.title) + "</h1>" +
      '<p class="lead reveal" style="--d:140ms">' + esc(p.intro) + "</p>" +
      (o.actions ? '<div class="actions reveal" style="--d:200ms">' + o.actions + "</div>" : "") +
      "</div>" +
      (o.side ? '<div class="reveal" style="--d:160ms">' + o.side + "</div>" : "") +
      "</div></div></section>"
    );
  }

  function moreHTML() {
    const others = LIVE.filter((k) => k !== PAGE);
    return (
      '<section class="section more-section" aria-labelledby="more-title"><div class="container">' +
      '<div class="section-head reveal"><p class="eyebrow">Keep exploring</p><h2 class="h3" id="more-title">More in the portal</h2></div>' +
      '<div class="more">' +
      others.map((k, i) =>
        '<div class="reveal" style="--d:' + i * 60 + 'ms"><a class="c-' + esc(pages[k].color) + '" href="' + FILE[k] + '"><span class="icon-badge">' + icon(pages[k].icon) + "</span>" + esc(pages[k].nav) + "</a></div>").join("") +
      "</div></div></section>"
    );
  }

  const howMini = (steps) =>
    '<ol class="how-mini">' +
    (steps || []).map((s, i) => '<li><span class="num">' + (i + 1) + '</span><div><strong>' + esc(s.title) + '</strong><span class="t">' + esc(s.text) + "</span></div></li>").join("") +
    "</ol>";

  const sectionHead = (eyebrow, title, intro, id) =>
    '<div class="section-head reveal">' +
    (eyebrow ? '<p class="eyebrow">' + esc(eyebrow) + "</p>" : "") +
    '<h2 class="h2"' + (id ? ' id="' + id + '"' : "") + ">" + fmt(title) + "</h2>" +
    (intro ? "<p>" + esc(intro) + "</p>" : "") +
    "</div>";

  function filterChips(values, attr, label) {
    return (
      '<div class="chips" role="group" aria-label="' + esc(label) + '">' +
      ["All"].concat(values).map((v, i) =>
        '<button class="chip" type="button" data-' + attr + '="' + (i ? esc(v) : "") + '" aria-pressed="' + (i === 0) + '">' + esc(v) + "</button>").join("") +
      "</div>"
    );
  }

  /* ================= PAGES ================= */

  function renderHome() {
    const h = P.home || {};
    const qa = (P.quickActions || [])
      .map((q) =>
        '<a class="qa-btn c-' + esc(q.color) + '" ' + href(q.url) + '><span class="qe" aria-hidden="true">' + esc(q.emoji) + "</span><span>" + esc(q.label) + newTab(q.url) +
        '</span><span class="arrow">' + icon(isExternal(q.url) ? "external" : "arrow") + "</span></a>")
      .join("");
    const st = h.stickers || [];
    const tries = (h.searchExamples || []).map((t) => '<button class="chip" type="button" data-try="' + esc(t) + '">' + esc(t) + "</button>").join("");
    const notices = (P.notices || [])
      .map((n, i) => {
        const inner =
          '<span class="notice-label">' + icon("bell") + esc(n.label) + "</span>" +
          '<span class="notice-text"><strong>' + esc(n.title) + "</strong><span>" + esc(n.text) + "</span></span>";
        return (
          '<div class="reveal" style="--d:' + i * 80 + 'ms">' +
          (n.url ? '<a class="notice" ' + href(n.url) + ">" + inner + '<span class="notice-go">' + icon("arrow") + "</span></a>" : '<div class="notice">' + inner + "</div>") +
          "</div>"
        );
      })
      .join("");

    main.innerHTML =
      '<section class="hero dot-grid"><div class="container hero-grid"><div>' +
      '<span class="eyebrow-pill reveal"><span class="dot"></span>' + esc(h.badge) + "</span>" +
      '<h1 class="display reveal" style="--d:60ms">' + fmt(h.title) + "</h1>" +
      '<p class="lead reveal" style="--d:120ms">' + esc(h.intro) + "</p>" +
      '<div class="searchbox reveal" style="--d:180ms"><div class="searchbox__field">' + icon("search") +
      '<input id="home-search" type="search" placeholder="' + esc(h.searchPlaceholder) + '" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="home-results" aria-autocomplete="list" aria-label="Search the portal"><kbd>/</kbd></div>' +
      '<div class="search-panel" id="home-results" role="listbox" aria-label="Search results" hidden></div></div>' +
      (tries ? '<div class="try reveal" style="--d:240ms"><span>Try:</span>' + tries + "</div>" : "") +
      "</div>" +
      '<div class="hero-side reveal" style="--d:200ms">' +
      '<div class="blob" aria-hidden="true"></div><div class="sun-dot" aria-hidden="true"></div>' +
      '<div class="qa-card"><p class="eyebrow">Quick actions</p><h2>' + esc(h.quickTitle || "Do it now") + '</h2><div class="qa-list">' + qa + "</div></div>" +
      (st[0] ? '<span class="sticker s1" aria-hidden="true">' + esc(st[0]) + "</span>" : "") +
      (st[1] ? '<span class="sticker s2" aria-hidden="true">' + esc(st[1]) + "</span>" : "") +
      "</div></div></section>" +
      (notices ? '<section aria-label="Notices"><div class="container"><div class="notices">' + notices + "</div></div></section>" : "") +
      '<section class="section" aria-labelledby="tiles-title"><div class="container">' +
      '<div class="section-head center reveal"><p class="eyebrow">' + esc(h.tilesEyebrow) + '</p><h2 class="h2" id="tiles-title">' + fmt(h.tilesTitle) + "</h2><p>" + esc(h.tilesIntro) + "</p></div>" +
      '<div class="tiles">' +
      LIVE.map((k, i) => {
        const p = pages[k];
        return (
          '<div class="reveal" style="--d:' + (i % 3) * 80 + 'ms"><a class="tile c-' + esc(p.color) + '" href="' + FILE[k] + '">' +
          (p.sticker ? '<span class="sticker-tag">' + esc(p.sticker) + "</span>" : "") +
          '<span class="icon-badge">' + icon(p.icon) + "</span><h3>" + esc(p.nav) + "</h3><p>" + esc(p.tile) + "</p>" +
          '<span class="go">Open <span>' + icon("arrow") + "</span></span></a></div>"
        );
      }).join("") +
      "</div></div></section>";

    const inp = $("#home-search");
    const hs = attachSearch(inp, $("#home-results"), { showSuggestions: true });
    $$("[data-try]", main).forEach((b) =>
      b.addEventListener("click", () => { inp.value = b.dataset.try; inp.focus(); hs.draw(); }));
  }

  function renderDirectory() {
    const d = pages.directory;
    const people = d.people || [];
    const teams = Array.from(new Set(people.map((p) => p.team).filter(Boolean)));
    const palette = ["mint", "brand", "sky", "coral", "sun", "pink"];
    const teamColor = {};
    teams.forEach((t, i) => { teamColor[t] = palette[i % palette.length]; });
    const ask = d.ask;

    const side = d.privacy
      ? '<div class="info-card note-card c-mint">' + icon("lock") + "<div><h2 class=\"side-title\">" + esc(d.privacy.title) + '</h2><p class="muted">' + esc(d.privacy.text) + "</p></div></div>"
      : "";
    const actions = ask ? '<a class="btn btn-fill" href="#ask">' + icon("info") + esc(ask.title) + "</a>" : "";

    main.innerHTML =
      heroHTML("directory", { side: side, actions: actions }) +
      '<section class="section tight-top" aria-label="People"><div class="container">' +
      '<div class="toolbar reveal"><label class="filter-input">' + icon("search") +
      '<span class="sr-only">Search the directory</span><input type="search" id="dir-q" placeholder="Search by name, role or team" autocomplete="off"></label>' +
      filterChips(teams, "team", "Filter by team") + "</div>" +
      '<p class="count" id="dir-count" aria-live="polite"></p>' +
      '<div class="people" id="people"></div>' +
      '<div class="empty" id="dir-empty" hidden><strong>No one found</strong>Try a different name or team, or <a href="#ask">see who to ask</a>.</div>' +
      "</div></section>" +
      (ask
        ? '<section class="section" id="ask" aria-labelledby="ask-title"><div class="container">' +
          sectionHead(ask.eyebrow, ask.title, ask.intro, "ask-title") +
          '<div class="ask">' +
          (ask.items || []).map((a, i) =>
            '<div class="reveal" style="--d:' + (i % 2) * 70 + 'ms"><a class="ask-item c-mint" ' + href(a.url) + '><span class="q"><strong>' + esc(a.question) + "</strong><span>" + esc(a.who) + "</span></span>" +
            '<span class="go"><span>' + icon(isExternal(a.url) ? "external" : "arrow") + "</span></span>" + newTab(a.url) + "</a></div>").join("") +
          "</div></div></section>"
        : "") +
      moreHTML();

    const qEl = $("#dir-q");
    const grid = $("#people");
    const count = $("#dir-count");
    const empty = $("#dir-empty");
    let team = "";

    const personHTML = (p) => {
      const av = p.photo ? '<img src="' + esc(p.photo) + '" alt="">' : initials(p.name);
      return (
        '<article class="person c-' + (teamColor[p.team] || "mint") + '">' +
        '<div class="person-top"><span class="avatar" aria-hidden="true">' + av + "</span><div><h3>" + esc(p.name) + '</h3><p class="role">' + esc(p.role) + "</p></div></div>" +
        (p.about ? '<p class="about">' + esc(p.about) + "</p>" : "") +
        (p.team ? '<span class="tag">' + esc(p.team) + "</span>" : "") +
        '<div class="person-actions"><a class="btn btn-sm" ' + href(mail(p.email)) + ">" + icon("mail") + 'Email<span class="sr-only"> ' + esc(p.name) + "</span></a>" +
        (p.book ? '<a class="btn btn-sm btn-fill" href="book.html">' + icon("calendar") + "Book a 1:1</a>" : "") +
        "</div></article>"
      );
    };
    const apply = () => {
      const q = norm(qEl.value);
      const list = people.filter((p) => (!team || p.team === team) && (!q || norm([p.name, p.role, p.team, p.about].join(" ")).includes(q)));
      grid.innerHTML = list.map(personHTML).join("");
      empty.hidden = list.length > 0;
      count.textContent =
        list.length + " " + (list.length === 1 ? "person" : "people") + (team ? " in " + team : "") + (q ? " matching “" + qEl.value.trim() + "”" : "");
    };
    qEl.addEventListener("input", apply);
    $$("[data-team]", main).forEach((b) =>
      b.addEventListener("click", () => {
        team = b.dataset.team;
        $$("[data-team]", main).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        apply();
      }));
    const q = new URLSearchParams(location.search).get("q");
    if (q) qEl.value = q;
    apply();
  }

  function renderPrayer() {
    const p = pages.prayer;
    const m = p.meeting || {};
    const f = p.folder;
    const r = p.request;
    const side =
      '<div class="info-card c-brand"><p class="eyebrow">Next gathering</p><h2 class="side-title">' + esc(m.title) + "</h2>" +
      '<ul class="info-list">' + (m.details || []).map((d) => "<li>" + icon(d.icon) + esc(d.text) + "</li>").join("") + "</ul>" +
      '<a class="btn btn-fill" ' + href(m.url) + ">" + icon("video") + esc(m.button) + newTab(m.url) + "</a></div>";
    const actions =
      (f ? '<a class="btn btn-cta" ' + href(f.url) + ">" + esc(f.button) + newTab(f.url) + '<span class="ball">' + icon("arrow") + "</span></a>" : "") +
      (r ? '<a class="btn btn-ghost" href="#request">' + icon("heart") + esc(r.button) + "</a>" : "");

    main.innerHTML =
      heroHTML("prayer", { side: side, actions: actions }) +
      '<section class="section tight-top" aria-label="Notes folder and prayer requests"><div class="container"><div class="split">' +
      (f
        ? '<div class="reveal"><div class="feature c-brand" id="folder">' +
          '<span class="ring r1" aria-hidden="true"></span><span class="ring r2" aria-hidden="true"></span>' +
          '<span class="icon-badge">' + icon("folder") + "</span><h3>" + esc(f.title) + "</h3><p>" + esc(f.text) + "</p>" +
          '<span class="lock">' + icon("lock") + esc(f.lockNote) + "</span>" +
          '<a class="btn" ' + href(f.url) + ">" + icon("external") + esc(f.button) + newTab(f.url) + "</a></div></div>"
        : "") +
      (r
        ? '<div class="reveal" style="--d:100ms"><div class="feature c-sun" id="request">' +
          '<span class="ring r1" aria-hidden="true"></span>' +
          '<span class="icon-badge">' + icon("heart") + "</span><h3>" + esc(r.title) + "</h3><p>" + esc(r.text) + "</p>" +
          '<a class="btn btn-ink" ' + href(r.url) + ">" + icon("heart") + esc(r.button) + newTab(r.url) + "</a></div></div>"
        : "") +
      "</div></div></section>" +
      ((p.notes || []).length
        ? '<section class="section" id="notes" aria-labelledby="notes-title"><div class="container">' +
          sectionHead(p.notesEyebrow, p.notesTitle, "", "notes-title") +
          '<div class="notes">' +
          p.notes.map((n, i) => {
            const dt = dateParts(n.date);
            return (
              '<div class="reveal" style="--d:' + (i % 2) * 70 + 'ms"><a class="note c-brand" ' + href(n.url) + ">" +
              '<span class="date-chip" aria-hidden="true"><b>' + esc(dt.mon) + "</b><span>" + esc(dt.day) + "</span></span>" +
              '<span class="nt"><strong>' + esc(n.title) + '</strong><span><span class="sr-only">' + esc(dt.full) + ". </span>" + esc(n.summary) + "</span></span>" +
              '<span class="go"><span>' + icon("arrow") + "</span></span>" + newTab(n.url) + "</a></div>"
            );
          }).join("") +
          "</div>" +
          (f ? '<p class="small-note reveal">' + icon("folder") + '<span>Older notes are in the <a class="text-link" ' + href(f.url) + ">shared folder" + newTab(f.url) + "</a>.</span></p>" : "") +
          "</div></section>"
        : "") +
      (p.focus
        ? '<section class="section tight-top" aria-label="' + esc(p.focus.label) + '"><div class="container"><div class="verse reveal">' +
          '<p class="eyebrow">' + esc(p.focus.label) + "</p><blockquote>“" + esc(p.focus.verse) + "”</blockquote><cite>" + esc(p.focus.ref) + "</cite></div></div></section>"
        : "") +
      moreHTML();
  }

  function renderGuides() {
    const g = pages.guides;
    const items = g.items || [];
    const cats = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
    const side = g.missing
      ? '<div class="info-card note-card c-sky">' + icon("info") + '<div><h2 class="side-title">' + esc(g.missing.title) + '</h2><p class="muted">' + esc(g.missing.text) + "</p>" +
        '<a class="btn btn-sm btn-fill inline" ' + href(g.missing.url) + ">" + icon("mail") + esc(g.missing.button) + newTab(g.missing.url) + "</a></div></div>"
      : "";

    const guideHTML = (it) =>
      '<details class="acc c-sky" id="' + esc(it.id) + '" data-cat="' + esc(it.category) + '" data-hay="' + esc(norm([it.title, it.summary, it.category, (it.steps || []).join(" ")].join(" "))) + '">' +
      '<summary><span class="emoji-badge" aria-hidden="true">' + esc(it.emoji) + "</span>" +
      '<span class="st"><strong>' + esc(it.title) + "</strong><span>" + esc(it.summary) + "</span></span>" +
      '<span class="meta">' + (it.category ? '<span class="tag">' + esc(it.category) + "</span>" : "") + (it.time ? '<span class="tag">' + icon("clock") + esc(it.time) + "</span>" : "") + "</span>" +
      '<span class="chev" aria-hidden="true">' + icon("chevron") + "</span></summary>" +
      '<div class="acc-body">' +
      ((it.steps || []).length ? '<ol class="steps">' + it.steps.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>" : "") +
      (it.owner ? '<p class="owner">Kept up to date by <strong>' + esc(it.owner) + "</strong></p>" : "") +
      '<div class="actions"><a class="btn btn-sm btn-fill" ' + href(it.url) + ">" + icon("file") + "Open the full guide" + newTab(it.url) + "</a></div>" +
      "</div></details>";

    main.innerHTML =
      heroHTML("guides", { side: side }) +
      '<section class="section tight-top" aria-label="Guides"><div class="container">' +
      '<div class="toolbar reveal"><label class="filter-input">' + icon("search") +
      '<span class="sr-only">Search the guides</span><input type="search" id="g-q" placeholder="Search the guides" autocomplete="off"></label>' +
      filterChips(cats, "cat", "Filter by category") + "</div>" +
      '<p class="count" id="g-count" aria-live="polite"></p>' +
      '<div class="acc-list" id="g-list">' + items.map(guideHTML).join("") + "</div>" +
      '<div class="empty" id="g-empty" hidden><strong>No guides found</strong>Try another word or category.</div>' +
      "</div></section>" +
      moreHTML();

    const qEl = $("#g-q");
    const count = $("#g-count");
    const empty = $("#g-empty");
    let cat = "";
    const apply = () => {
      const q = norm(qEl.value);
      let n = 0;
      $$("#g-list .acc").forEach((el) => {
        const show = (!cat || el.dataset.cat === cat) && (!q || el.dataset.hay.includes(q));
        el.hidden = !show;
        if (show) n++;
      });
      empty.hidden = n > 0;
      count.textContent = n + (n === 1 ? " guide" : " guides") + (cat ? " in " + cat : "") + (q ? " matching “" + qEl.value.trim() + "”" : "");
    };
    qEl.addEventListener("input", apply);
    $$("[data-cat]", $(".toolbar", main)).forEach((b) =>
      b.addEventListener("click", () => {
        cat = b.dataset.cat;
        $$("[data-cat]", $(".toolbar", main)).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        apply();
      }));
    apply();
  }

  function renderServe() {
    const s = pages.serve;
    const side = (s.steps || []).length ? '<div class="info-card c-coral"><p class="eyebrow">' + esc(s.howTitle || "How it works") + "</p>" + howMini(s.steps) + "</div>" : "";
    const actions =
      '<a class="btn btn-cta" href="#teams">See the teams<span class="ball">' + icon("arrow") + "</span></a>" +
      '<a class="btn btn-ghost" ' + href(s.formUrl) + ">" + icon("file") + "Go straight to the form" + newTab(s.formUrl) + "</a>";

    const teamHTML = (t, i) =>
      '<div class="reveal" style="--d:' + (i % 3) * 70 + 'ms"><article class="option c-' + esc(t.color) + '" id="' + esc(t.id) + '">' +
      '<div class="option-top"><span class="emoji-badge" aria-hidden="true">' + esc(t.emoji) + "</span>" +
      (t.dbs ? '<a class="tag" href="safeguarding.html#dbs">' + icon("shield") + "DBS check needed</a>" : "") + "</div>" +
      "<h3>" + esc(t.name) + "</h3><p>" + esc(t.text) + "</p>" +
      '<ul class="facts">' +
      (t.when ? "<li>" + icon("calendar") + esc(t.when) + "</li>" : "") +
      (t.commitment ? "<li>" + icon("clock") + esc(t.commitment) + "</li>" : "") +
      (t.lead ? "<li>" + icon("user") + "Led by " + esc(t.lead) + "</li>" : "") +
      "</ul>" +
      '<div class="links"><a class="btn btn-fill" ' + href(t.url || s.formUrl) + ">I’m interested" + '<span class="sr-only"> in ' + esc(t.name) + "</span>" + icon("arrow") + "</a>" +
      (t.link ? '<a class="text-link" ' + href(t.link.url) + ">" + esc(t.link.label) + (isExternal(t.link.url) ? icon("external") : "") + newTab(t.link.url) + "</a>" : "") +
      "</div></article></div>";

    const ns = s.notSure;
    main.innerHTML =
      heroHTML("serve", { side: side, actions: actions }) +
      '<section class="section tight-top" id="teams" aria-labelledby="teams-title"><div class="container">' +
      sectionHead("Find your place", s.teamsTitle || "Our teams", "", "teams-title") +
      '<div class="cards three">' + (s.teams || []).map(teamHTML).join("") + "</div></div></section>" +
      (ns
        ? '<section class="section tight-top" aria-label="' + esc(ns.title) + '"><div class="container"><div class="callout c-coral reveal"><div><h3>' + esc(ns.title) + "</h3><p>" + esc(ns.text) + "</p></div>" +
          '<a class="btn btn-ink" ' + href(ns.url) + ">" + icon("coffee") + esc(ns.button) + "</a></div></div></section>"
        : "") +
      moreHTML();
  }

  function renderBook() {
    const b = pages.book;
    const side = (b.steps || []).length ? '<div class="info-card c-sun"><p class="eyebrow">How it works</p>' + howMini(b.steps) + "</div>" : "";
    const optHTML = (o, i) =>
      '<div class="reveal" style="--d:' + (i % 2) * 70 + 'ms"><article class="option c-' + esc(o.color) + '" id="' + esc(o.id) + '">' +
      '<div class="option-top"><span class="emoji-badge" aria-hidden="true">' + esc(o.emoji) + "</span>" +
      (o.length ? '<span class="tag solid">' + icon("clock") + esc(o.length) + "</span>" : "") + "</div>" +
      "<h3>" + esc(o.title) + "</h3><p>" + esc(o.text) + "</p>" +
      '<ul class="facts">' +
      (o.with ? "<li>" + icon("user") + "With " + esc(o.with) + "</li>" : "") +
      (o.where ? "<li>" + icon("pin") + esc(o.where) + "</li>" : "") +
      "</ul>" +
      '<a class="btn btn-fill" ' + href(o.url) + ">" + icon("calendar") + "See available times" + '<span class="sr-only"> for ' + esc(o.title) + "</span>" + newTab(o.url) + "</a>" +
      "</article></div>";
    const u = b.urgent;

    main.innerHTML =
      heroHTML("book", { side: side, actions: '<a class="btn btn-cta" href="#options">Choose who to meet<span class="ball">' + icon("arrow") + "</span></a>" }) +
      '<section class="section tight-top" id="options" aria-labelledby="options-title"><div class="container">' +
      sectionHead("Book a time", b.optionsTitle, "", "options-title") +
      '<div class="cards">' + (b.options || []).map(optHTML).join("") + "</div></div></section>" +
      ((b.faqs || []).length
        ? '<section class="section" aria-labelledby="faq-title"><div class="container narrow">' +
          sectionHead("Questions", b.faqTitle || "Good to know", "", "faq-title") +
          '<div class="acc-list">' +
          b.faqs.map((f) =>
            '<details class="acc c-sun reveal"><summary><span class="st"><strong>' + esc(f.q) + '</strong></span><span class="chev" aria-hidden="true">' + icon("chevron") + "</span></summary>" +
            '<div class="acc-body"><p>' + esc(f.a) + "</p></div></details>").join("") +
          "</div></div></section>"
        : "") +
      (u
        ? '<section class="section tight-top" aria-label="Urgent concerns"><div class="container"><div class="callout c-coral reveal"><div class="note-card">' + icon("alert") + "<div><h3>" + esc(u.text) + "</h3></div></div>" +
          '<a class="btn btn-ink" ' + href(u.url) + ">" + icon("shield") + esc(u.button) + "</a></div></div></section>"
        : "") +
      moreHTML();
  }

  function renderSafeguarding() {
    const s = pages.safeguarding;
    const e = s.emergency;
    const top = e
      ? '<div class="alert reveal" role="note">' + icon("alert") + "<p>" + esc(e.text) + "</p>" +
        '<a class="btn btn-ink btn-sm" href="tel:' + esc(tel(e.phone)) + '">' + icon("phone") + esc(e.button) + "</a></div>"
      : "";
    const side =
      '<div class="info-card c-ink"><p class="eyebrow">' + esc(s.leadsTitle) + "</p>" +
      (s.leads || []).map((l) =>
        '<div class="lead-person"><span class="avatar c-sun" aria-hidden="true">' + initials(l.name) + "</span>" +
        '<div class="lp"><strong>' + esc(l.name) + "</strong><span>" + esc(l.role) + "</span></div>" +
        '<div class="lp-actions"><a class="icon-btn" ' + href(mail(l.email)) + ' aria-label="Email ' + esc(l.name) + '">' + icon("mail") + "</a>" +
        ("phone" in l ? '<a class="icon-btn" ' + href(l.phone ? "tel:" + tel(l.phone) : "") + ' aria-label="Call ' + esc(l.name) + '">' + icon("phone") + "</a>" : "") +
        "</div></div>").join("") +
      "</div>";
    const report = (s.actions || []).find((a) => a.id === "report");
    const actions =
      (report ? '<a class="btn btn-cta" ' + href(report.url) + ">" + esc(report.label) + newTab(report.url) + '<span class="ball">' + icon("arrow") + "</span></a>" : "") +
      '<a class="btn btn-ghost" href="#steps">' + icon("info") + "What to do if you’re worried</a>";
    const dbs = s.dbs;

    main.innerHTML =
      heroHTML("safeguarding", { top: top, side: side, actions: actions }) +
      '<section class="section tight-top" aria-label="Safeguarding links"><div class="container"><div class="do-list">' +
      (s.actions || []).map((a, i) =>
        '<div class="reveal" style="--d:' + i * 80 + 'ms"><a class="do-item c-' + esc(a.color) + '" id="' + esc(a.id) + '" ' + href(a.url) + ">" +
        '<span class="qe" aria-hidden="true">' + esc(a.emoji) + "</span><strong>" + esc(a.label) + "</strong><span>" + esc(a.text) + "</span>" + newTab(a.url) + "</a></div>").join("") +
      "</div></div></section>" +
      ((s.steps || []).length
        ? '<section class="section" id="steps" aria-labelledby="steps-title"><div class="container">' +
          sectionHead(s.stepsEyebrow, s.stepsTitle, "", "steps-title") +
          '<div class="rs">' +
          s.steps.map((st, i) =>
            '<div class="reveal" style="--d:' + i * 70 + 'ms"><div class="r-card"><span class="letter" aria-hidden="true">' + esc(String(st.word || "?")[0]) + "</span><h3>" + esc(st.word) + "</h3><p>" + esc(st.text) + "</p></div></div>").join("") +
          "</div>" +
          (s.stepsNote ? '<p class="small-note reveal">' + icon("info") + "<span>" + esc(s.stepsNote) + "</span></p>" : "") +
          "</div></section>"
        : "") +
      '<section class="section tight-top" aria-label="DBS checks and helplines"><div class="container"><div class="split">' +
      (dbs
        ? '<div class="reveal"><div class="card c-mint" id="dbs"><span class="icon-badge">' + icon("shield") + "</span><h3>" + esc(dbs.title) + "</h3>" +
          "<p>" + esc(dbs.intro) + '</p><ul class="checklist">' + (dbs.items || []).map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>" +
          "<p>" + esc(dbs.text) + "</p>" +
          '<a class="btn btn-fill" ' + href(dbs.url) + ">" + icon("mail") + esc(dbs.button) + newTab(dbs.url) + "</a></div></div>"
        : "") +
      ((s.helplines || []).length
        ? '<div class="reveal" style="--d:100ms"><div class="card c-coral" id="helplines"><span class="icon-badge">' + icon("phone") + "</span><h3>" + esc(s.helplinesTitle || "Other help") + "</h3>" +
          '<div class="helplines">' +
          s.helplines.map((h) =>
            '<a class="helpline" href="tel:' + esc(tel(h.phone)) + '"><span class="hl-text"><strong>' + esc(h.name) + "</strong><span>" + esc(h.text) + '</span></span><span class="num">' + esc(h.phone) + "</span></a>").join("") +
          "</div></div></div>"
        : "") +
      "</div></div></section>" +
      moreHTML();
  }

  /* ---------------- Start ---------------- */
  function init() {
    document.documentElement.classList.add("js");
    const hdr = $("#site-header");
    if (hdr) hdr.outerHTML = headerHTML();
    const ftr = $("#site-footer");
    if (ftr) ftr.outerHTML = footerHTML();
    document.body.insertAdjacentHTML("beforeend", overlayHTML() + '<div class="toast" id="toast" role="status" aria-live="polite"></div>');

    INDEX = buildIndex();
    SUGGESTED = INDEX.filter((i) => i.kind === "Quick action");

    const render = {
      home: renderHome,
      directory: renderDirectory,
      prayer: renderPrayer,
      guides: renderGuides,
      serve: renderServe,
      book: renderBook,
      safeguarding: renderSafeguarding,
    };
    try {
      if (PAGE !== "home" && !pages[PAGE]) throw new Error('No content for page "' + PAGE + '" in content.js');
      (render[PAGE] || renderHome)();
      main.insertAdjacentHTML("beforeend", bandHTML());
    } catch (err) {
      console.error(err);
      main.innerHTML =
        '<div class="container" style="padding:56px 16px"><h1>This page couldn’t load</h1>' +
        '<p style="margin-top:12px">Something in <code>assets/content.js</code> for this page looks wrong. ' +
        "Check the last edit for a missing comma or quote mark.</p></div>";
    }

    const p = pages[PAGE];
    document.title = (p ? p.nav + " · " : "") + (site.shortName || "") + " " + (site.portalName || "");

    fixLogos();
    setupMenu();
    setupOverlay();
    setupLinks();
    document.addEventListener("keydown", globalKeys);
    reveal();
    openHash();
  }

  init();
})();
