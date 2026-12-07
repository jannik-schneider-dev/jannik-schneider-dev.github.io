// Lightbox for screenshots: tap/click an image in .zoom to see it larger; tap anywhere, the x button or Esc closes it.
(function () {
  var imgs = document.querySelectorAll('.zoom img');
  if (!imgs.length) return;
  var box = document.createElement('div');
  box.className = 'lb';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  var big = document.createElement('img');
  var close = document.createElement('button');
  close.type = 'button';
  close.className = 'lb-x';
  close.textContent = '\u00d7';
  box.appendChild(big);
  box.appendChild(close);
  document.body.appendChild(box);
  var last = null;
  function open(img) {
    last = img;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.setAttribute('aria-label', img.alt);
    close.setAttribute('aria-label', document.documentElement.lang === 'de' ? 'Schlie\u00dfen' : 'Close');
    box.hidden = false;
    document.body.classList.add('lb-open');
    close.focus();
  }
  function shut() {
    box.hidden = true;
    big.removeAttribute('src');
    document.body.classList.remove('lb-open');
    if (last) last.focus();
  }
  Array.prototype.forEach.call(imgs, function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });
  box.addEventListener('click', shut);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) shut(); });
})();
