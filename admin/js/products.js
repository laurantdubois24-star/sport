/* Gestion des produits — Admin ISantas */

let allProducts  = [];
let editingId    = null;
let deletingId   = null;
let uploadedUrl  = '';

// ── Chargement ────────────────────────────────────────────────────────────────
async function loadProducts() {
  try {
    allProducts = await adminFetch('/api/products');
    renderTable(allProducts);
  } catch (err) {
    document.getElementById('productsBody').innerHTML =
      `<tr><td colspan="6" class="text-center" style="padding:32px;color:#DC2626">
        Erreur : ${err.message}
       </td></tr>`;
  }
}

function renderTable(list) {
  const tbody = document.getElementById('productsBody');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center" style="padding:32px;color:#888">Aucun produit trouvé</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(p => {
    const stockClass = p.stock === 0 ? 'stock-zero' : p.stock <= 5 ? 'stock-low' : 'stock-ok';
    const nameSafe   = (p.name || '').replace(/'/g, "\\'");
    return `
      <tr>
        <td>
          ${p.image
            ? `<img src="${p.image}" class="thumb" onerror="this.style.display='none'">`
            : `<div class="thumb-placeholder">🏅</div>`}
        </td>
        <td style="font-weight:600">${p.name}</td>
        <td>${p.category || '—'}</td>
        <td style="font-weight:700;color:#2FA4C7">${formatPrice(p.price)}</td>
        <td><span class="stock-badge ${stockClass}">${p.stock}</span></td>
        <td>
          <div style="display:flex;gap:8px">
            <button class="btn btn-outline btn-sm" onclick="openProductModal('${p._id}')">✏️ Modifier</button>
            <button class="btn btn-danger btn-sm"  onclick="openDelModal('${p._id}','${nameSafe}')">🗑️</button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

function filterTable() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  renderTable(allProducts.filter(p =>
    p.name.toLowerCase().includes(q) || (p.category || '').toLowerCase().includes(q)
  ));
}

// ── Modal produit ─────────────────────────────────────────────────────────────
function openProductModal(id = null) {
  editingId   = id;
  uploadedUrl = '';
  pmError('');

  if (id) {
    const p = allProducts.find(x => x._id === id);
    document.getElementById('pmTitle').textContent = 'Modifier le produit';
    document.getElementById('pmName').value        = p.name || '';
    document.getElementById('pmCategory').value    = p.category || '';
    document.getElementById('pmPrice').value       = p.price || '';
    document.getElementById('pmStock').value       = p.stock ?? 0;
    document.getElementById('pmDesc').value        = p.description || '';
    document.getElementById('pmUrl').value         = p.image || '';
    uploadedUrl = p.image || '';
    pmShowPreview(p.image || '');
  } else {
    document.getElementById('pmTitle').textContent = 'Ajouter un produit';
    document.getElementById('pmName').value        = '';
    document.getElementById('pmCategory').value    = '';
    document.getElementById('pmPrice').value       = '';
    document.getElementById('pmStock').value       = '0';
    document.getElementById('pmDesc').value        = '';
    document.getElementById('pmUrl').value         = '';
    document.getElementById('pmFile').value        = '';
    document.getElementById('pmUploadStatus').textContent = '';
    pmShowPreview('');
  }

  document.getElementById('pmBox').scrollTop = 0;
  document.getElementById('pmOverlay').classList.add('open');
}

function closeProductModal() {
  document.getElementById('pmOverlay').classList.remove('open');
  editingId = null;
}

// ── Aperçu image ──────────────────────────────────────────────────────────────
function pmShowPreview(url) {
  const img  = document.getElementById('pmImgPreview');
  const ph   = document.getElementById('pmImgPlaceholder');
  if (url) {
    img.src = url; img.style.display = 'block';
    ph.style.display = 'none';
  } else {
    img.style.display = 'none';
    ph.style.display  = 'flex';
  }
}

function pmSetUrl(url) {
  uploadedUrl = url;
  pmShowPreview(url);
}

async function pmUpload(input) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => pmShowPreview(e.target.result);
  reader.readAsDataURL(file);

  document.getElementById('pmUploadStatus').textContent = 'Téléchargement…';

  try {
    const fd = new FormData();
    fd.append('image', file);
    const res  = await fetch('/api/upload', {
      method:  'POST',
      headers: { Authorization: `Bearer ${getAdminToken()}` },
      body:    fd,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    uploadedUrl = data.url;
    document.getElementById('pmUrl').value = data.url;
    document.getElementById('pmUploadStatus').textContent = '✅ ' + data.url;
    pmShowPreview(data.url);
  } catch (err) {
    document.getElementById('pmUploadStatus').textContent = '❌ ' + err.message;
  }
}

// ── Enregistrement ────────────────────────────────────────────────────────────
async function saveProduct() {
  pmError('');
  const name = document.getElementById('pmName').value.trim();
  if (!name) { pmError('Le nom du produit est obligatoire.'); return; }

  const price = parseInt(document.getElementById('pmPrice').value, 10);
  if (!price || price < 0) { pmError('Veuillez saisir un prix valide.'); return; }

  const payload = {
    name,
    category:    document.getElementById('pmCategory').value.trim(),
    price,
    stock:       parseInt(document.getElementById('pmStock').value) || 0,
    description: document.getElementById('pmDesc').value.trim(),
    image:       uploadedUrl || document.getElementById('pmUrl').value.trim(),
  };

  const btn = document.getElementById('pmSaveBtn');
  btn.disabled = true; btn.textContent = 'Enregistrement…';

  try {
    if (editingId) {
      await adminFetch(`/api/products/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
    } else {
      await adminFetch('/api/products', { method: 'POST', body: JSON.stringify(payload) });
    }
    closeProductModal();
    loadProducts();
  } catch (err) {
    pmError(err.message);
  } finally {
    btn.disabled = false; btn.textContent = '💾 Enregistrer';
  }
}

function pmError(msg) {
  const el = document.getElementById('pmError');
  el.textContent   = msg;
  el.style.display = msg ? 'block' : 'none';
}

// ── Suppression ───────────────────────────────────────────────────────────────
function openDelModal(id, name) {
  deletingId = id;
  document.getElementById('delName').textContent = name;
  document.getElementById('delOverlay').classList.add('open');
}

function closeDelModal() {
  deletingId = null;
  document.getElementById('delOverlay').classList.remove('open');
}

async function confirmDelete() {
  if (!deletingId) return;
  try {
    await adminFetch(`/api/products/${deletingId}`, { method: 'DELETE' });
    closeDelModal();
    loadProducts();
  } catch (err) {
    alert('Erreur : ' + err.message);
  }
}

// ── Fermer en cliquant l'overlay ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
  loadProducts();

  document.getElementById('pmOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('pmOverlay')) closeProductModal();
  });
  document.getElementById('delOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('delOverlay')) closeDelModal();
  });
});
