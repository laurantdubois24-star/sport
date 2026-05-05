/* Gestion des commandes — Admin ISantas */

const STATUS_FR = {
  pending:   'En attente',
  confirmed: 'Confirmée',
  shipped:   'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

const STATUS_BADGE = {
  pending:   'badge-pending',
  confirmed: 'badge-confirmed',
  shipped:   'badge-shipped',
  delivered: 'badge-delivered',
  cancelled: 'badge-cancelled',
};

const STATUS_ICON = {
  pending:   '🕐',
  confirmed: '✅',
  shipped:   '🚚',
  delivered: '📦',
  cancelled: '❌',
};

let allOrders   = [];
let activeOrder = null;

// ── Chargement ────────────────────────────────────────────────────────────────
async function loadOrders() {
  try {
    allOrders = await adminFetch('/api/orders');
    document.getElementById('orderCount').textContent = `${allOrders.length} commande(s)`;
    filterOrders();
  } catch (err) {
    document.getElementById('ordersBody').innerHTML =
      `<tr><td colspan="8" class="text-center" style="padding:32px;color:#DC2626">
        Erreur : ${err.message}
       </td></tr>`;
  }
}

function filterOrders() {
  const status = document.getElementById('statusFilter').value;
  const q      = (document.getElementById('orderSearch').value || '').toLowerCase();

  let list = status ? allOrders.filter(o => o.status === status) : [...allOrders];
  if (q) list = list.filter(o =>
    (o.customerName  || '').toLowerCase().includes(q) ||
    (o.customerPhone || '').toLowerCase().includes(q)
  );
  renderOrders(list);
}

function renderOrders(orders) {
  const tbody = document.getElementById('ordersBody');
  if (!orders.length) {
    tbody.innerHTML = '<tr><td colspan="8" class="text-center" style="padding:32px;color:#888">Aucune commande trouvée</td></tr>';
    return;
  }
  tbody.innerHTML = orders.map((o, i) => `
    <tr>
      <td style="font-weight:700;color:#4A6070">#${orders.length - i}</td>
      <td style="font-weight:600">${o.customerName || '—'}</td>
      <td>${o.customerPhone || '—'}</td>
      <td>${(o.items || []).length} article(s)</td>
      <td style="font-weight:700;color:#2FA4C7">${formatPrice(o.total)}</td>
      <td><span class="badge ${STATUS_BADGE[o.status] || ''}">${STATUS_ICON[o.status] || ''} ${STATUS_FR[o.status] || o.status}</span></td>
      <td>${formatDate(o.createdAt)}</td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn btn-outline btn-sm" onclick="openOrderModal('${o._id}')">👁 Voir</button>
          <button class="btn btn-danger btn-sm"  onclick="deleteOrder('${o._id}')">🗑️</button>
        </div>
      </td>
    </tr>`).join('');
}

// ── Modal détail ──────────────────────────────────────────────────────────────
function openOrderModal(id) {
  activeOrder = allOrders.find(o => o._id === id);
  if (!activeOrder) return;

  const o = activeOrder;

  // Titre
  document.getElementById('odTitle').textContent = `Commande — ${o.customerName}`;

  // Statut select
  document.getElementById('odStatus').innerHTML = Object.entries(STATUS_FR).map(([val, label]) =>
    `<option value="${val}" ${val === o.status ? 'selected' : ''}>${STATUS_ICON[val]} ${label}</option>`
  ).join('');

  // Articles
  const items  = o.items || [];
  const rows   = items.map(i => `
    <tr>
      <td>${i.name || '—'}</td>
      <td class="ta-c">${i.quantity}</td>
      <td class="ta-r">${formatPrice(i.price)}</td>
      <td class="ta-r" style="font-weight:700">${formatPrice(i.price * i.quantity)}</td>
    </tr>`).join('');

  document.getElementById('odBody').innerHTML = `

    <!-- Infos client -->
    <div class="od-section">Informations client</div>
    <div class="od-client-grid">
      <div>
        <div class="od-info-label">Nom complet</div>
        <div class="od-info-value">${o.customerName || '—'}</div>
      </div>
      <div>
        <div class="od-info-label">Téléphone</div>
        <div class="od-info-value">${o.customerPhone || '—'}</div>
      </div>
      <div>
        <div class="od-info-label">Email</div>
        <div class="od-info-value">${o.customerEmail || '—'}</div>
      </div>
      <div>
        <div class="od-info-label">Date de commande</div>
        <div class="od-info-value">${formatDate(o.createdAt)}</div>
      </div>
      ${o.address ? `<div style="grid-column:1/-1">
        <div class="od-info-label">Adresse</div>
        <div class="od-info-value">${o.address}</div>
      </div>` : ''}
    </div>

    ${o.notes ? `<div class="od-notes">📝 <strong>Notes :</strong> ${o.notes}</div>` : ''}

    <!-- Articles commandés -->
    <div class="od-section">Articles commandés (${items.length})</div>
    <table class="od-items">
      <thead>
        <tr>
          <th>Produit</th>
          <th class="ta-c">Qté</th>
          <th class="ta-r">Prix unit.</th>
          <th class="ta-r">Sous-total</th>
        </tr>
      </thead>
      <tbody>${rows || '<tr><td colspan="4" style="padding:16px;color:#888">Aucun article</td></tr>'}</tbody>
    </table>

    <!-- Total -->
    <div class="od-total-row">
      <span class="od-total-label">TOTAL COMMANDE</span>
      <span class="od-total-amount">${formatPrice(o.total)}</span>
    </div>
  `;

  document.getElementById('odOverlay').classList.add('open');
}

function closeOrderModal() {
  activeOrder = null;
  document.getElementById('odOverlay').classList.remove('open');
}

// ── Mise à jour statut ────────────────────────────────────────────────────────
async function updateOrderStatus() {
  if (!activeOrder) return;
  const status = document.getElementById('odStatus').value;
  try {
    await adminFetch(`/api/orders/${activeOrder._id}`, {
      method: 'PUT', body: JSON.stringify({ status }),
    });
    closeOrderModal();
    loadOrders();
  } catch (err) {
    alert('Erreur mise à jour : ' + err.message);
  }
}

// ── Suppression ───────────────────────────────────────────────────────────────
async function deleteOrder(id) {
  if (!confirm('Supprimer cette commande définitivement ?')) return;
  try {
    await adminFetch(`/api/orders/${id}`, { method: 'DELETE' });
    loadOrders();
  } catch (err) {
    alert('Erreur suppression : ' + err.message);
  }
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
  loadOrders();

  // Fermer en cliquant l'overlay
  document.getElementById('odOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('odOverlay')) closeOrderModal();
  });
});
