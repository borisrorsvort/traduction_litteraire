// Menu mobile : bascule du menu principal (le JS de Bootstrap n'est pas chargé).
(function () {
  var toggle = document.querySelector('.navbar-toggle');
  if (!toggle) return;
  var menu = document.querySelector(toggle.getAttribute('data-target'));
  if (!menu) return;
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('in');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.classList.toggle('collapsed', !open);
  });
})();
