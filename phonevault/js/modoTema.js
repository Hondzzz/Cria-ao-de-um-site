/*
  js/modoTema.js
  - Botão para alternar entre modo escuro e claro
  - Persistência em localStorage
*/

(function () {
  const KEY = 'phonevault:theme';

  function applyTheme(theme) {
    const root = document.documentElement;
    root.dataset.theme = theme;
  }

  function loadTheme() {
    try {
      const t = localStorage.getItem(KEY);
      return t === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // ignore
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;

    const current = loadTheme();
    applyTheme(current);

    function setBtnLabel(theme) {
      btn.textContent = theme === 'dark' ? '☾ Modo escuro' : '☀ Modo claro';
    }

    setBtnLabel(current);

    btn.addEventListener('click', () => {
      const next = (document.documentElement.dataset.theme || 'dark') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      saveTheme(next);
      setBtnLabel(next);
    });
  }

  window.initThemeToggle = initThemeToggle;
})();

