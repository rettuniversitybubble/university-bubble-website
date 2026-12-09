// Home page motion. Everything here is decoration: the page reads fine without it.
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var root = document.documentElement;
  root.classList.add('js');
  if (still) return;

  // --- title: split into letters so each can carry its own weight ---
  var title = document.getElementById('title');
  var letters = [];
  title.querySelectorAll('span').forEach(function (word) {
    var text = word.textContent;
    word.textContent = '';
    word.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < text.length; i++) {
      var ch = document.createElement('i');
      ch.textContent = text[i];
      ch.style.setProperty('--d', (letters.length * 45) + 'ms');
      word.appendChild(ch);
      letters.push(ch);
    }
  });
  // start thin, then swell to full weight letter by letter
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { title.classList.add('in'); });
  });

  var mx = -9999, my = -9999;
  if (finePointer) {
    window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
  }

  // --- elements driven by scroll ---
  var wall = document.querySelector('.wallpaper');
  var lock = document.querySelector('.lock');
  var px = 0, py = 0; // eased cursor offset for the wallpaper

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function frame() {
    var h = window.innerHeight;
    var y = window.scrollY;

    // hero: as you scroll away the title thins and spreads, wallpaper lags behind
    var away = clamp(y / (h * 0.8), 0, 1);
    var tx = finePointer && mx > -1 ? (mx / window.innerWidth - 0.5) : 0;
    var ty = finePointer && my > -1 ? (my / h - 0.5) : 0;
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    if (wall && y < h * 1.2) {
      wall.style.transform = 'translate3d(' + (px * -30).toFixed(1) + 'px,' + (y * 0.35 + py * -30).toFixed(1) + 'px,0)';
    }
    if (lock) lock.style.setProperty('--fade', away.toFixed(3));

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
