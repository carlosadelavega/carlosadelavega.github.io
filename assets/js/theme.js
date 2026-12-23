// Light/dark switch. The page follows the device until the visitor chooses.
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme-switch');
  var device = window.matchMedia('(prefers-color-scheme: dark)');
  if (!button) return;

  function isDark() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : device.matches;
  }
  function label() {
    var text = isDark() ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', text);
    button.title = text;
  }
  button.addEventListener('click', function () {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    label();
  });
  device.addEventListener('change', label);
  label();
  button.hidden = false;
})();
