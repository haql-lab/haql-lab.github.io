/* Haql Labs — /libraries/ catalogue filtering, search and page TOC. */
(function () {
  "use strict";

  /* ---------- catalogue filter + search (landing page) ---------- */
  var search = document.getElementById("lib-search");
  var groups = Array.prototype.slice.call(document.querySelectorAll(".lib-groups .lib-group"));
  var filters = Array.prototype.slice.call(document.querySelectorAll(".lib-filter"));
  var empty = document.getElementById("lib-empty");
  var clear = document.getElementById("lib-clear");
  var result = document.getElementById("lib-result");

  if (groups.length && filters.length) {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".lib-card"));
    var active = "all";
    var total = cards.length;
    var categoryIds = groups.map(function (g) { return g.getAttribute("data-cat"); });

    var apply = function () {
      var query = search ? search.value.trim().toLowerCase() : "";
      var terms = query ? query.split(/\s+/) : [];
      var shown = 0;

      groups.forEach(function (group) {
        var cat = group.getAttribute("data-cat");
        var catMatch = active === "all" || active === cat;
        var visibleInGroup = 0;
        Array.prototype.forEach.call(group.querySelectorAll(".lib-card"), function (card) {
          var hay = card.getAttribute("data-search") || "";
          var termMatch = terms.every(function (t) { return hay.indexOf(t) !== -1; });
          var show = catMatch && termMatch;
          card.hidden = !show;
          if (show) { visibleInGroup += 1; shown += 1; }
        });
        group.hidden = visibleInGroup === 0;
      });

      if (result) {
        var label = active === "all" ? "all categories" : (filters.filter(function (b) { return b.getAttribute("data-filter") === active; })[0] || {}).textContent.replace(/\d+\s*$/, "").trim();
        result.textContent = "Showing " + shown + " of " + total + " libraries" + (terms.length ? " for “" + search.value.trim() + "”" : "") + (active === "all" ? "" : " in " + label) + ".";
      }
      if (empty) empty.hidden = shown !== 0;
    };

    var setFilter = function (next) {
      active = next;
      filters.forEach(function (btn) {
        var on = btn.getAttribute("data-filter") === active;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      apply();
    };

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setFilter(btn.getAttribute("data-filter"));
      });
    });

    if (search) {
      search.addEventListener("input", apply);
      search.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && search.value) {
          search.value = "";
          apply();
          e.preventDefault();
        }
      });
    }

    if (clear) {
      clear.addEventListener("click", function () {
        if (search) search.value = "";
        setFilter("all");
        if (search) search.focus();
      });
    }

    var hash = window.location.hash.replace("#", "");
    if (categoryIds.indexOf(hash) !== -1) setFilter(hash);
    window.addEventListener("hashchange", function () {
      var h = window.location.hash.replace("#", "");
      if (categoryIds.indexOf(h) !== -1) setFilter(h);
      else if (h === "" || h === "catalogue") setFilter("all");
    });

    apply();

    /* "/" focuses search; ignore when typing in a field. */
    document.addEventListener("keydown", function (e) {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      var el = document.activeElement;
      var tag = el ? el.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (el && el.isContentEditable)) return;
      if (search) {
        e.preventDefault();
        search.focus();
        search.select();
      }
    });
  }

  /* ---------- detail page: highlight current On-this-page section ---------- */
  var side = document.querySelector(".doc-side");
  var toc = side ? Array.prototype.slice.call(side.querySelectorAll('a[href^="#"]')) : [];
  if (toc.length && "IntersectionObserver" in window) {
    var links = {};
    var sections = [];
    toc.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (!sec) return;
      links[id] = a;
      sections.push(sec);
    });
    if (sections.length) {
      var visible = {};
      var setCurrent = function () {
        var current = null;
        sections.forEach(function (s) {
          if (visible[s.id]) current = s.id;
        });
        if (!current) return;
        toc.forEach(function (a) {
          var id = a.getAttribute("href").slice(1);
          if (!links[id] || !document.getElementById(id)) return;
          if (id === current) a.setAttribute("aria-current", "page");
          else a.removeAttribute("aria-current");
        });
      };
      var tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          visible[en.target.id] = en.isIntersecting;
        });
        setCurrent();
      }, { rootMargin: "-18% 0px -70% 0px", threshold: 0 });
      sections.forEach(function (s) { tocObserver.observe(s); });
    }
  }
})();
