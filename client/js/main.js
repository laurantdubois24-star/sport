/* Home page — loads slogan + featured products */

const CATEGORY_ICONS = {
  /* Catégories ISantas */
  'Textiles':            '👕',
  'Équipements club':    '⚽',
  'Arbitrage':           '🏅',
  'Entraînement':        '🏃',
  'Accessoires':         '🎒',
  'Promotions':          '🔥',
  'Maillots nationaux':  '🏆',
  'Ballons':             '⚽',
  /* Sports génériques */
  'Football':            '⚽',
  'Basketball':          '🏀',
  'Tennis':              '🎾',
  'Running':             '👟',
  'Swimming':            '🏊',
  'Cycling':             '🚴',
  'Gym':                 '🏋️',
  'Boxing':              '🥊',
  'Volleyball':          '🏐',
  'Handball':            '🤾',
  'Rugby':               '🏉',
  'General':             '🏅',
};

async function loadSlogan() {
  try {
    const s = await apiFetch('/settings');
    const el = document.getElementById('heroSlogan');
    if (el && s.slogan) el.textContent = s.slogan;
  } catch { /* keep default text */ }
}

function productCardHTML(p) {
  const imgHTML = p.image
    ? `<img src="${imgSrc(p.image)}" alt="${p.name}" loading="lazy"
           onerror="this.parentElement.innerHTML='<span class=\\'placeholder\\'>🏅</span>'">`
    : `<span class="placeholder">🏅</span>`;

  return `
    <div class="product-card">
      <a href="product-detail.html?id=${p._id}" class="product-img">${imgHTML}</a>
      <div class="product-info">
        <div class="product-category">${p.category || 'General'}</div>
        <a href="product-detail.html?id=${p._id}">
          <div class="product-name">${p.name}</div>
        </a>
        <div class="product-desc">${p.description || ''}</div>
        <div class="product-footer">
          <span class="product-price">${formatPrice(p.price)}</span>
          ${p.stock > 0
            ? `<button class="btn btn-primary btn-sm" onclick='addToCart(${JSON.stringify(p)})'>+ Panier</button>`
            : `<span class="out-of-stock">Rupture de stock</span>`}
        </div>
      </div>
    </div>`;
}

async function loadFeaturedProducts() {
  try {
    const products = await apiFetch('/products?sort=');
    const grid     = document.getElementById('featuredProducts');
    if (!grid) return;

    const featured = products.slice(0, 8);
    if (!featured.length) {
      grid.innerHTML = '<div class="loading">Aucun produit disponible.</div>';
      return;
    }
    grid.innerHTML = featured.map(productCardHTML).join('');
    loadCategories(products);
  } catch (err) {
    document.getElementById('featuredProducts').innerHTML =
      '<div class="loading">Impossible de charger les produits.</div>';
  }
}

function loadCategories(products) {
  const catSet   = [...new Set(products.map(p => p.category).filter(Boolean))];
  const grid     = document.getElementById('categoriesGrid');
  if (!grid || !catSet.length) { if (grid) grid.parentElement.style.display = 'none'; return; }

  grid.innerHTML = catSet.map(cat => `
    <a href="products.html?category=${encodeURIComponent(cat)}" class="category-pill">
      <div class="cat-icon" data-cat="${cat}">${CATEGORY_ICONS[cat] || '🏅'}</div>
      <div class="cat-name">${cat}</div>
    </a>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  loadSlogan();
  loadFeaturedProducts();
});
