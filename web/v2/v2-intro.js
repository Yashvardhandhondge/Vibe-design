/* VIBE v2 — S0 intro breath + FLIP-flyvning av merket inn på plass i heroen (plain JS: maler før React/Babel) */
(function () {
  var root = document.documentElement, intro = document.getElementById('v2-intro');
  if (!intro) { root.classList.remove('v2-intro'); root.classList.add('v2-go'); return; }
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var slot = document.getElementById('in-mark-slot');
  try {
    if (localStorage.getItem('vibe_lang_v1') === 'en') {
      var ln = document.querySelector('#v2-intro .in-line');
      if (ln) ln.textContent = 'breathe in. breathe out.';
    }
  } catch (e) {}
  var night = root.getAttribute('data-stemning') === 'night';
  var src = night ? 'assets/vibe-mark.png' : 'assets/vibe-logo.png';
  slot.innerHTML = '<img src="' + src + '" width="110" height="110" alt="VIBE" style="display:block;object-fit:contain">';

  var done = false;
  function shell() {
    root.classList.remove('v2-intro'); root.classList.add('v2-go');
  }
  function plain() {
    intro.classList.add('done');
    setTimeout(function () { if (intro.parentNode) intro.parentNode.removeChild(intro); }, 700);
  }
  /* venter på at heroens merke finnes (React monterer etter Babel) */
  function waitTarget(cb, tries) {
    var t = document.querySelector('.hero-mark img');
    if (t && t.getBoundingClientRect().width > 8) return cb(t);
    if ((tries || 0) > 40) return cb(null);
    setTimeout(function () { waitTarget(cb, (tries || 0) + 1); }, 40);
  }
  function fly() {
    var from = slot.querySelector('img');
    waitTarget(function (target) {
      if (!from || !target) return plain();
      var lock = target.parentNode;                 /* .hero-mark */
      lock.style.animation = 'none'; lock.style.opacity = '1';
      var word = lock.children[1];
      if (word) { word.style.opacity = '0'; word.style.transition = 'opacity .55s var(--ease-calm)'; }
      target.style.opacity = '0';
      var a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
      var f = document.createElement('img');
      f.src = from.src; f.alt = '';
      f.style.cssText = 'position:fixed;left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height +
        'px;object-fit:contain;z-index:10000;pointer-events:none;transform-origin:top left;' +
        'filter:' + (getComputedStyle(target).filter || 'none') + ';' +
        'transition:transform 1.05s var(--ease-calm),opacity .28s linear';
      document.body.appendChild(f);
      from.style.visibility = 'hidden';
      intro.classList.add('done');
      var sc = b.width / a.width;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          f.style.transform = 'translate(' + (b.left - a.left) + 'px,' + (b.top - a.top) + 'px) scale(' + sc + ')';
        });
      });
      setTimeout(function () { if (word) word.style.opacity = '1'; }, 620);
      setTimeout(function () {
        target.style.transition = 'opacity .25s linear'; target.style.opacity = '1';
        f.style.opacity = '0';
        setTimeout(function () {
          if (f.parentNode) f.parentNode.removeChild(f);
          if (intro.parentNode) intro.parentNode.removeChild(intro);
          target.style.transition = ''; lock.style.animation = '';
          if (word) { word.style.transition = ''; word.style.opacity = ''; }
        }, 300);
      }, 1060);
    });
  }
  function finish() { if (done) return; done = true; shell(); fly(); }
  if (reduce) { done = true; shell(); intro.style.display = 'none'; if (intro.parentNode) intro.parentNode.removeChild(intro); return; }
  var t = setTimeout(finish, 2400);
  addEventListener('click', function () { clearTimeout(t); finish(); }, { once: true });
  addEventListener('keydown', function () { clearTimeout(t); finish(); }, { once: true });
})();
