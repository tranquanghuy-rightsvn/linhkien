/* MayTrang — shared behaviour (vanilla JS, no dependencies) */
(function () {
  "use strict";

  /* ---------- Desktop nav dropdowns (click + keyboard; hover is CSS) ---------- */
  document.querySelectorAll(".nav-item.has-dropdown").forEach(function (item) {
    var trigger = item.querySelector("button");
    if (!trigger) return;
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      var open = item.classList.contains("is-open");
      document
        .querySelectorAll(".nav-item.is-open")
        .forEach(function (n) { n.classList.remove("is-open"); });
      if (!open) item.classList.add("is-open");
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-item.has-dropdown")) {
      document
        .querySelectorAll(".nav-item.is-open")
        .forEach(function (n) { n.classList.remove("is-open"); });
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document
      .querySelectorAll(".nav-item.is-open")
      .forEach(function (n) { n.classList.remove("is-open"); });
    closeDrawer();
    closeModal();
  });

  /* ---------- Mobile drawer ---------- */
  var drawer = document.getElementById("mobileDrawer");
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-open-drawer]").forEach(function (b) {
    b.addEventListener("click", openDrawer);
  });
  document.querySelectorAll("[data-close-drawer]").forEach(function (b) {
    b.addEventListener("click", closeDrawer);
  });

  /* ---------- Advisor popup ---------- */
  var modal = document.getElementById("advisorModal");
  var MODAL_KEY = "maytrang_advisor_seen";
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    try { sessionStorage.setItem(MODAL_KEY, "1"); } catch (err) {}
  }
  function openModal() {
    if (!modal) return;
    modal.classList.add("is-open");
  }
  if (modal) {
    modal.querySelectorAll("[data-close-modal]").forEach(function (b) {
      b.addEventListener("click", closeModal);
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    var seen = false;
    try { seen = sessionStorage.getItem(MODAL_KEY) === "1"; } catch (err) {}
    if (!seen) window.setTimeout(openModal, 8000);
  }
  document.querySelectorAll("[data-open-modal]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      openModal();
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealables = document.querySelectorAll(".reveal");
  if (revealables.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var delay = parseInt(el.getAttribute("data-delay") || "0", 10);
            window.setTimeout(function () { el.classList.add("is-visible"); }, delay);
            io.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealables.forEach(function (el) { io.observe(el); });
    } else {
      revealables.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  /* ---------- Tabs ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var tabs = group.querySelectorAll("[data-tab]");
    var panels = group.querySelectorAll("[data-panel]");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var name = tab.getAttribute("data-tab");
        tabs.forEach(function (t) {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute("data-panel") !== name;
        });
      });
    });
  });

  /* ---------- Wishlist toggles (local only) ---------- */
  var WISH_KEY = "maytrang_wishlist";
  function readWish() {
    try { return JSON.parse(localStorage.getItem(WISH_KEY) || "[]"); }
    catch (err) { return []; }
  }
  function writeWish(list) {
    try { localStorage.setItem(WISH_KEY, JSON.stringify(list)); } catch (err) {}
  }
  function paintWishCount() {
    var n = readWish().length;
    document.querySelectorAll("[data-wish-count]").forEach(function (el) {
      el.textContent = String(n);
      el.hidden = n === 0;
    });
  }
  var wished = readWish();
  document.querySelectorAll("[data-wish]").forEach(function (btn) {
    var id = btn.getAttribute("data-wish");
    if (wished.indexOf(id) !== -1) btn.classList.add("is-active");
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var list = readWish();
      var i = list.indexOf(id);
      if (i === -1) { list.push(id); btn.classList.add("is-active"); }
      else { list.splice(i, 1); btn.classList.remove("is-active"); }
      writeWish(list);
      paintWishCount();
    });
  });
  paintWishCount();

  /* ---------- Header search (filters the on-page grid when present) ---------- */
  document.querySelectorAll("[data-search-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = (form.querySelector("input").value || "").trim().toLowerCase();
      var grid = document.querySelector("[data-searchable]");
      if (!grid) return;
      var hits = 0;
      grid.querySelectorAll("[data-name]").forEach(function (card) {
        var ok = !q || card.getAttribute("data-name").toLowerCase().indexOf(q) !== -1;
        card.hidden = !ok;
        if (ok) hits++;
      });
      var empty = document.querySelector("[data-empty]");
      if (empty) empty.hidden = hits !== 0;
    });
  });

  /* ---------- Expose ---------- */
  window.MayTrang = { closeDrawer: closeDrawer, closeModal: closeModal };
})();
