# PhoneVault

Site completo (vitrine/catálogo + landing + contato) para smartphones — feito em **HTML/CSS/JS vanilla**.

## Estrutura
- `index.html` — Landing page (hero, destaques, benefícios, countdown, footer)
- `catalogo.html` — Catálogo com filtros, ordenação, busca, modal de detalhes e favoritos (localStorage)
- `contato.html` — Form com validação, feedback visual e persistência em `localStorage` + painel de últimos registros
- `css/` — `reset.css`, `style.css`, `responsive.css`
- `js/` — `produtos.js`, `filtro.js`, `carrinho.js`, `contato.js`
- `assets/` — imagens e ícones (SVGs/placeholder)

## Como rodar
1. Abra os arquivos diretamente no navegador:
   - `phonevault/index.html`
   - `phonevault/catalogo.html`
   - `phonevault/contato.html`

> Observação: como não há backend, favoritos e mensagens usam `localStorage`.

## Testes rápidos (funcionalidades)
### Landing (`index.html`)
- Countdown regressivo em tempo real

### Catálogo (`catalogo.html`)
- Filtrar por marca
- Ajustar faixa de preço
- Ordenar por preço
- Buscar por nome em tempo real (com debounce)
- Favoritar (coração) — persiste no `localStorage`
- Modal com especificações completas

### Contato (`contato.html`)
- Validações obrigatórias e e-mail
- Mensagens persistem no `localStorage`
- Painel mostra os últimos envios

