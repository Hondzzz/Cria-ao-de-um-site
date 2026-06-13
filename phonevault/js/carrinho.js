/*
  js/carrinho.js
  - Neste projeto, carrinho é usado para gerenciar FAVORITOS.
  - Persistência em localStorage
*/

(function () {
  const KEY = 'phonevault:favorites';

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return new Set(arr.map(String));
    } catch (e) {
      return new Set();
    }
  }

  function saveFavorites(set) {
    try {
      localStorage.setItem(KEY, JSON.stringify(Array.from(set)));
    } catch (e) {
      // silencioso
    }
  }

  const favorites = loadFavorites();

  function toggleFavorite(id) {
    const sid = String(id);
    if (favorites.has(sid)) favorites.delete(sid);
    else favorites.add(sid);

    saveFavorites(favorites);
  }

  // Botões coração dentro do grid
  function bindFavButtons() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fav-id]');
      if (!btn) return;
      e.preventDefault();

      const id = btn.getAttribute('data-fav-id');
      toggleFavorite(id);

      // atualiza ícone apenas no botão clicado (rápido)
      const isFav = favorites.has(String(id));
      const span = btn.querySelector('span[aria-hidden="true"]');
      if (span) span.textContent = isFav ? '♥' : '♡';
    });
  }

  // Função chamada pelo catalogo.js inline para re-renderizar ícones na UI
  function refreshGridUI() {
    // Se grid existir, apenas re-render para refletir estados.
    if (typeof window.__catalogState === 'undefined') return;
    const root = document.getElementById('productsGrid');
    if (!root) return;

    const list = window.__catalogState.listForRender || [];
    if (typeof window.renderProducts === 'function') {
      window.renderProducts(list, root);
    }

    bindFavButtons();
  }

  window.favorites = favorites;
  window.toggleFavorite = toggleFavorite;
  window.bindFavButtons = bindFavButtons;
  window.refreshGridUI = refreshGridUI;

  // inicializa binding
  document.addEventListener('DOMContentLoaded', () => bindFavButtons());
})();

