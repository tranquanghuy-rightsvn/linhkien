/* /wishlist — render saved items from localStorage, or the empty state. */
(function () {
  "use strict";
  var dataEl = document.getElementById("wishlist-data");
  var grid = document.querySelector("[data-wishlist-grid]");
  var empty = document.querySelector("[data-wishlist-empty]");
  var countEl = document.querySelector("[data-wishlist-total]");
  if (!dataEl || !grid || !empty) return;

  var products;
  try {
    products = JSON.parse(dataEl.textContent);
  } catch (e) {
    products = [];
  }

  function readWish() {
    try {
      return JSON.parse(localStorage.getItem("maytrang_wishlist") || "[]");
    } catch (e) {
      return [];
    }
  }

  function card(p) {
    var discount = p.op && p.p ? Math.round((1 - p.p / p.op) * 100) : 0;
    return (
      '<article class="product-card" data-name="' + p.n.replace(/"/g, "&quot;") + '">' +
      '<div class="product-card__media">' +
      (discount > 0
        ? '<div class="product-card__flags"><span class="flag flag--sale">-' + discount + '%</span></div>'
        : "") +
      '<button class="product-card__wish is-active" type="button" data-wish="' + p.id + '" aria-label="Bỏ khỏi yêu thích"><svg viewBox="0 0 24 24" data-fill><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg></button>' +
      '<img src="' + p.img + '" alt="' + p.n.replace(/"/g, "&quot;") + '" loading="lazy" width="300" height="300" />' +
      "</div>" +
      '<div class="product-card__body">' +
      '<span class="product-card__cat">' + p.cat + "</span>" +
      "<h3 class=\"product-card__name\">" + p.n + "</h3>" +
      '<div class="product-card__meta"><span class="product-card__rating">' +
      '<svg viewBox="0 0 24 24" data-fill><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> ' +
      p.rating + "</span><span>Đã bán " + p.sold + "</span></div>" +
      '<div class="product-card__price"><span class="price-now">' + p.price + "</span>" +
      (p.oldPrice ? '<span class="price-old">' + p.oldPrice + "</span>" : "") +
      "</div>" +
      '<div class="product-card__actions">' +
      '<button class="icon-btn" type="button" aria-label="Thêm vào giỏ"><svg viewBox="0 0 24 24"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg></button>' +
      '<button class="product-card__buy" type="button">Mua ngay</button>' +
      "</div></div></article>"
    );
  }

  function render() {
    var ids = readWish();
    var items = products.filter(function (p) {
      return ids.indexOf(String(p.id)) !== -1;
    });
    if (countEl) countEl.textContent = items.length + " sản phẩm";
    if (!items.length) {
      empty.hidden = false;
      grid.hidden = true;
      grid.innerHTML = "";
      return;
    }
    empty.hidden = true;
    grid.hidden = false;
    grid.innerHTML = items.map(card).join("");
    grid.querySelectorAll("[data-wish]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-wish");
        var list = readWish().filter(function (x) {
          return x !== id;
        });
        try {
          localStorage.setItem("maytrang_wishlist", JSON.stringify(list));
        } catch (e) {}
        render();
        document.querySelectorAll("[data-wish-count]").forEach(function (el) {
          el.textContent = String(list.length);
          el.hidden = list.length === 0;
        });
      });
    });
  }

  render();
})();
