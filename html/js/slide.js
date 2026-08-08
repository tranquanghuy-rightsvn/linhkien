/* MayTrang — hero banner slider + horizontal product carousel (vanilla) */
(function () {
  "use strict";

  /* ---------------- Hero banner slider ---------------- */
  document.querySelectorAll("[data-slider]").forEach(function (root) {
    var track = root.querySelector("[data-slider-track]");
    var slides = Array.prototype.slice.call(root.querySelectorAll("[data-slide]"));
    var dotsWrap = root.querySelector("[data-slider-dots]");
    if (!track || slides.length < 2) return;

    var index = 0;
    var timer = null;
    var interval = parseInt(root.getAttribute("data-interval") || "5000", 10);

    var dots = slides.map(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "slider__dot";
      b.setAttribute("aria-label", "Chuyển tới banner " + (i + 1));
      b.addEventListener("click", function () { go(i); restart(); });
      if (dotsWrap) dotsWrap.appendChild(b);
      return b;
    });

    function paint() {
      track.style.transform = "translateX(" + -index * 100 + "%)";
      slides.forEach(function (s, i) {
        s.setAttribute("aria-hidden", i === index ? "false" : "true");
      });
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === index);
      });
    }
    function go(i) {
      index = (i + slides.length) % slides.length;
      paint();
    }
    function next() { go(index + 1); }
    function start() { timer = window.setInterval(next, interval); }
    function stop() { window.clearInterval(timer); }
    function restart() { stop(); start(); }

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);

    /* Touch swipe */
    var x0 = null;
    root.addEventListener("touchstart", function (e) {
      x0 = e.touches[0].clientX;
      stop();
    }, { passive: true });
    root.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      x0 = null;
      start();
    });

    paint();
    start();
  });

  /* ---------------- Horizontal carousel with arrows ---------------- */
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var rail = root.querySelector("[data-carousel-rail]");
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    if (!rail) return;

    function step() {
      var card = rail.querySelector(":scope > *");
      return card ? card.getBoundingClientRect().width + 16 : 260;
    }
    function paintArrows() {
      var max = rail.scrollWidth - rail.clientWidth - 2;
      if (prev) prev.disabled = rail.scrollLeft <= 2;
      if (next) next.disabled = rail.scrollLeft >= max;
    }
    if (prev) prev.addEventListener("click", function () {
      rail.scrollBy({ left: -step() * 2, behavior: "smooth" });
    });
    if (next) next.addEventListener("click", function () {
      rail.scrollBy({ left: step() * 2, behavior: "smooth" });
    });
    rail.addEventListener("scroll", paintArrows, { passive: true });
    window.addEventListener("resize", paintArrows);
    paintArrows();
  });

  /* ---------------- "Xem thêm" progressive reveal ---------------- */
  document.querySelectorAll("[data-loadmore]").forEach(function (btn) {
    var targetSel = btn.getAttribute("data-loadmore");
    var target = document.querySelector(targetSel);
    if (!target) return;
    var stepSize = parseInt(btn.getAttribute("data-step") || "6", 10);
    btn.addEventListener("click", function () {
      var hidden = target.querySelectorAll("[data-more][hidden]");
      Array.prototype.slice.call(hidden, 0, stepSize).forEach(function (el) {
        el.hidden = false;
      });
      if (!target.querySelectorAll("[data-more][hidden]").length) btn.hidden = true;
    });
  });
})();
