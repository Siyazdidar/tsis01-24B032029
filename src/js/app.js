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

  function el(tag, text) {
    var node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  // Replace the children of <ul id="..."> with one <li> per item; build(item) returns the li content.
  function renderList(id, items, build) {
    var ul = document.getElementById(id);
    ul.textContent = "";
    items.forEach(function (item) {
      var li = document.createElement("li");
      [].concat(build(item)).forEach(function (node) { li.appendChild(node); });
      ul.appendChild(li);
    });
  }

  // Run apply(element, translatedText) for every element carrying the given data attribute.
  function translateAll(attr, t, apply) {
    document.querySelectorAll("[" + attr + "]").forEach(function (node) {
      var text = t[node.getAttribute(attr)];
      if (text !== undefined) apply(node, text);
    });
  }

  function setLang(lang) {
    var t = dict[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector('meta[name="description"]').setAttribute("content", t.description);

    translateAll("data-i18n", t, function (node, text) { node.textContent = text; });
    translateAll("data-i18n-aria", t, function (node, text) { node.setAttribute("aria-label", text); });
    renderList("subjects-list", t.sub, function (s) { return [el("h3", s[0]), el("p", s[1])]; });
    renderList("ach-list", t.ach, function (text) { return document.createTextNode(text); });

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
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { close(); btn.focus(); }
    });
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  setupMenu();
  setLang(initialLang());
})();
