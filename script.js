document.addEventListener('DOMContentLoaded', function () {

  var nav = document.getElementById('nav');
  var hamburger = document.getElementById('hamburger');
  var overlay = document.getElementById('mobileOverlay');
  var navLinksEl = document.getElementById('navLinks');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    overlay.classList.toggle('active');
    if (overlay.classList.contains('active')) {
      overlay.innerHTML = '';
      var links = navLinksEl.querySelectorAll('a');
      links.forEach(function (link) {
        var a = document.createElement('a');
        a.href = link.href;
        a.textContent = link.textContent;
        a.addEventListener('click', closeMenu);
        overlay.appendChild(a);
      });
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  function closeMenu() {
    hamburger.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        var target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  var animEls = document.querySelectorAll('.anim-fade, .anim-slide, .anim-reveal');
  var staggerIndex = {};

  function checkAnimations() {
    animEls.forEach(function (el) {
      if (el.classList.contains('visible')) return;
      var rect = el.getBoundingClientRect();
      var windowH = window.innerHeight;
      if (rect.top < windowH * 0.88) {
        var delay = el.getAttribute('data-delay');
        if (delay) {
          setTimeout(function () {
            el.classList.add('visible');
          }, parseInt(delay));
        } else {
          var parent = el.parentElement;
          var parentId = parent ? (parent.id || parent.className) : 'root';
          if (!staggerIndex[parentId]) staggerIndex[parentId] = 0;
          var stagger = staggerIndex[parentId] * 80;
          staggerIndex[parentId]++;
          setTimeout(function () {
            el.classList.add('visible');
          }, stagger);
        }
      }
    });
  }

  window.addEventListener('scroll', checkAnimations);
  checkAnimations();

  var counted = false;
  var statNumbers = document.querySelectorAll('.stat-number');

  function countUp() {
    if (counted) return;
    var firstStat = document.querySelector('.hero-stats');
    if (!firstStat) return;
    var rect = firstStat.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      counted = true;
      statNumbers.forEach(function (el) {
        var target = parseInt(el.getAttribute('data-count'));
        var duration = 1800;
        var start = 0;
        var startTime = null;

        function animate(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            el.textContent = target;
          }
        }
        requestAnimationFrame(animate);
      });
    }
  }

  window.addEventListener('scroll', countUp);
  countUp();

  var filterBtns = document.querySelectorAll('.filter-btn');
  var portfolioItems = document.querySelectorAll('.portfolio-item');
  var grid = document.getElementById('portfolioGrid');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var filter = btn.getAttribute('data-filter');

      portfolioItems.forEach(function (item) {
        if (filter === 'all' || item.getAttribute('data-cat') === filter) {
          item.classList.remove('hidden');
          item.style.position = 'relative';
          item.style.display = '';
        } else {
          item.classList.add('hidden');
          setTimeout(function () {
            if (item.classList.contains('hidden')) {
              item.style.display = 'none';
            }
          }, 400);
        }
      });
    });
  });

  var formSubmit = document.getElementById('formSubmit');
  formSubmit.addEventListener('click', function () {
    var nombre = document.getElementById('formNombre').value.trim();
    var whatsapp = document.getElementById('formWhatsapp').value.trim();
    var estilo = document.getElementById('formEstilo').value;
    var idea = document.getElementById('formIdea').value.trim();

    if (!nombre) {
      shakeField('formNombre');
      return;
    }
    if (!whatsapp) {
      shakeField('formWhatsapp');
      return;
    }

    var msg = 'Hola Charlie, soy *' + nombre + '* y me interesa agendar una cita para un tatuaje.\n\n';
    if (estilo) msg += '*Estilo:* ' + estilo + '\n';
    if (whatsapp) msg += '*Mi WhatsApp:* ' + whatsapp + '\n';
    if (idea) msg += '*Mi idea:* ' + idea + '\n';
    msg += '\n¡Quedo atento a tu respuesta!';

    var encoded = encodeURIComponent(msg);
    window.open('https://wa.me/59171170228?text=' + encoded, '_blank');
  });

  function shakeField(id) {
    var el = document.getElementById(id);
    el.style.borderColor = '#ef4444';
    el.style.transition = 'transform 0.1s';
    el.style.transform = 'translateX(-6px)';
    setTimeout(function () { el.style.transform = 'translateX(6px)'; }, 100);
    setTimeout(function () { el.style.transform = 'translateX(-4px)'; }, 200);
    setTimeout(function () { el.style.transform = 'translateX(4px)'; }, 300);
    setTimeout(function () { el.style.transform = 'translateX(0)'; }, 400);
    el.focus();
    el.addEventListener('input', function handler() {
      el.style.borderColor = '';
      el.removeEventListener('input', handler);
    });
  }

});