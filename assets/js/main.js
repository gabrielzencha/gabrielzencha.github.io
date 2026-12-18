// Theme toggle (light / dark), remembered per browser
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");

  function current() {
    var set = root.getAttribute("data-theme");
    if (set) return set;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  if (btn) {
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }
})();

// Mobile navigation
(function () {
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

// Publication "abs" / "bib" toggles
document.querySelectorAll("[data-toggle]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var pub = btn.closest(".pub");
    var kind = btn.getAttribute("data-toggle");
    var target = pub.querySelector("." + kind);
    if (!target) return;
    // Close the sibling panel so only one is open at a time
    pub.querySelectorAll(".abstract, .bibtex").forEach(function (el) {
      if (el !== target) el.classList.remove("open");
    });
    target.classList.toggle("open");
  });
});

// Footer year
document.querySelectorAll(".year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// Back-to-top button
(function () {
  var a = document.createElement("a");
  a.href = "#";
  a.className = "back-to-top";
  a.setAttribute("aria-label", "Back to top");
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(a);
  window.addEventListener("scroll", function () {
    a.classList.toggle("visible", window.scrollY > 400);
  }, { passive: true });
})();

// Header shadow on scroll
(function () {
  var nav = document.querySelector(".navbar");
  if (!nav) return;
  function f() { nav.classList.toggle("scrolled", window.scrollY > 8); }
  f();
  window.addEventListener("scroll", f, { passive: true });
})();

// Close mobile menu on link click / Escape / outside click
(function () {
  var toggle = document.getElementById("nav-toggle");
  var links = document.getElementById("nav-links");
  if (!toggle || !links) return;
  function close() { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  links.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  document.addEventListener("click", function (e) { if (!e.target.closest(".navbar")) close(); });
})();

// Scroll-reveal for cards and sections
(function () {
  var els = document.querySelectorAll(".card-section, .pub, .cv-item, .card, .callout, .hero");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.08 });
  els.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
})();

// Highlights ticker: seamless vertical loop, pauses on hover
(function () {
  var ticker = document.getElementById("ticker");
  if (!ticker) return;
  var track = ticker.querySelector(".ticker-track");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { ticker.classList.add("static"); return; }
  var clone = track.firstElementChild.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  track.appendChild(clone);
  var half = track.scrollHeight / 2;
  ticker.style.setProperty("--ticker-dur", Math.max(20, half / 28) + "s");
  ticker.classList.add("running");
})();
