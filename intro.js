/* Home page intro: the dollar face flips in like a coin, the tagline swings
   round it, then the face lands in the header logo. About 2.5 seconds.
   Plays once per visit. Any tap, key or scroll ends it. Never plays with
   reduced motion, or on a link to a section. Add ?intro to the address to replay. */
(function () {
  var root = document.documentElement;
  var replay = /[?&]intro\b/.test(location.search);
  var ART = 'images/web/tagline-800.webp';
  if (location.hash || !root.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    if (sessionStorage.getItem('aok-intro') && !replay) return;
    sessionStorage.setItem('aok-intro', '1');
  } catch (e) { if (!replay) return; }

  var box, over = false;
  var stops = ['pointerdown', 'wheel', 'touchmove'];
  root.classList.add('intro-wait');
  var art = new Image();
  art.src = ART;

  function end() {
    if (over) return;
    over = true;
    root.classList.remove('intro-wait');
    stops.forEach(function (s) { removeEventListener(s, end); });
    removeEventListener('keydown', key);
    if (box) box.remove();
  }
  /* Space would also scroll the page, so it only skips */
  function key(e) { if (e.key === ' ') e.preventDefault(); end(); }
  stops.forEach(function (s) { addEventListener(s, end, { passive: true }); });
  addEventListener('keydown', key);
  setTimeout(end, 6000);

  function play() {
    var logo = document.querySelector('.brand img');
    if (over || !logo) return end();
    box = document.createElement('div');
    box.className = 'intro';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div class="intro-bg"></div><div class="intro-stage"><img class="intro-less" alt="">' +
      '<img class="intro-more" alt=""><div class="intro-fly"><div class="intro-coin"><img alt=""><b><i></i></b></div></div></div>';
    box.querySelectorAll('img').forEach(function (i) { i.src = ART; });
    document.body.appendChild(box);
    root.classList.remove('intro-wait');

    var $ = function (c) { return box.querySelector('.intro-' + c); };
    var stage = $('stage').getBoundingClientRect(), l = logo.getBoundingClientRect();
    /* Where the same face sits inside the logo picture (448 x 244) */
    var dx = l.left + l.width * 0.473 - (stage.left + stage.width / 2);
    var dy = l.top + l.height * 0.389 - (stage.top + stage.height * 0.504);
    var size = (l.width * 0.167) / (stage.width * 0.33);
    var OUT = 1850;

    $('coin').animate([
      { transform: 'translateY(60vh) rotateY(-1080deg) scale(.3)', opacity: 0 },
      { opacity: 1, offset: 0.15 },
      { transform: 'none', opacity: 1 }
    ], { duration: 1000, easing: 'cubic-bezier(.16,.84,.3,1)', fill: 'both' });
    [['less', -70, 650], ['more', 70, 780]].forEach(function (t) {
      $(t[0]).animate([{ transform: 'rotate(' + t[1] + 'deg)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 550, delay: t[2], easing: 'cubic-bezier(.2,.9,.3,1.15)', fill: 'both' });
      $(t[0]).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, delay: OUT, fill: 'forwards' });
    });
    box.querySelector('i').animate([{ transform: 'translateX(-85%)' }, { transform: 'translateX(85%)' }],
      { duration: 650, delay: 1050, easing: 'ease-in-out', fill: 'both' });
    $('bg').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 480, delay: OUT + 80, fill: 'both' });
    /* Melt into the logo, so the stars don't vanish with a pop */
    $('fly').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, delay: OUT + 470, fill: 'forwards' });
    $('fly').animate([{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + size + ')' }],
      { duration: 620, delay: OUT, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'both' }).onfinish = end;
  }
  function ready() {
    /* If the art is slow, skip the intro instead of holding up the page */
    var late = setTimeout(end, 800);
    art.decode().then(function () { clearTimeout(late); play(); }, end);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
