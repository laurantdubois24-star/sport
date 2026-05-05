/* Products listing page */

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
            ? `<button class="btn btn-primary btn-sm" onclick='addToCart(${JSON.stringify(p)})'>+ Cart</button>`
            : `<span class="out-of-stock">Out of stock</span>`}
        </div>
      </div>
    </div>`;
}

async function loadProducts() {
  const search   = document.getElementById('searchInput')?.value.trim() || '';
  const category = document.getElementById('categoryFilter')?.value || '';
  const sort     = document.getElementById('sortFilter')?.value || '';

  const params = new URLSearchParams();
  if (search)   params.set('search', search);
  if (category) params.set('category', category);
  if (sort)     params.set('sort', sort);

  const grid  = document.getElementById('productsGrid');
  const empty = document.getElementById('emptyState');
  grid.innerHTML = '<div class="loading">Loading…</div>';

  try {
    const products = await apiFetch('/products?' + params.toString());
    if (!products.length) {
      grid.innerHTML = '';
      if (empty) empty.style.display = 'block';
      return;
    }
    if (empty) empty.style.display = 'none';
    grid.innerHTML = products.map(productCardHTML).join('');
  } catch {
    grid.innerHTML = '<div class="loading">Failed to load products. Is the server running?</div>';
  }
}

async function populateCategoryFilter(selectedCategory) {
  try {
    const products = await apiFetch('/products');
    const cats     = [...new Set(products.map(p => p.category).filter(Boolean))];
    const sel      = document.getElementById('categoryFilter');
    cats.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c; opt.textContent = c;
      if (c === selectedCategory) opt.selected = true;
      sel.appendChild(opt);
    });
  } catch { /* ignore */ }
}

function applyFilters() { loadProducts(); }

// Support ?category= and ?search= from URL
function readUrlParams() {
  const p = new URLSearchParams(location.search);
  const catParam    = p.get('category');
  const searchParam = p.get('search');
  if (catParam && document.getElementById('categoryFilter'))
    document.getElementById('categoryFilter').value = catParam;
  if (searchParam && document.getElementById('searchInput'))
    document.getElementById('searchInput').value = searchParam;
  return catParam;
}

document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  const cat = readUrlParams();
  await populateCategoryFilter(cat);
  loadProducts();

  // Enter key on search
  document.getElementById('searchInput')?.addEventListener('keyup', e => {
    if (e.key === 'Enter') applyFilters();
  });
});
