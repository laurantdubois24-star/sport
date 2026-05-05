/* Product detail page */

let currentProduct = null;
let qty = 1;

function setQty(n) {
  qty = Math.max(1, n);
  document.getElementById('qtyDisplay').textContent = qty;
}

async function loadProduct() {
  const id       = new URLSearchParams(location.search).get('id');
  const wrap     = document.getElementById('productDetail');

  if (!id) { wrap.innerHTML = '<p>Product not found.</p>'; return; }

  try {
    currentProduct = await apiFetch(`/products/${id}`);
    document.title = `${currentProduct.name} – SportZone`;

    const imgHTML = currentProduct.image
      ? `<img src="${imgSrc(currentProduct.image)}" alt="${currentProduct.name}"
             onerror="this.parentElement.innerHTML='<span class=\\'placeholder\\'>🏅</span>'">`
      : `<span class="placeholder">🏅</span>`;

    const inStock = currentProduct.stock > 0;

    wrap.innerHTML = `
      <div class="detail-img-wrap">${imgHTML}</div>
      <div class="detail-info">
        <div class="detail-category">${currentProduct.category || 'General'}</div>
        <h1 class="detail-name">${currentProduct.name}</h1>
        <div class="detail-price">${formatPrice(currentProduct.price)}</div>
        <p class="detail-desc">${currentProduct.description || 'No description available.'}</p>
        <div class="detail-meta">
          <span>Category: <strong>${currentProduct.category || '—'}</strong></span>
          <span>Stock: <strong ${inStock ? '' : 'style="color:var(--accent)"'}>
            ${inStock ? currentProduct.stock + ' available' : 'Out of Stock'}
          </strong></span>
        </div>

        ${inStock ? `
          <div class="qty-row">
            <button class="qty-btn" onclick="setQty(qty - 1)">−</button>
            <span class="qty-display" id="qtyDisplay">1</span>
            <button class="qty-btn" onclick="setQty(qty + 1)">+</button>
            <span style="color:var(--text-light);font-size:.9rem">max ${currentProduct.stock}</span>
          </div>
          <button class="btn btn-primary btn-lg" onclick="handleAddToCart()">
            🛒 Add to Cart
          </button>
        ` : `
          <button class="btn btn-outline btn-lg" disabled style="opacity:.5;cursor:not-allowed">
            Out of Stock
          </button>
        `}
      </div>`;
  } catch {
    wrap.innerHTML = '<p>Failed to load product. Please try again.</p>';
  }
}

function handleAddToCart() {
  if (!currentProduct) return;
  const maxQty = Math.min(qty, currentProduct.stock);
  addToCart(currentProduct, maxQty);
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  loadProduct();
});
