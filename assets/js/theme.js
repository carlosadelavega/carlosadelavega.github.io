// Light/dark switch. Every visitor starts in light; a choice is remembered.
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme-switch');
  if (!button) return;

  function show() {
    var dark = root.dataset.theme === 'dark';
    button.setAttribute('aria-checked', String(dark));
    button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
  }
  button.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    show();
  });
  show();
  button.hidden = false;
})();
