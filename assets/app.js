(function () {
  document.documentElement.classList.add('anim');

  // mobile nav
  var btn = document.querySelector("[data-menu]");
  var nav = document.querySelector("[data-nav]");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  // reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if (items.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      );
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add("in"); });
    }
  }

  // category filter on /apps/
  var grid = document.querySelector("[data-grid]");
  var filters = document.querySelectorAll("[data-filter]");
  if (grid && filters.length) {
    filters.forEach(function (f) {
      f.addEventListener("click", function () {
        var cat = f.getAttribute("data-filter");
        filters.forEach(function (x) { x.setAttribute("aria-pressed", x === f ? "true" : "false"); });
        Array.prototype.forEach.call(grid.children, function (cardItem) {
          var match = cat === "all" || cardItem.getAttribute("data-cat") === cat;
          cardItem.style.display = match ? "" : "none";
        });
      });
    });
  }
})();
