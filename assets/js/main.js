// Site behaviour: mobile menu, header/back-to-top on scroll, news marquee and
// timeline, publication link icons, abstract/BibTeX toggles, scroll reveal.
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Pages in blog/ load scripts with "../"; links built here need the same prefix.
  var script = document.querySelector('script[src*="assets/js/main.js"]');
  var root = script ? script.getAttribute("src").split("assets/js/main.js")[0] : "";

  // ---------- Mobile menu (bars <-> times) ----------
  var menuBtn = document.getElementById("mobileMenuBtn");
  var navbar = document.getElementById("navbar");
  if (menuBtn && navbar) {
    var menuIcon = menuBtn.querySelector("i");
    var setMenu = function (open) {
      navbar.classList.toggle("show", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (menuIcon) {
        menuIcon.classList.toggle("fa-bars", !open);
        menuIcon.classList.toggle("fa-times", open);
      }
    };
    menuBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setMenu(!navbar.classList.contains("show"));
    });
    navbar.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".site-header")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) setMenu(false); });
  }

  // ---------- Header shadow + back-to-top ----------
  var header = document.querySelector(".site-header");
  var toTop = document.getElementById("backToTop");
  var onScroll = function () {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (toTop) toTop.classList.toggle("visible", y > 300);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  // ---------- News: homepage marquee + News page timeline ----------
  var news = window.NEWS || [];
  var fixHref = function (href) { return /^(https?:|mailto:|#)/.test(href) ? href : root + href; };
  var tagClass = function (tag) { return "tag-" + String(tag || "").toLowerCase(); };

  var track = document.getElementById("highlights-track");
  if (track && news.length) {
    var items = news.filter(function (n) { return n.home !== false; }).slice(0, 8);
    var cardHTML = function (n) {
      return '<div class="highlight-card-top">' +
          '<div class="highlight-icon"><i class="fas ' + n.icon + '" aria-hidden="true"></i></div>' +
          '<span class="highlight-date">' + n.date + "</span>" +
        "</div>" +
        "<h3>" + n.title + "</h3>" +
        "<p>" + n.text + "</p>";
    };
    var addSet = function (hidden) {
      items.forEach(function (n) {
        var card = document.createElement("article");
        card.className = "highlight-card";
        if (hidden) card.setAttribute("aria-hidden", "true");
        card.innerHTML = cardHTML(n);
        track.appendChild(card);
      });
    };
    addSet(false);
    var wrapper = track.parentElement;
    if (reduceMotion) {
      wrapper.classList.add("static");
    } else {
      addSet(true); // duplicate set so translateX(-50%) loops seamlessly
      track.style.setProperty("--marquee-dur", items.length * 5.5 + "s");
      track.classList.add("running");
    }
  }

  var timeline = document.getElementById("news-timeline");
  if (timeline && news.length) {
    timeline.innerHTML = news.map(function (n) {
      var links = (n.links || []).map(function (l) {
        var ext = /^https?:/.test(l.href);
        return '<a href="' + fixHref(l.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + l.label + "</a>";
      }).join("");
      return '<li class="timeline-item">' +
          '<div class="timeline-date"><span class="date-chip">' + n.date + "</span></div>" +
          '<div class="timeline-content">' +
            '<div class="timeline-tag-row">' +
              '<span class="timeline-icon"><i class="fas ' + n.icon + '" aria-hidden="true"></i></span>' +
              '<span class="timeline-tag ' + tagClass(n.tag) + '">' + n.tag + "</span>" +
            "</div>" +
            "<h3>" + n.title + "</h3>" +
            "<p>" + n.text + "</p>" +
            (links ? '<div class="pub-links">' + links + "</div>" : "") +
          "</div>" +
        "</li>";
    }).join("");
  }

  // ---------- Icons on publication / news link buttons ----------
  var ICONS = {
    doi: "fa-link", arxiv: "fa-file-lines", data: "fa-database", paper: "fa-file-pdf",
    pdf: "fa-file-pdf", acl: "fa-file-pdf", cvf: "fa-file-pdf", openreview: "fa-file-pdf",
    code: "fa-code", slides: "fa-person-chalkboard", poster: "fa-image", video: "fa-video",
    bib: "fa-quote-right", abs: "fa-align-left", website: "fa-globe", "read more": "fa-arrow-right"
  };
  document.querySelectorAll(".pub-links a, .pub-links button").forEach(function (el) {
    if (el.querySelector("i")) return;
    var icon = document.createElement("i");
    var label = el.textContent.trim().toLowerCase();
    if (!ICONS[label] && /\bdoi\b/.test(label)) label = "doi";
    icon.className = "fas " + (ICONS[label] || "fa-arrow-up-right-from-square");
    icon.setAttribute("aria-hidden", "true");
    el.insertBefore(icon, el.firstChild);
  });

  // ---------- Publication "abs" / "bib" toggles ----------
  document.querySelectorAll("[data-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var pub = btn.closest(".pub");
      var target = pub && pub.querySelector("." + btn.getAttribute("data-toggle"));
      if (!target) return;
      pub.querySelectorAll(".abstract, .bibtex").forEach(function (el) {
        if (el !== target) el.classList.remove("open");
      });
      target.classList.toggle("open");
    });
  });

  // ---------- Scroll reveal ----------
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    document.querySelectorAll(
      ".about-card, .pub, .project-item, .cta-card, .card, .cv-item, .timeline-item, .post-list li"
    ).forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  // ---------- Footer year ----------
  document.querySelectorAll(".year").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
