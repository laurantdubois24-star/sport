/* Shared API helper — used by all client pages */

const API = 'https://sport-api-z731.onrender.com/api';

async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('userToken');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(API + endpoint, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function imgSrc(path) {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return path; // served as /uploads/... from Express
}

function formatPrice(n) {
  return Math.round(Number(n)).toLocaleString('fr-FR') + ' FCFA';
}

function showToast(msg, type = 'success') {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3200);
}
