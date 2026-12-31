/* Adds previous/next buttons, dots and a count to each .gallery.
   Without this script the gallery is still a swipeable row of photos. */
document.querySelectorAll('.gallery').forEach(function (gallery) {
  var frame = gallery.querySelector('.gallery-frame');
  var track = gallery.querySelector('.gallery-track');
  var total = track.children.length;
  var current = 0;
  if (total < 2) return;

  function button(className, label, text, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = className;
    b.setAttribute('aria-label', label);
    b.textContent = text;
    b.addEventListener('click', onClick);
    return b;
  }
  function goTo(n) {
    track.scrollTo({ left: ((n + total) % total) * track.clientWidth });
  }

  var foot = document.createElement('div');
  foot.className = 'gallery-foot';
  var dots = document.createElement('div');
  dots.className = 'gallery-dots';
  for (var i = 0; i < total; i++) {
    (function (n) {
      dots.appendChild(button('', 'Photo ' + (n + 1) + ' of ' + total, '', function () { goTo(n); }));
    })(i);
  }
  var count = document.createElement('p');
  count.className = 'gallery-count';
  count.setAttribute('role', 'status');
  foot.append(dots, count);

  frame.append(
    button('gallery-btn gallery-prev', 'Previous photo', '\u2190', function () { goTo(current - 1); }),
    button('gallery-btn gallery-next', 'Next photo', '\u2192', function () { goTo(current + 1); })
  );
  gallery.append(foot);

  function show(n) {
    current = n;
    count.textContent = (n + 1) + ' of ' + total;
    Array.prototype.forEach.call(dots.children, function (dot, i) {
      if (i === n) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }
  track.addEventListener('scroll', function () {
    var n = Math.round(track.scrollLeft / track.clientWidth);
    if (n !== current) show(n);
  }, { passive: true });
  show(0);
});
