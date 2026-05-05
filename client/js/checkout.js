/* Checkout page — saves order then redirects to WhatsApp */

function renderCheckoutSummary() {
  const cart     = getCart();
  const list     = document.getElementById('checkoutItems');
  const totalEl  = document.getElementById('checkoutTotal');

  if (!cart.length) {
    window.location.href = 'cart.html';
    return;
  }

  list.innerHTML = cart.map(item => `
    <div class="checkout-item-row">
      <span>${item.name} × ${item.quantity}</span>
      <span>${formatPrice(item.price * item.quantity)}</span>
    </div>`).join('');

  totalEl.textContent = formatPrice(cartTotal());
  updateCartBadge();
}

async function submitOrder(e) {
  e.preventDefault();

  const name  = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const email = document.getElementById('custEmail').value.trim();
  const notes = document.getElementById('custNotes').value.trim();
  const cart  = getCart();

  if (!name || !phone) { showToast('Le nom et le téléphone sont requis', 'error'); return; }
  if (!cart.length)    { showToast('Votre panier est vide', 'error'); return; }

  // Show loading overlay
  document.getElementById('overlay').style.display = 'flex';
  document.getElementById('payBtn').disabled = true;

  const orderData = {
    customerName:  name,
    customerPhone: phone,
    customerEmail: email,
    notes,
    items: cart.map(i => ({
      productId: i.id,
      name:      i.name,
      price:     i.price,
      quantity:  i.quantity,
    })),
    total: cartTotal(),
  };

  try {
    // 1. Save order to database
    await apiFetch('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });

    // 2. Fetch WhatsApp number from settings
    const settings = await apiFetch('/settings');
    const waNumber = settings.whatsappNumber || '1234567890';

    // 3. Build WhatsApp message
    const itemLines = cart
      .map(i => `  • ${i.name} × ${i.quantity} = ${formatPrice(i.price * i.quantity)}`)
      .join('\n');

    const message = [
      '🏅 *Nouvelle commande – ISantas*',
      '',
      `👤 *Nom :* ${name}`,
      `📞 *Téléphone :* ${phone}`,
      email ? `📧 *Email :* ${email}` : '',
      notes ? `📝 *Remarques :* ${notes}` : '',
      '',
      '*Articles commandés :*',
      itemLines,
      '',
      `💰 *Total : ${formatPrice(cartTotal())}*`,
    ].filter(Boolean).join('\n');

    // 4. Clear cart
    localStorage.removeItem('cart');

    // 5. Redirect to WhatsApp
    const waURL = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.location.href = waURL;

  } catch (err) {
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('payBtn').disabled = false;
    showToast('Failed to place order: ' + err.message, 'error');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  renderCheckoutSummary();
});
