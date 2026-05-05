/* Shared admin auth helpers — included first on every admin page */

function getAdminToken() { return localStorage.getItem('adminToken'); }

// Guard: redirect to login if no token (called at bottom of each page script)
function requireAuth() {
  if (!getAdminToken()) window.location.href = 'index.html';
  const user = JSON.parse(localStorage.getItem('adminUser') || '{}');
  const el   = document.getElementById('adminUser');
  if (el) el.textContent = user.name || '';
}

function logout() {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
  window.location.href = 'index.html';
}

function toggleSidebar() {
  document.getElementById('sidebar')?.classList.toggle('open');
}

const API_BASE = 'https://sport-api-z731.onrender.com';

// Generic fetch wrapper with admin bearer token
async function adminFetch(url, options = {}, withAuth = true) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (withAuth) headers['Authorization'] = `Bearer ${getAdminToken()}`;

  const fullUrl = url.startsWith('http') ? url : API_BASE + url;
  const res  = await fetch(fullUrl, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
  return data;
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('fr-FR', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatPrice(n) {
  return Math.round(Number(n)).toLocaleString('fr-FR') + ' FCFA';
}
