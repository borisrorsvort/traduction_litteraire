// Visionneuse légère pour la galerie (/galerie/) : <dialog> natif, sans dépendance.
// Sans JS, chaque vignette reste un lien vers l'image en grand.
(function () {
  var dialog = document.querySelector('[data-lightbox]');
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-gallery-link]'));
  if (!dialog || !links.length || typeof dialog.showModal !== 'function') return;

  var img = dialog.querySelector('[data-lightbox-img]');
  var caption = dialog.querySelector('[data-lightbox-caption]');
  var current = 0;
  var opener = null;

  function show(i) {
    current = (i + links.length) % links.length;
    var link = links[current];
    var thumb = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    var text = link.getAttribute('data-caption') || '';
    var credit = link.getAttribute('data-credit');
    caption.textContent = credit ? text + ' — ' + credit : text;
    caption.hidden = !caption.textContent;
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      opener = link;
      show(i);
      dialog.showModal();
      document.documentElement.classList.add('lightbox-open');
    });
  });

  dialog.querySelector('[data-lightbox-close]').addEventListener('click', function () { dialog.close(); });
  dialog.querySelector('[data-lightbox-prev]').addEventListener('click', function () { show(current - 1); });
  dialog.querySelector('[data-lightbox-next]').addEventListener('click', function () { show(current + 1); });

  // Clic sur le fond (hors photo et boutons) : fermer
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { show(current - 1); }
    else if (e.key === 'ArrowRight') { show(current + 1); }
  });

  // Glisser horizontal sur mobile
  var startX = null;
  dialog.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });

  // Échap ou fermeture : rendre le focus à la vignette
  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('lightbox-open');
    if (opener) opener.focus();
  });
})();
