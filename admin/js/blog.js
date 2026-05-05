/* Gestion du blog — Admin ISantas */

const CAT_COLORS = {
  'Actualités':      '#2FA4C7',
  'Équipement':      '#1F7FA3',
  'Personnalisation':'#6EC1D6',
  'Conseils':        '#0D2B3E',
  'CAN 2024':        '#e67e22',
  'Partenariats':    '#16A34A',
};

let allPosts   = [];
let editingId  = null;
let deletingId = null;

// ── Chargement ────────────────────────────────────────────────────────────────
async function loadPosts() {
  try {
    allPosts = await adminFetch('/api/blog/admin/all');
    document.getElementById('blogCount').textContent = `${allPosts.length} article(s)`;
    filterPosts();
  } catch (err) {
    document.getElementById('blogBody').innerHTML =
      `<tr><td colspan="6" class="text-center" style="padding:32px;color:#DC2626">
        Erreur : ${err.message}
       </td></tr>`;
  }
}

function filterPosts() {
  const status = document.getElementById('statusFilter').value;
  const cat    = document.getElementById('catFilter').value;
  const q      = document.getElementById('searchInput').value.toLowerCase();

  let list = [...allPosts];
  if (status === 'published') list = list.filter(p => p.published);
  if (status === 'draft')     list = list.filter(p => !p.published);
  if (cat)                    list = list.filter(p => p.category === cat);
  if (q)                      list = list.filter(p => (p.title || '').toLowerCase().includes(q));
  renderPosts(list);
}

