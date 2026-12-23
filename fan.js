// Hero cover fan: drag/swipe, click, arrow keys and dots flip through the three books, in an endless loop.
// The front cover links to its book page; a cover at the back comes to the front when clicked.
// A hint nudge after 1 s and a 5 s auto-advance run until the visitor touches the fan.
(function () {
  var fan = document.querySelector('.fan');
  if (!fan) return;
  var cards = Array.prototype.slice.call(fan.querySelectorAll('a'));
  var dotsBox = document.querySelector('.fan-dots');
  var dots = dotsBox ? Array.prototype.slice.call(dotsBox.querySelectorAll('button')) : [];
  var n = cards.length;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var SHIFT = 36.2;   // side covers sit this % of a cover's width off centre (the original 21% of the fan)
  var DROP = 40;      // px the side covers sit lower than the front one
  var TILT = 9;       // deg
  var pos = 1;        // continuous position: the cover at index pos % n is in front (Little Village first)
  var anim = null;
  var touched = false;
  var timer = null;

  function mod(a, m) { return ((a % m) + m) % m; }
  function front() { return mod(Math.round(pos), n); }

  function render() {
    for (var i = 0; i < n; i++) {
      var d = mod(i - pos + n / 2, n) - n / 2;   // offset from front, in (-1.5, 1.5]
      var a = Math.abs(d), s = d < 0 ? -1 : 1;
      var x, r, k = 1, side;
      if (a <= 1) { x = d * SHIFT; r = d * TILT; side = d; }
      else {   // past the side slot: tuck in behind the front cover, so the loop has no jump
        var t = (a - 1) / (n / 2 - 1);
        x = s * SHIFT * (1 - t); r = s * TILT * (1 - t); k = 1 - 0.08 * t; side = s * (1 - t);
      }
      var st = cards[i].style;
      st.setProperty('--x', x.toFixed(2) + '%');
      st.setProperty('--y', (Math.min(a, 1) * DROP).toFixed(1) + 'px');
      st.setProperty('--r', r.toFixed(2) + 'deg');
      st.setProperty('--k', k.toFixed(3));
      st.setProperty('--side', side.toFixed(3));
      st.zIndex = 10 - Math.round(a * 4);
    }
    var f = front();
    cards.forEach(function (c, i) { c.tabIndex = i === f ? 0 : -1; });
    dots.forEach(function (b, i) { b.setAttribute('aria-current', i === f ? 'true' : 'false'); });
  }

  function animateTo(target, ms, done) {
    if (anim) cancelAnimationFrame(anim);
    anim = null;
    if (reduce || ms <= 0) { pos = target; render(); if (done) done(); return; }
    var from = pos, t0 = performance.now();
    (function step(now) {
      var t = Math.min(1, (now - t0) / ms);
      pos = from + (target - from) * (1 - Math.pow(1 - t, 3));   // ease-out cubic
      render();
      if (t < 1) anim = requestAnimationFrame(step);
      else { anim = null; pos = target; render(); if (done) done(); }
    })(t0);
  }

  function goTo(i) {   // bring cover i to the front by the shorter way round
    var diff = mod(i - Math.round(pos), n);
    if (diff > n / 2) diff -= n;
    animateTo(Math.round(pos) + diff, 420);
  }
  function step(dir) { animateTo(Math.round(pos) + dir, 420); }

  function stopAuto() {
    touched = true;
    if (timer) { clearInterval(timer); timer = null; }
  }

  // --- drag / swipe ---------------------------------------------------------
  var down = null, dragged = false, suppressClick = false;

  fan.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    stopAuto();
    if (anim) { cancelAnimationFrame(anim); anim = null; }
    down = { x: e.clientX, y: e.clientY, pos: pos, id: e.pointerId, mode: null,
             w: cards[0].offsetWidth, hist: [{ x: e.clientX, t: e.timeStamp }] };
    dragged = false;
  });

  fan.addEventListener('pointermove', function (e) {
    if (!down || e.pointerId !== down.id) return;
    var dx = e.clientX - down.x, dy = e.clientY - down.y;
    if (!down.mode) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      down.mode = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (down.mode === 'y') { down = null; return; }   // vertical: leave it to page scrolling
      dragged = true;
      fan.classList.add('dragging');
      try { fan.setPointerCapture(e.pointerId); } catch (err) {}
    }
    e.preventDefault();
    var p = down.pos - dx / (down.w * 0.6);
    pos = Math.max(down.pos - 1, Math.min(down.pos + 1, p));   // one book per swipe
    render();
    down.hist.push({ x: e.clientX, t: e.timeStamp });
    if (down.hist.length > 5) down.hist.shift();
  });

  function release(e) {
    if (!down || e.pointerId !== down.id) return;
    var d = down; down = null;
    fan.classList.remove('dragging');
    if (!dragged) return;
    suppressClick = true;
    setTimeout(function () { suppressClick = false; }, 350);
    // flick speed over the last 100 ms only, so a drag that stopped before letting go is not a flick
    var h = d.hist.filter(function (p) { return e.timeStamp - p.t < 100; }), v = 0;
    if (h.length > 1) {
      var a = h[0], b = h[h.length - 1];
      if (b.t > a.t) v = (b.x - a.x) / (b.t - a.t);   // px per ms
    }
    var delta = pos - d.pos, base = Math.round(d.pos), target = base;
    if (delta > 0.2 || (v < -0.4 && delta > 0.08)) target = base + 1;
    else if (delta < -0.2 || (v > 0.4 && delta < -0.08)) target = base - 1;
    animateTo(target, 380);
  }
  fan.addEventListener('pointerup', release);
  fan.addEventListener('pointercancel', function (e) {
    if (down && e.pointerId === down.id && dragged) release(e);
    else down = null;
    fan.classList.remove('dragging');
  });

  // --- click / tap, keyboard, dots -------------------------------------------
  cards.forEach(function (c, i) {
    c.addEventListener('dragstart', function (e) { e.preventDefault(); });
    c.addEventListener('click', function (e) {
      if (suppressClick) { e.preventDefault(); return; }   // the end of a drag is not a click
      if (i !== front()) { e.preventDefault(); stopAuto(); goTo(i); }
      // the front cover follows its link to the book page
    });
  });

  fan.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    stopAuto();
    step(e.key === 'ArrowRight' ? 1 : -1);
    cards[mod(Math.round(pos) + (e.key === 'ArrowRight' ? 1 : -1), n)].focus({ preventScroll: true });
  });
  fan.addEventListener('focusin', stopAuto);   // never move what a keyboard user is on

  dots.forEach(function (b, i) {
    b.addEventListener('click', function () { stopAuto(); goTo(i); });
  });
  if (dotsBox) {
    dotsBox.hidden = false;
    dotsBox.addEventListener('pointerdown', stopAuto);
  }

  fan.classList.add('ready');
  render();

  // --- hint, then auto-advance --------------------------------------------------
  if (reduce) return;
  var started = false;
  function start() {
    if (started || touched) return;
    started = true;
    setTimeout(function () {
      if (touched) return;
      var base = Math.round(pos);
      animateTo(base + 0.28, 450, function () {
        if (!touched) animateTo(base, 550);
      });
      timer = setInterval(function () {
        if (touched || document.hidden || !visible) return;
        step(1);
      }, 5000);
    }, 1000);
  }
  var visible = true;
  if ('IntersectionObserver' in window) {
    visible = false;
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start();
    }, { threshold: 0.5 }).observe(fan);
  } else start();
})();
