/* Storytime Buddy campaign, version 2. Sections match index.html (A to J). */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };

  /* A. theme toggle */
  var root = document.documentElement, tb = $('#theme');
  function isDark() { var t = root.getAttribute('data-theme'); return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
  function label() { tb.textContent = isDark() ? 'Light' : 'Dark'; }
  tb.onclick = function () { root.setAttribute('data-theme', isDark() ? 'light' : 'dark'); label(); };
  label();

  /* B. headline: words rise in one by one */
  var h1 = $('#h1'), words = h1.textContent.trim().split(' ');
  h1.setAttribute('aria-label', h1.textContent.trim());
  h1.innerHTML = words.map(function (w, i) {
    var s = '<span aria-hidden="true" style="--i:' + i + '">' + w + '</span>';
    return w === 'safely.' ? '<em>' + s + '</em>' : s;
  }).join(' ');

  /* B. hero tablet plays Tell, Spark, Draw, Read. The step cards follow. */
  var heroImgs = $$('#heroGlass img'), dots = $$('#dots i'), steps = $$('#steps .step'), cap = $('#heroCap'),
      caps = ['Tell: speak or type', 'Spark: ideas marked "AI helped"', 'Draw: sketch the scene', 'Read: saved privately'],
      cur = 0, timer = null, paused = false;
  function show(i) {
    cur = i;
    heroImgs.forEach(function (e, k) { e.classList.toggle('on', k === i); });
    dots.forEach(function (e, k) { e.classList.toggle('on', k === i); });
    steps.forEach(function (e, k) { e.classList.toggle('on', k === i); });
    cap.textContent = caps[i];
  }
  function loop() { clearInterval(timer); if (reduce || paused) return; timer = setInterval(function () { show((cur + 1) % 4); }, 3800); }
  steps.forEach(function (s) { s.onclick = function () { show(+s.dataset.i); loop(); }; });
  var tab = $('.tablet');
  tab.onmouseenter = function () { paused = true; clearInterval(timer); };
  tab.onmouseleave = function () { paused = false; loop(); };
  show(0); loop();

  /* C, E, H. numbers count up when they scroll into view (the final number is already in the HTML) */
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var el = e.target, end = +el.dataset.n, pre = el.dataset.pre || '', t0 = performance.now();
        (function tick(t) {
          var p = Math.min(1, (t - t0) / 900);
          el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: .6 });
    $$('[data-n]').forEach(function (b) { io.observe(b); });
  }

  /* F. demo walkthrough: real screens, a tap marker and a caption for each step */
  var scenes = [
    { t: 'A child picks Press to talk or Type my story. English and Dutch are one tap away.', x: 29, y: 57, d: 4200 },
    { t: 'Stuck? Three short ideas pop up, each marked "AI helped". The child can pick one or tap No thanks.', x: 45, y: 66, d: 4600 },
    { t: 'Are these your words? The child taps to change them and chooses who is on the page: Pip or Luna.', x: 50, y: 93, d: 4600 },
    { t: 'The child sketches the scene with simple brushes, then taps "Done, make my picture".', x: 50, y: 93, d: 4200 },
    { t: "If a picture can't be made, the child sees a kind message. Their words are still here.", x: 50, y: 58, d: 4600 },
    { t: 'The finished book is named and saved privately on the iPad.', x: 63, y: 79, d: 4200 }
  ];
  var dImgs = $$('#demoGlass img'), ch = $$('#chap li'), say = $('#say'), prog = $('#prog'), tap = $('#tap'),
      pb = $('#play'), di = 0, dt = null, dplay = !reduce, inView = false;
  function dshow(i) {
    di = i;
    var s = scenes[i];
    dImgs.forEach(function (e, k) { e.classList.toggle('on', k === i); });
    ch.forEach(function (e, k) { e.classList.toggle('on', k === i); });
    say.textContent = s.t;
    prog.style.transition = 'none'; prog.style.transform = 'scaleX(0)'; void prog.offsetWidth;
    tap.classList.remove('go'); tap.style.left = s.x + '%'; tap.style.top = s.y + '%'; void tap.offsetWidth;
    clearTimeout(dt);
    if (dplay && inView) {
      prog.style.transition = 'transform ' + s.d + 'ms linear'; prog.style.transform = 'scaleX(1)';
      tap.classList.add('go');
      dt = setTimeout(function () { dshow((di + 1) % scenes.length); }, s.d);
    }
  }
  ch.forEach(function (c) { c.onclick = function () { dshow(+c.dataset.i); }; });
  pb.onclick = function () { dplay = !dplay; pb.textContent = dplay ? 'Pause' : 'Play'; dshow(di); };
  pb.textContent = dplay ? 'Pause' : 'Play';
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; dshow(di); }, { threshold: .35 }).observe($('#stage'));
  } else { inView = true; dshow(0); }

  /* G. safety checks light up one after another */
  var nodes = $$('#pipe .node'), ni = 0, nt = null;
  function nshow() { nodes.forEach(function (n, k) { n.classList.toggle('on', k <= ni); }); }
  function nloop() {
    clearInterval(nt);
    if (reduce) { ni = 3; nshow(); return; }
    nt = setInterval(function () { ni = ni >= 3 ? 0 : ni + 1; nshow(); }, 1500);
  }
  nshow();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) nloop(); else clearInterval(nt); }, { threshold: .3 }).observe($('#pipe'));
  } else { ni = 3; nshow(); }
})();
