/* Craftline Studio: theme bootstrap.
   Loaded without `defer` so the right theme is applied before the first paint.
   Stores nothing; main.js saves the visitor's manual choice in localStorage("theme"). */
(function () {
  var root = document.documentElement;
  root.className = root.className.replace(/\bno-js\b/, 'js');

  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = prefersDark ? 'dark' : 'light';
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') theme = stored;
  } catch (error) {
    /* Storage can be blocked; fall back to the OS preference. */
  }
  root.setAttribute('data-theme', theme);
})();
