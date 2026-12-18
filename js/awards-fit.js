/* Scales the OFFICIAL TechBehemoths award badges (rendered by their script) down to a
   sensible maximum height / available width. It never enlarges a badge, never alters the
   official markup, and does nothing until a rendered badge (img, svg, iframe or canvas) exists. */
(function () {
  'use strict';
  var boxes = document.querySelectorAll('.tb-fit');
  if (!boxes.length) return;

  function fit(box) {
    var inner = box.firstElementChild;
    if (!inner) return;
    var rendered = !!inner.querySelector('img,svg,iframe,canvas,picture');
    box.classList.toggle('is-rendered', rendered);
    if (!rendered) { box.style.width = ''; box.style.height = ''; inner.style.transform = ''; return; } // fallback text only: CSS defaults
    // measure the badge at its natural size
    box.style.width = ''; box.style.height = ''; inner.style.transform = 'none';
    var w = inner.offsetWidth, h = inner.offsetHeight;
    if (!w || !h) return;
    var maxH = parseFloat(getComputedStyle(box).getPropertyValue('--tb-max')) || h;
    var parent = box.parentElement;
    var availW = 0;
    if (parent) { var ps = getComputedStyle(parent); availW = parent.clientWidth - (parseFloat(ps.paddingLeft) || 0) - (parseFloat(ps.paddingRight) || 0); }
    var s = Math.min(1, maxH / h);
    if (availW > 0) s = Math.min(s, availW / w);
    inner.style.transformOrigin = '0 0';
    inner.style.transform = s < 1 ? 'scale(' + s + ')' : 'none';
    box.style.width = Math.ceil(w * s) + 1 + 'px';
    box.style.height = Math.ceil(h * s) + 1 + 'px';
  }
  function fitAll() { boxes.forEach(fit); }

  boxes.forEach(function (box) {
    if (window.MutationObserver) new MutationObserver(function () { fit(box); }).observe(box, { childList: true, subtree: true });
    if (window.ResizeObserver && box.firstElementChild) new ResizeObserver(function () { fit(box); }).observe(box.firstElementChild);
    box.addEventListener('load', function () { fit(box); }, true);
  });
  window.addEventListener('resize', fitAll);
  window.addEventListener('load', fitAll);
  fitAll();
})();
