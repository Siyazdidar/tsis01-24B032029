(function () {
  "use strict";
  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT = "ru";
  var KEY = "lang";
  var dict = window.I18N;

  function safeGet() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function safeSet(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked: site still works */ }
  }

  function initialLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (SUPPORTED.indexOf(q) > -1) return q;
    var s = safeGet();
    if (SUPPORTED.indexOf(s) > -1) return s;
    return DEFAULT;
  }

  function renderSubjects(t) {
    var ul = document.getElementById("subjects-list");
    ul.textContent = "";
    t.sub.forEach(function (item) {
      var li = document.createElement("li");
      var h = document.createElement("h3");
      h.textContent = item[0];
      var p = document.createElement("p");
      p.textContent = item[1];
      li.appendChild(h); li.appendChild(p);
      ul.appendChild(li);
    });
  }

  function renderList(id, items) {
    var ul = document.getElementById(id);
    ul.textContent = "";
    items.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      ul.appendChild(li);
    });
  }

  function setLang(lang) {
    var t = dict[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector('meta[name="description"]').setAttribute("content", t.description);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k] !== undefined) el.textContent = t[k];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (t[k] !== undefined) el.setAttribute("aria-label", t[k]);
    });
    renderSubjects(t);
    renderList("ach-list", t.ach);

    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    safeSet(lang);
  }

  function setupMenu() {
    var btn = document.querySelector(".menu-btn");
    var nav = document.getElementById("nav");
    function close() { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  setupMenu();
  setLang(initialLang());
})();
