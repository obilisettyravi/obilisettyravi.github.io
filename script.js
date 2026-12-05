(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal sections as they scroll into view.
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  }

  // Typing effect; the static text in the HTML is the fallback for reduced motion.
  var typed = document.getElementById('typed');
  if (typed && !reduceMotion) {
    var phrases = ['Real-Time Systems', 'Localization', 'HD Maps', 'Root Cause Analysis'];
    var phrase = 0;
    var chars = 0;
    var deleting = false;

    var tick = function () {
      var text = phrases[phrase];
      chars += deleting ? -1 : 1;
      typed.textContent = text.slice(0, chars);

      var delay = deleting ? 40 : 85;
      if (!deleting && chars === text.length) {
        deleting = true;
        delay = 1400;
      } else if (deleting && chars === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 350;
      }
      setTimeout(tick, delay);
    };

    typed.textContent = '';
    tick();
  }

  // Scroll progress bar.
  var bar = document.getElementById('progress');
  if (bar) {
    var queued = false;
    var update = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
      queued = false;
    };
    window.addEventListener('scroll', function () {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }
})();
