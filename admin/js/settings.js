/* Admin paramètres — slogan, WhatsApp, réseaux sociaux */

async function loadSettings() {
  try {
    const s = await adminFetch('/api/settings');
    document.getElementById('slogan').value         = s.slogan          || '';
    document.getElementById('whatsappNumber').value = s.whatsappNumber  || '';
    document.getElementById('facebookUrl').value    = s.facebookUrl     || '';
    document.getElementById('instagramUrl').value   = s.instagramUrl    || '';
    document.getElementById('tiktokUrl').value      = s.tiktokUrl       || '';
    document.getElementById('youtubeUrl').value     = s.youtubeUrl      || '';
    updateWaPreview(s.whatsappNumber || '');
    ['facebook', 'instagram', 'tiktok', 'youtube'].forEach(updateSnPreview);
  } catch (err) {
    showAlert('Erreur de chargement : ' + err.message, 'danger');
  }
}

async function saveSettings(e) {
  e.preventDefault();
  const slogan         = document.getElementById('slogan').value.trim();
  const whatsappNumber = document.getElementById('whatsappNumber').value.trim();
  const facebookUrl    = document.getElementById('facebookUrl').value.trim();
  const instagramUrl   = document.getElementById('instagramUrl').value.trim();
  const tiktokUrl      = document.getElementById('tiktokUrl').value.trim();
  const youtubeUrl     = document.getElementById('youtubeUrl').value.trim();
  const btn = document.getElementById('saveBtn');

  if (!slogan || !whatsappNumber) {
    showAlert('Le slogan et le numéro WhatsApp sont obligatoires', 'danger');
    return;
  }

  btn.disabled = true; btn.textContent = 'Enregistrement…';
  try {
    await adminFetch('/api/settings', {
      method: 'PUT',
      body: JSON.stringify({ slogan, whatsappNumber, facebookUrl, instagramUrl, tiktokUrl, youtubeUrl }),
    });
    showAlert('Paramètres enregistrés avec succès !', 'success');
    updateWaPreview(whatsappNumber);
  } catch (err) {
    showAlert('Erreur lors de la sauvegarde : ' + err.message, 'danger');
  } finally {
    btn.disabled = false; btn.textContent = '💾 Enregistrer';
  }
}

function updateWaPreview(number) {
  const link = document.getElementById('waLink');
  if (link) link.textContent = number ? `https://wa.me/${number.replace(/\D/g, '')}` : '—';
}

function updateSnPreview(network) {
  const input = document.getElementById(network + 'Url');
  const prev  = document.getElementById(network + 'Preview');
  if (!input || !prev) return;
  const url = input.value.trim();
  prev.innerHTML = url
    ? `<a href="${url}" target="_blank" rel="noopener">${url}</a>`
    : '';
}

function showAlert(msg, type) {
  const el = document.getElementById('settingsAlert');
  el.textContent   = msg;
  el.className     = `alert alert-${type}`;
  el.style.display = 'block';
  setTimeout(() => el.style.display = 'none', 4000);
}

document.getElementById('whatsappNumber')?.addEventListener('input', function () {
  updateWaPreview(this.value.trim());
});

document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
  loadSettings();
});
