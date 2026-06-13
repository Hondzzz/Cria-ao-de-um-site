/*
  js/filtro.js
  - Filtros dinâmicos
  - Busca em tempo real (debounce)
  - Ordenação
  - Integra com renderização em js/produtos.js
*/

(function () {
  function debounce(fn, wait) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  function getSelectedBrands() {
    const sel = document.getElementById('marcaSelect');
    return sel ? sel.value : 'all';
  }

  function getMaxPrice() {
    const range = document.getElementById('priceRange');
    return range ? Number(range.value) : 9000;
  }

  function getOrder() {
    const sel = document.getElementById('orderSelect');
    return sel ? sel.value : 'asc';
  }

  function getSearch() {
    const input = document.getElementById('searchInput');
    return input ? input.value.trim().toLowerCase() : '';
  }

  function applyFilters(list) {
    const marca = getSelectedBrands();
    const maxPrice = getMaxPrice();
    const order = getOrder();
    const search = getSearch();

    let filtered = list.slice();

    if (marca !== 'all') {
      filtered = filtered.filter((p) => p.marca === marca);
    }

    filtered = filtered.filter((p) => p.preco <= maxPrice);

    if (search) {
      filtered = filtered.filter((p) => p.nome.toLowerCase().includes(search));
    }

    filtered.sort((a, b) => {
      if (order === 'asc') return a.preco - b.preco;
      return b.preco - a.preco;
    });

    return filtered;
  }

  function applyFavoritesMode(list) {
    const btn = document.getElementById('viewFavoritesBtn');
    if (!btn) return list;

    const isFavMode = btn.dataset.mode === 'favorites';
    if (!isFavMode) return list;

    return list.filter((p) => window.favorites && window.favorites.has(String(p.id)));
  }

  function updateResultsCount(list) {
    const el = document.getElementById('resultsCount');
    if (!el) return;
    el.textContent = `${list.length} produto(s) encontrado(s)`;
  }

  function syncPriceLabel() {
    const label = document.getElementById('priceMaxLabel');
    const range = document.getElementById('priceRange');
    if (!label || !range) return;
    label.textContent = window.formatMoneyBRL(Number(range.value));
  }

  function renderCurrent() {
    const root = document.getElementById('productsGrid');
    if (!root) return;

    let list = window.PRODUTOS || [];
    list = applyFilters(list);
    list = applyFavoritesMode(list);

    window.__catalogState = window.__catalogState || {};
    window.__catalogState.listForRender = list;

    window.renderProducts(list, root);

    updateResultsCount(list);

    // rebind favoritos após render
    if (typeof window.bindFavButtons === 'function') window.bindFavButtons();
  }

  function initCatalog() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    syncPriceLabel();

    const debounceSearch = debounce(() => renderCurrent(), 250);

    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.addEventListener('input', debounceSearch);

    const marcaSelect = document.getElementById('marcaSelect');
    if (marcaSelect) marcaSelect.addEventListener('change', () => renderCurrent());

    const range = document.getElementById('priceRange');
    if (range) {
      range.addEventListener('input', () => {
        syncPriceLabel();
        renderCurrent();
      });
    }

    const orderSelect = document.getElementById('orderSelect');
    if (orderSelect) orderSelect.addEventListener('change', () => renderCurrent());

    const favBtn = document.getElementById('viewFavoritesBtn');
    if (favBtn) {
      favBtn.dataset.mode = 'all';
      favBtn.addEventListener('click', () => {
        const isFavMode = favBtn.dataset.mode === 'favorites';
        favBtn.dataset.mode = isFavMode ? 'all' : 'favorites';
        favBtn.textContent = isFavMode ? 'Ver favoritos' : 'Mostrando favoritos';
        renderCurrent();
      });
    }

    // primeira renderização
    renderCurrent();
  }

  window.initCatalog = initCatalog;
  window.renderCurrentCatalog = renderCurrent;
})();

