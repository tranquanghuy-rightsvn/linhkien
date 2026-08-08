/* /products — client-side pagination over the pre-rendered grid (no backend). */
(function () {
  "use strict";
  var grid = document.querySelector("[data-pager]");
  var pagination = document.querySelector("[data-pagination]");
  if (!grid || !pagination) return;

  var items = Array.prototype.slice.call(grid.querySelectorAll("[data-page-item]"));
  var pages = 0;
  items.forEach(function (el) {
    pages = Math.max(pages, parseInt(el.getAttribute("data-page-item"), 10));
  });

  function show(page) {
    items.forEach(function (el) {
      el.hidden = parseInt(el.getAttribute("data-page-item"), 10) !== page;
    });
    pagination.querySelectorAll("a[data-page]").forEach(function (a) {
      var p = a.getAttribute("data-page");
      a.classList.toggle("is-current", p === String(page));
    });
    grid.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  pagination.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-page]");
    if (!a) return;
    e.preventDefault();
    var raw = a.getAttribute("data-page");
    var current = parseInt((pagination.querySelector(".is-current") || {}).textContent || "1", 10);
    var target = raw === "next" ? Math.min(current + 1, pages) : parseInt(raw, 10);
    show(target);
  });

  show(1);
})();
