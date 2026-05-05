/* Gestion des utilisateurs — Admin ISantas */

let allUsers   = [];
let editingId  = null;
let deletingId = null;

// ── Chargement ────────────────────────────────────────────────────────────────
async function loadUsers() {
  try {
    allUsers = await adminFetch('/api/admin/users');
    document.getElementById('userCount').textContent = `${allUsers.length} utilisateur(s)`;
    renderUsers(allUsers);
  } catch (err) {
    document.getElementById('usersBody').innerHTML =
      `<tr><td colspan="5" class="text-center" style="padding:32px;color:#DC2626">
        Erreur : ${err.message}
       </td></tr>`;
  }
}

function renderUsers(list) {
  const tbody = document.getElementById('usersBody');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center" style="padding:32px;color:#888">Aucun utilisateur trouvé</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(u => {
    const initials = (u.name || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const nameSafe = (u.name || '').replace(/'/g, "\\'");
    return `
      <tr>
        <td>
          <div class="user-cell">
            <div class="user-avatar-sm">${initials}</div>
            <span style="font-weight:600">${u.name}</span>
          </div>
        </td>
        <td style="color:#4A6070">${u.email}</td>
        <td>
          <span class="badge badge-${u.role}">
            ${u.role === 'admin' ? '🛡️ Admin' : '👤 Client'}
          </span>
        </td>
        <td>${formatDate(u.createdAt)}</td>
        <td>
          <div style="display:flex;gap:6px">
            <button class="btn btn-outline btn-sm" onclick="openUserModal('${u._id}')">✏️ Modifier</button>
            ${u.role !== 'admin'
              ? `<button class="btn btn-danger btn-sm" onclick="openDelModal('${u._id}','${nameSafe}')">🗑️</button>`
              : `<span style="font-size:.78rem;color:#9CA3AF;padding:6px 4px">Protégé</span>`}
          </div>
        </td>
      </tr>`;
  }).join('');
}

function filterTable() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  renderUsers(allUsers.filter(u =>
    u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
  ));
}

// ── Avatar initiales en temps réel ───────────────────────────────────────────
function updateAvatar(name) {
  const initials = (name || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';
  document.getElementById('umAvatar').textContent = initials;
}

// ── Sélection du rôle (cartes cliquables) ────────────────────────────────────
function selectRole(role) {
  document.getElementById('uRole').value = role;
  document.getElementById('roleCardUser').classList.toggle('selected',  role === 'user');
  document.getElementById('roleCardAdmin').classList.toggle('selected', role === 'admin');
}

// ── Modal créer / modifier ────────────────────────────────────────────────────
function openUserModal(id = null) {
  editingId = id;
  umError('');

  if (id) {
    const u = allUsers.find(x => x._id === id);
    document.getElementById('umTitle').textContent   = 'Modifier l\'utilisateur';
    document.getElementById('uName').value           = u.name  || '';
    document.getElementById('uEmail').value          = u.email || '';
    document.getElementById('uPassword').value       = '';
    document.getElementById('uPwdLabel').textContent = 'Nouveau mot de passe';
    document.getElementById('uPwdHint').style.display = 'block';
    document.getElementById('umSaveBtn').textContent = 'Enregistrer';
    selectRole(u.role || 'user');
    updateAvatar(u.name);
  } else {
    document.getElementById('umTitle').textContent    = 'Ajouter un utilisateur';
    document.getElementById('uName').value            = '';
    document.getElementById('uEmail').value           = '';
    document.getElementById('uPassword').value        = '';
    document.getElementById('uPwdLabel').textContent  = 'Mot de passe *';
    document.getElementById('uPwdHint').style.display = 'none';
    document.getElementById('umSaveBtn').textContent  = 'Créer';
    document.getElementById('umAvatar').textContent   = '?';
    selectRole('user');
  }

  document.getElementById('umOverlay').classList.add('open');
}

function closeUserModal() {
  editingId = null;
  document.getElementById('umOverlay').classList.remove('open');
}

// ── Sauvegarde ────────────────────────────────────────────────────────────────
async function saveUser() {
  umError('');
  const name  = document.getElementById('uName').value.trim();
  const email = document.getElementById('uEmail').value.trim();
  const pwd   = document.getElementById('uPassword').value;
  const role  = document.getElementById('uRole').value;

  if (!name)  { umError('Le nom est obligatoire.');  return; }
  if (!email) { umError('L\'email est obligatoire.'); return; }
  if (!editingId && !pwd) { umError('Le mot de passe est obligatoire pour un nouveau compte.'); return; }

  const payload = { name, email, role };
  if (pwd) payload.password = pwd;

  const btn = document.getElementById('umSaveBtn');
  btn.disabled = true; btn.textContent = 'Enregistrement…';

  try {
    if (editingId) {
      await adminFetch(`/api/admin/users/${editingId}`, { method: 'PUT',  body: JSON.stringify(payload) });
    } else {
      await adminFetch('/api/admin/users',               { method: 'POST', body: JSON.stringify(payload) });
    }
    closeUserModal();
    loadUsers();
  } catch (err) {
    umError(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = editingId ? 'Enregistrer' : 'Créer';
  }
}

function umError(msg) {
  const el = document.getElementById('umError');
  el.textContent   = msg;
  el.style.display = msg ? 'block' : 'none';
}

// ── Suppression ───────────────────────────────────────────────────────────────
function openDelModal(id, name) {
  deletingId = id;
  document.getElementById('delUserName').textContent = name;
  document.getElementById('delOverlay').classList.add('open');
}

function closeDelModal() {
  deletingId = null;
  document.getElementById('delOverlay').classList.remove('open');
}

async function confirmDelete() {
  if (!deletingId) return;
  try {
    await adminFetch(`/api/admin/users/${deletingId}`, { method: 'DELETE' });
    closeDelModal();
    loadUsers();
  } catch (err) {
    alert('Erreur : ' + err.message);
  }
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
  loadUsers();

  document.getElementById('umOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('umOverlay')) closeUserModal();
  });
  document.getElementById('delOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('delOverlay')) closeDelModal();
  });
});
