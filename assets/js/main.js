(function () {
  var root = document.documentElement;

  // Menu mobile
  var menuBtn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav-principale');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.querySelector('.sr-only').textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
    });
  }

  // Thème clair / sombre (mémorisé dans ce navigateur)
  var themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      if (!current) current = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Bordure de l'en-tête au défilement + barre de lecture des articles
  var header = document.querySelector('.site-header');
  var bar = document.querySelector('.progress span');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Filtres de la page Projets
  var filtres = document.querySelector('.filtres');
  if (filtres) {
    filtres.hidden = false;
    var tuiles = document.querySelectorAll('.tuile');
    var vide = document.querySelector('[data-vide]');
    filtres.addEventListener('click', function (e) {
      var btn = e.target.closest('.filtre');
      if (!btn) return;
      var f = btn.getAttribute('data-filtre');
      filtres.querySelectorAll('.filtre').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      var visibles = 0;
      tuiles.forEach(function (t) {
        var ok = f === 'tous' || (' ' + t.getAttribute('data-themes') + ' ').indexOf(' ' + f + ' ') > -1;
        t.hidden = !ok;
        if (ok) visibles++;
      });
      if (vide) vide.hidden = visibles > 0;
    });
  }

  // Bouton Imprimer du CV
  var imprimer = document.querySelector('[data-imprimer]');
  if (imprimer) imprimer.addEventListener('click', function () { window.print(); });

  // Surligne en jaune tout texte [entre crochets] restant à compléter
  var main = document.getElementById('contenu');
  if (main) {
    var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!/\[[^\]]+\]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        if (n.parentNode.closest('mark, script, style, code, pre')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var frag = document.createDocumentFragment();
      n.nodeValue.split(/(\[[^\]]+\])/).forEach(function (part) {
        if (/^\[[^\]]+\]$/.test(part)) {
          var m = document.createElement('mark');
          m.className = 'a-completer';
          m.textContent = part;
          frag.appendChild(m);
        } else if (part) {
          frag.appendChild(document.createTextNode(part));
        }
      });
      n.parentNode.replaceChild(frag, n);
    });
  }
})();
