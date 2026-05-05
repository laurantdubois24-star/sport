/* Cart — stored in localStorage as JSON array */

function getCart() {
  try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const total = getCart().reduce((s, i) => s + i.quantity, 0);
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = total);
}

function addToCart(product, qty = 1) {
  const cart = getCart();
  const idx  = cart.findIndex(i => i.id === product._id || i.id === product.id);
  if (idx > -1) {
    cart[idx].quantity += qty;
  } else {
    cart.push({
      id:       product._id || product.id,
      name:     product.name,
      price:    product.price,
      image:    product.image || '',
      quantity: qty,
    });
  }
  saveCart(cart);
  showToast(`${product.name} ajouté au panier ! 🛒`);
}

function removeFromCart(id) {
  saveCart(getCart().filter(i => i.id !== id));
}

function updateQty(id, qty) {
  const cart = getCart();
  const idx  = cart.findIndex(i => i.id === id);
  if (idx > -1) {
    if (qty < 1) { cart.splice(idx, 1); }
    else { cart[idx].quantity = qty; }
  }
  saveCart(cart);
}

function cartTotal() {
  return getCart().reduce((s, i) => s + i.price * i.quantity, 0);
}

// ── Cart Page renderer ─────────────────────────────────────────────────────
function renderCartPage() {
  const cart      = getCart();
  const container = document.getElementById('cartItems');
  const summary   = document.getElementById('cartSummary');
  const empty     = document.getElementById('emptyCart');
  if (!container) return;

  if (!cart.length) {
    container.innerHTML = '';
    if (empty)   empty.style.display   = 'block';
    if (summary) summary.style.display = 'none';
    updateCartBadge();
    return;
  }

  if (empty)   empty.style.display   = 'none';
  if (summary) summary.style.display = 'block';

  container.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-img">
        ${item.image
          ? `<img src="${imgSrc(item.image)}" alt="${item.name}" onerror="this.parentElement.innerHTML='<span>🏅</span>'">`
          : '<span>🏅</span>'}
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-controls">
          <button class="cart-qty-btn" onclick="changeQty('${item.id}', ${item.quantity - 1})">−</button>
          <span>${item.quantity}</span>
          <button class="cart-qty-btn" onclick="changeQty('${item.id}', ${item.quantity + 1})">+</button>
          <button class="cart-remove" onclick="deleteItem('${item.id}')">Supprimer</button>
        </div>
      </div>
      <div style="font-weight:800;font-size:1.05rem;color:var(--primary)">
        ${formatPrice(item.price * item.quantity)}
      </div>
    </div>
  `).join('');

  const total = cartTotal();
  const subtotalEl = document.getElementById('subtotalAmt');
  const totalEl    = document.getElementById('totalAmt');
  if (subtotalEl) subtotalEl.textContent = formatPrice(total);
  if (totalEl)    totalEl.textContent    = formatPrice(total);
  updateCartBadge();
}

function changeQty(id, qty) { updateQty(id, qty); renderCartPage(); }
function deleteItem(id)     { removeFromCart(id); renderCartPage(); }

// Update badge on every page load
document.addEventListener('DOMContentLoaded', updateCartBadge);
