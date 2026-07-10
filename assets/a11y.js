(function () {
  "use strict";
  var KEY = "ic_a11y";
  var html = document.documentElement;
  var EN = (html.lang || "").toLowerCase().indexOf("en") === 0;

  var UI = EN
    ? { title: "Accessibility Menu", reset: "Reset all accessibility settings", stmt: "Full accessibility statement", open: "Open accessibility menu", close: "Close", lang: "Choose language" }
    : { title: "תפריט נגישות", reset: "איפוס כל הגדרות הנגישות", stmt: "להצהרת הנגישות המלאה", open: "פתיחת תפריט נגישות", close: "סגירה", lang: "בחירת שפה" };

  // feature key -> html class is "a11y-" + key. t = Hebrew, e = English
  var FEATURES = [
    { k: "contrast",   t: "ניגודיות גבוהה", e: "High contrast",   svg: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor" stroke="none"/>' },
    { k: "grayscale",  t: "גווני אפור",     e: "Grayscale",       svg: '<path d="M12 3s6 6.2 6 10a6 6 0 0 1-12 0c0-3.8 6-10 6-10z"/>' },
    { k: "bigtext",    t: "הגדלת טקסט",     e: "Bigger text",     svg: '<path d="M3 18 7.5 7 12 18"/><path d="M4.4 14.5h6.2"/><path d="M15 18h6"/><path d="M18 15v6"/>' },
    { k: "readable",   t: "פונט קריא",      e: "Readable font",   svg: '<path d="M6 19V6h4.2a3.4 3.4 0 0 1 0 6.8H6"/><path d="M6 12.8h5a3.1 3.1 0 0 1 0 6.2H6"/>' },
    { k: "spacing",    t: "ריווח טקסט",     e: "Text spacing",    svg: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h10"/><path d="M19.5 15.5v4"/><path d="M17.5 17.5h4"/>' },
    { k: "lineheight", t: "גובה שורה",      e: "Line height",     svg: '<path d="M9 6h12"/><path d="M9 12h12"/><path d="M9 18h12"/><path d="M4 5v14"/><path d="M2.5 7 4 5l1.5 2"/><path d="M2.5 17 4 19l1.5-2"/>' },
    { k: "links",      t: "הדגשת קישורים",  e: "Highlight links", svg: '<path d="M9.5 13.5 14.5 8.5"/><path d="M11 7.5 12.5 6a3.5 3.5 0 0 1 5 5l-1.5 1.5"/><path d="M13 16.5 11.5 18a3.5 3.5 0 0 1-5-5L8 11.5"/>' },
    { k: "noanim",     t: "עצירת הנפשות",   e: "Stop animations", svg: '<rect x="7" y="6" width="3.4" height="12" rx="1"/><rect x="13.6" y="6" width="3.4" height="12" rx="1"/>' },
    { k: "bigcursor",  t: "סמן גדול",       e: "Big cursor",      svg: '<path d="M5 4l13 6.5-5.4 1.4-1.8 5.3z"/>' },
    { k: "noimg",      t: "הסתרת תמונות",   e: "Hide images",     svg: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M4 16l4-3.5 3 2.5"/><circle cx="8.5" cy="9.5" r="1.2"/><path d="M5 19 19 5"/>' }
  ];
  function label(f) { return EN ? f.e : f.t; }

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  var state = load();

  function applyAll() {
    FEATURES.forEach(function (f) { html.classList.toggle("a11y-" + f.k, !!state[f.k]); });
  }
  applyAll();

  function ic(svg) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + svg + "</svg>";
  }

  function build() {
    var root = document.createElement("div");
    root.className = "a11y-root";
    root.dir = EN ? "ltr" : "rtl";

    var fab = document.createElement("button");
    fab.className = "a11y-fab";
    fab.setAttribute("aria-label", UI.open);
    fab.setAttribute("aria-expanded", "false");
    fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="7.2" r="1.25" fill="currentColor" stroke="none"/><path d="M6.8 10.2c1.6.6 3.3.9 5.2.9s3.6-.3 5.2-.9"/><path d="M12 11.1v4.2"/><path d="M9.3 19.2 12 15.3l2.7 3.9"/></svg>';

    var panel = document.createElement("div");
    panel.className = "a11y-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "תפריט נגישות");

    var head = '<div class="a11y-head"><span>' + UI.title + '</span><button class="a11y-x" aria-label="' + UI.close + '">✕</button></div>';

    var grid = '<div class="a11y-grid">';
    FEATURES.forEach(function (f) {
      grid += '<button class="a11y-feat" data-k="' + f.k + '" aria-pressed="false">' + ic(f.svg) + "<span>" + label(f) + "</span></button>";
    });
    grid += "</div>";

    var foot = '<button class="a11y-reset">' + UI.reset + '</button>' +
      '<a class="a11y-stmt" href="accessibility.html">' + UI.stmt + '</a>';

    panel.innerHTML = head + grid + foot;

    root.appendChild(panel);
    root.appendChild(fab);
    document.body.appendChild(root);

    function refresh() {
      FEATURES.forEach(function (f) {
        var b = panel.querySelector('[data-k="' + f.k + '"]');
        var on = !!state[f.k];
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
    refresh();

    function setOpen(o) {
      root.classList.toggle("open", o);
      fab.setAttribute("aria-expanded", o ? "true" : "false");
    }

    fab.addEventListener("click", function () { setOpen(!root.classList.contains("open")); });
    panel.querySelector(".a11y-x").addEventListener("click", function () { setOpen(false); });

    panel.addEventListener("click", function (e) {
      var b = e.target.closest(".a11y-feat");
      if (!b) return;
      var k = b.getAttribute("data-k");
      state[k] = !state[k];
      save(state);
      applyAll();
      refresh();
    });

    panel.querySelector(".a11y-reset").addEventListener("click", function () {
      state = {};
      save(state);
      applyAll();
      refresh();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    document.addEventListener("click", function (e) {
      if (root.classList.contains("open") && !root.contains(e.target)) setOpen(false);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
