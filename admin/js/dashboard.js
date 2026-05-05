/* Admin — tableau de bord : stats + stock faible + commandes récentes */

const STATUS_COLORS = {
  pending:   'badge-pending',
  confirmed: 'badge-confirmed',
  shipped:   'badge-shipped',
  delivered: 'badge-delivered',
  cancelled: 'badge-cancelled',
};

const STATUS_FR = {
  pending:   'En attente',
  confirmed: 'Confirmée',
  shipped:   'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

async function loadDashboard() {
  try {
    const stats = await adminFetch('/api/admin/stats');

    document.getElementById('statsGrid').innerHTML = `
      <div class="stat-card color-orange">
        <span class="stat-icon">🧾</span>
        <span class="stat-label">Total commandes</span>
        <span class="stat-value">${stats.totalOrders}</span>
      </div>
      <div class="stat-card color-green">
        <span class="stat-icon">💰</span>
        <span class="stat-label">Chiffre d'affaires</span>
        <span class="stat-value">${formatPrice(stats.totalRevenue)}</span>
      </div>
      <div class="stat-card color-blue">
        <span class="stat-icon">📦</span>
        <span class="stat-label">Produits</span>
        <span class="stat-value">${stats.totalProducts}</span>
      </div>
      <div class="stat-card color-red">
        <span class="stat-icon">👥</span>
        <span class="stat-label">Clients</span>
        <span class="stat-value">${stats.totalUsers}</span>
      </div>
      <div class="stat-card color-pending">
        <span class="stat-icon">⏳</span>
        <span class="stat-label">En attente</span>
        <span class="stat-value">${stats.pendingOrders ?? 0}</span>
      </div>
      <div class="stat-card color-blue">
        <span class="stat-icon">📝</span>
        <span class="stat-label">Articles blog</span>
        <span class="stat-value">${stats.totalBlogPosts ?? 0}</span>
      </div>`;

    // ── Stock faible
    if (stats.lowStockCount > 0 && stats.lowStockItems?.length) {
      document.getElementById('lowStockSection').style.display = 'block';
      document.getElementById('lowStockBody').innerHTML = stats.lowStockItems.map(p => `
        <tr>
          <td style="font-weight:600">${p.name}</td>
          <td>${p.category || '—'}</td>
          <td>
            <span class="stock-badge ${p.stock === 0 ? 'stock-zero' : 'stock-low'}">${p.stock}</span>
          </td>
          <td><a href="products.html" class="btn btn-outline btn-sm">Modifier</a></td>
        </tr>`).join('');
    }

    // ── Commandes récentes
    const tbody = document.getElementById('recentOrdersBody');
    if (!stats.recentOrders.length) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center" style="color:#888;padding:24px">Aucune commande</td></tr>';
      return;
    }

    tbody.innerHTML = stats.recentOrders.map(o => `
      <tr>
        <td><code style="font-size:.78rem">${o._id.slice(-8)}</code></td>
        <td>${o.customerName}</td>
        <td>${o.customerPhone}</td>
        <td style="font-weight:700;color:var(--primary)">${formatPrice(o.total)}</td>
        <td><span class="badge ${STATUS_COLORS[o.status] || ''}">${STATUS_FR[o.status] || o.status}</span></td>
        <td>${formatDate(o.createdAt)}</td>
      </tr>`).join('');

  } catch (err) {
    document.getElementById('statsGrid').innerHTML =
      `<div class="stat-card loading-card">Impossible de charger les statistiques : ${err.message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
  loadDashboard();
});
