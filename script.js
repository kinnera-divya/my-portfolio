// Mobile menu toggle
var btn = document.getElementById('menuBtn');
var menu = document.getElementById('menu');
btn.addEventListener('click', function () {
  var open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(function (a) {
  a.addEventListener('click', function () {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', false);
  });
});

// Scroll reveal animation
var items = document.querySelectorAll('section h2, .box, .item, .card, .certs li, .stat, .repo-strip, section > .container > p');
items.forEach(function (el, i) {
  el.classList.add('reveal');
  el.style.setProperty('--d', ((i % 4) * 0.1) + 's');
});
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
} else {
  items.forEach(function (el) { el.classList.add('show'); });
}

// Scroll progress bar + active menu link
var bar = document.createElement('div');
bar.id = 'progress';
document.body.appendChild(bar);
var links = document.querySelectorAll('#menu a');
var sections = document.querySelectorAll('main section');
function onScroll() {
  var h = document.documentElement;
  var max = h.scrollHeight - window.innerHeight;
  bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  var current = '';
  sections.forEach(function (s) {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  links.forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Nav condenses + back-to-top
var nav = document.querySelector('.nav');
var toTop = document.getElementById('toTop');
function onScroll2() {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  toTop.classList.toggle('on', window.scrollY > 500);
}
window.addEventListener('scroll', onScroll2, { passive: true });
onScroll2();

// Count-up stats
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function countUp(el) {
  var end = parseFloat(el.dataset.count);
  var dec = parseInt(el.dataset.dec || '0', 10);
  if (reduce) { el.textContent = end.toFixed(dec); return; }
  var start = null, dur = 1400;
  function step(t) {
    if (!start) start = t;
    var p = Math.min((t - start) / dur, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (end * eased).toFixed(dec);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var nums = document.querySelectorAll('.num[data-count]');
if ('IntersectionObserver' in window) {
  var io2 = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { countUp(e.target); io2.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  nums.forEach(function (n) { io2.observe(n); });
} else {
  nums.forEach(function (n) { n.textContent = parseFloat(n.dataset.count).toFixed(parseInt(n.dataset.dec || '0', 10)); });
}