function renderPosts(posts) {
  const tbody = document.getElementById('blogBody');
  if (!posts.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center" style="padding:32px;color:#888">Aucun article trouvé</td></tr>';
    return;
  }
  tbody.innerHTML = posts.map(p => {
    const color    = CAT_COLORS[p.category] || '#2FA4C7';
    const titleSafe = (p.title || '').replace(/'/g, "\\'");
    return `
      <tr>
        <td>
          ${p.image
            ? `<img src="${p.image}" class="thumb" style="object-fit:cover" onerror="this.style.display='none'">`
            : `<div class="thumb-placeholder" style="background:${color}20;font-size:1.2rem">📝</div>`}
        </td>
        <td>
          <div style="font-weight:600;max-width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.title}</div>
          ${p.excerpt ? `<div style="font-size:.77rem;color:#4A6070;margin-top:2px;max-width:260px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.excerpt}</div>` : ''}
        </td>
        <td>
          <span style="display:inline-block;padding:3px 10px;border-radius:20px;font-size:.75rem;font-weight:700;
                       background:${color}18;color:${color};border:1px solid ${color}40">
            ${p.category}
          </span>
        </td>
        <td>
          <span class="badge ${p.published ? 'badge-delivered' : 'badge-pending'}">
            ${p.published ? '✅ Publié' : '📄 Brouillon'}
          </span>
        </td>
        <td>${formatDate(p.created_at)}</td>
        <td>
          <div style="display:flex;gap:6px">
            <button class="btn btn-outline btn-sm" onclick="openBlogModal('${p._id}')">✏️ Modifier</button>
            <button class="btn btn-danger btn-sm"  onclick="openDelModal('${p._id}','${titleSafe}')">🗑️</button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

// ── Helpers UI ────────────────────────────────────────────────────────────────
function setStatus(val) {
  document.getElementById('blPublished').value = val;
  document.getElementById('btnDraft').className     = 'bl-status-btn' + (val === 0 ? ' active-draft' : '');
  document.getElementById('btnPublished').className = 'bl-status-btn' + (val === 1 ? ' active-pub'   : '');
  document.getElementById('blFootInfo').textContent = val === 1
    ? '✅ Sera publié en ligne'
    : '📄 Brouillon — non publié';
}

function updateCatPreview() {
  const cat   = document.getElementById('blCat').value;
  const color = CAT_COLORS[cat] || '#2FA4C7';
  const el    = document.getElementById('blCatPreview');
  el.textContent = cat;
  el.style.background = color + '18';
  el.style.color      = color;
  el.style.border     = `1px solid ${color}40`;
}

function blShowImg(url) {
  const img = document.getElementById('blImgPreview');
  const ph  = document.getElementById('blImgPlaceholder');
  if (url) { img.src = url; img.style.display = 'block'; ph.style.display = 'none'; }
  else     { img.style.display = 'none'; ph.style.display = 'flex'; }
}

function blSetImgUrl(url) {
  blShowImg(url);
}

async function blUpload(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => blShowImg(e.target.result);
  reader.readAsDataURL(file);
  document.getElementById('blImgStatus').textContent = 'Téléchargement…';
  try {
    const fd = new FormData();
    fd.append('image', file);
    const res  = await fetch('/api/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${getAdminToken()}` },
      body: fd,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    document.getElementById('blImgUrl').value = data.url;
    document.getElementById('blImgStatus').textContent = '✅ ' + data.url;
    blShowImg(data.url);
  } catch (err) {
    document.getElementById('blImgStatus').textContent = '❌ ' + err.message;
  }
}

// ── Modal ouvrir / fermer ────────────────────────────────────────────────────
function openBlogModal(id = null) {
  editingId = id;
  blError('');
  document.getElementById('blImgStatus').textContent = '';

  if (id) {
    const p = allPosts.find(x => x._id === id);
    document.getElementById('blTitle').textContent     = '✍️ Modifier l\'article';
    document.getElementById('blPostTitle').value       = p.title    || '';
    document.getElementById('blExcerpt').value         = p.excerpt  || '';
    document.getElementById('blContent').value         = p.content  || '';
    document.getElementById('blCat').value             = p.category || 'Actualités';
    document.getElementById('blImgUrl').value          = p.image    || '';
    document.getElementById('blFile').value            = '';
    setStatus(p.published ? 1 : 0);
    blShowImg(p.image || '');
  } else {
    document.getElementById('blTitle').textContent  = '✍️ Nouvel article';
    document.getElementById('blPostTitle').value    = '';
    document.getElementById('blExcerpt').value      = '';
    document.getElementById('blContent').value      = '';
    document.getElementById('blCat').value          = 'Actualités';
    document.getElementById('blImgUrl').value       = '';
    document.getElementById('blFile').value         = '';
    setStatus(0);
    blShowImg('');
  }

  updateCatPreview();
  document.getElementById('blSaveBtn').textContent = id ? '💾 Enregistrer' : '💾 Publier';
  document.getElementById('blOverlay').classList.add('open');
}

function closeBlogModal() {
  editingId = null;
  document.getElementById('blOverlay').classList.remove('open');
}

// ── Sauvegarde ────────────────────────────────────────────────────────────────
async function savePost() {
  blError('');
  const title = document.getElementById('blPostTitle').value.trim();
  if (!title) { blError('Le titre est obligatoire.'); return; }

  const payload = {
    title,
    category:  document.getElementById('blCat').value,
    published: document.getElementById('blPublished').value === '1',
    image:     document.getElementById('blImgUrl').value.trim(),
    excerpt:   document.getElementById('blExcerpt').value.trim(),
    content:   document.getElementById('blContent').value.trim(),
  };

  const btn = document.getElementById('blSaveBtn');
  btn.disabled = true; btn.textContent = 'Enregistrement…';

  try {
    if (editingId) {
      await adminFetch(`/api/blog/${editingId}`, { method: 'PUT',  body: JSON.stringify(payload) });
    } else {
      await adminFetch('/api/blog',               { method: 'POST', body: JSON.stringify(payload) });
    }
    closeBlogModal();
    loadPosts();
  } catch (err) {
    blError(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = editingId ? '💾 Enregistrer' : '💾 Publier';
  }
}

function blError(msg) {
  const el = document.getElementById('blError');
  el.textContent   = msg;
  el.style.display = msg ? 'block' : 'none';
}

// ── Suppression ───────────────────────────────────────────────────────────────
function openDelModal(id, title) {
  deletingId = id;
  document.getElementById('delPostTitle').textContent = title;
  document.getElementById('delOverlay').classList.add('open');
}

function closeDelModal() {
  deletingId = null;
  document.getElementById('delOverlay').classList.remove('open');
}

async function confirmDelPost() {
  if (!deletingId) return;
  try {
    await adminFetch(`/api/blog/${deletingId}`, { method: 'DELETE' });
    closeDelModal();
    loadPosts();
  } catch (err) { alert('Erreur : ' + err.message); }
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
  loadPosts();

  document.getElementById('blOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('blOverlay')) closeBlogModal();
  });
  document.getElementById('delOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('delOverlay')) closeDelModal();
  });
});
