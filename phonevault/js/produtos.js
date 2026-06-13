/*
  js/produtos.js
  - Base de produtos (array de objetos)
  - Utilitários (formatMoneyBRL)
  - Renderização de cards
  - Também expõe PRODUTOS e helpers no window
*/

(function () {
  const produtos = [
    {
      id: 1,
      nome: "iPhone 15 Pro",
      marca: "Apple",
      preco: 7999,
      imagem: "assets/images/iphone15.jpg",
      avaliacao: 4.8,
      specs: { tela: '6.1"', ram: '8GB', armazenamento: '256GB', camera: '48MP' }
    },
    {
      id: 2,
      nome: "Galaxy S24 Ultra",
      marca: "Samsung",
      preco: 6499,
      imagem: "assets/images/galaxy-s24-ultra.jpg",
      avaliacao: 4.7,
      specs: { tela: '6.8"', ram: '12GB', armazenamento: '256GB', camera: '200MP' }
    },
    {
      id: 3,
      nome: "Moto Edge 40 Pro",
      marca: "Motorola",
      preco: 3299,
      imagem: "assets/images/moto-edge-40-pro.jpg",
      avaliacao: 4.5,
      specs: { tela: '6.7"', ram: '12GB', armazenamento: '256GB', camera: '50MP' }
    },
    {
      id: 4,
      nome: "Redmi Note 13 Pro",
      marca: "Xiaomi",
      preco: 1999,
      imagem: "assets/images/redmi-note-13-pro.jpg",
      avaliacao: 4.4,
      specs: { tela: '6.67"', ram: '8GB', armazenamento: '256GB', camera: '200MP' }
    },
    {
      id: 5,
      nome: "Pixel 8 Pro",
      marca: "Google",
      preco: 5299,
      imagem: "assets/images/pixel-8-pro.jpg",
      avaliacao: 4.6,
      specs: { tela: '6.7"', ram: '12GB', armazenamento: '128GB', camera: '50MP' }
    },
    {
      id: 6,
      nome: "Galaxy A55",
      marca: "Samsung",
      preco: 2299,
      imagem: "assets/images/galaxy-a55.jpg",
      avaliacao: 4.3,
      specs: { tela: '6.6"', ram: '8GB', armazenamento: '128GB', camera: '50MP' }
    },
    {
      id: 7,
      nome: "iPhone 14",
      marca: "Apple",
      preco: 4599,
      imagem: "assets/images/iphone14.jpg",
      avaliacao: 4.6,
      specs: { tela: '6.1"', ram: '6GB', armazenamento: '128GB', camera: '12MP' }
    },
    {
      id: 8,
      nome: "Moto G84",
      marca: "Motorola",
      preco: 1499,
      imagem: "assets/images/moto-g84.jpg",
      avaliacao: 4.2,
      specs: { tela: '6.6"', ram: '8GB', armazenamento: '128GB', camera: '50MP' }
    }
  ];

  function formatMoneyBRL(value) {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  }

  function ratingToStars(avaliacao) {
    const full = Math.floor(avaliacao);
    const dec = avaliacao.toFixed(1).replace('.', ',');
    return `<span aria-hidden="true">${'★'.repeat(full)}</span><span class="rating-dec">${dec}</span>`;
  }

  function createProductCard(p) {
    const isFav = (window.favorites && window.favorites.has(String(p.id))) || false;
    const favIcon = isFav ? '♥' : '♡';

    const card = document.createElement('article');
    card.className = 'product-card';
    card.id = `produto-${p.id}`;

    card.innerHTML = `
      <div class="product-media">
        <img src="${p.imagem}" alt="${p.nome}" loading="lazy" />
        <button class="fav-btn" type="button" data-fav-id="${p.id}" aria-label="${isFav ? 'Remover favorito' : 'Adicionar favorito'}: ${p.nome}">
          <span aria-hidden="true">${favIcon}</span>
        </button>
      </div>
      <div class="product-body">
        <h3 class="product-name">${p.nome}</h3>
        <p class="product-brand">${p.marca}</p>
        <div class="rating">${ratingToStars(p.avaliacao)}</div>
        <div class="price-row">
          <span class="price">${formatMoneyBRL(p.preco)}</span>
          <span class="price-tag">Top</span>
        </div>
        <a class="btn btn-link" href="#" data-details-id="${p.id}">Ver detalhes</a>
      </div>
    `;

    return card;
  }

  function renderProducts(list, root) {
    if (!root) return;
    root.innerHTML = '';
    const frag = document.createDocumentFragment();
    list.forEach((p) => frag.appendChild(createProductCard(p)));
    root.appendChild(frag);
  }

  // Expor no window
  window.PRODUTOS = produtos;
  window.formatMoneyBRL = formatMoneyBRL;
  window.renderProducts = renderProducts;
  window.ratingToStars = ratingToStars;
})();

