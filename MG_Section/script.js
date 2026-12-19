document.addEventListener("DOMContentLoaded", function () {
  /* Image load na ho to toota icon na dikhe */
  document.querySelectorAll(".sbg-card__img img").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) {
      img.classList.add("sbg-img-fallback");
      return;
    }
    img.addEventListener("error", function () {
      img.classList.add("sbg-img-fallback");
    }, { once: true });
  });

  /* Dots: click par active badlo */
  var dots = document.querySelectorAll("#mgDots button");
  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      dots.forEach(function (d) { d.classList.remove("is-active"); });
      dot.classList.add("is-active");
    });
  });

  /* Bottom nav: click par active tab badlo */
  var navItems = document.querySelectorAll("#mgNav .mg-nav__item");
  navItems.forEach(function (item) {
    item.addEventListener("click", function () {
      navItems.forEach(function (n) { n.classList.remove("is-active"); });
      item.classList.add("is-active");
    });
  });
});