/* ═══════════════════════════════════════════════
   ISantas — Footer élaboré v2
   Usage : <div id="site-footer"></div>
           + <script src="js/footer.js"></script>
═══════════════════════════════════════════════ */
(function () {

  const WA_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>`;

  const HTML = `
  <footer class="ftr">

    <!-- ═══ TRUST BAR ═══ -->
    <div class="ftr-trust">
      <div class="container ftr-trust-grid">
        <div class="ftr-trust-item">
          <span class="ftr-trust-ico">🏆</span>
          <div><strong>+500 clubs équipés</strong><span>Au Cameroun &amp; en Afrique</span></div>
        </div>
        <div class="ftr-trust-item">
          <span class="ftr-trust-ico">⚡</span>
          <div><strong>Devis sous 24h</strong><span>Réponse rapide garantie</span></div>
        </div>
        <div class="ftr-trust-item">
          <span class="ftr-trust-ico">🎨</span>
          <div><strong>Personnalisation</strong><span>Flocage · Broderie · Impression</span></div>
        </div>
        <div class="ftr-trust-item">
          <span class="ftr-trust-ico">🚚</span>
          <div><strong>Livraison rapide</strong><span>Partout au Cameroun</span></div>
        </div>
      </div>
    </div>

    <!-- ═══ MAIN GRID ═══ -->
    <div class="ftr-main">
      <div class="container ftr-grid">

        <!-- ── Col 1 : Marque ── -->
        <div class="ftr-col ftr-brand">
          <a href="/" class="ftr-logo-link">
            <img src="images/logo.png" alt="International Santa Sport" class="ftr-logo-img" />
          </a>
          <p class="ftr-desc">
            Spécialiste de l'équipement sportif professionnel pour clubs, académies &amp; collectivités sportives.
            Plus de 500 clubs équipés au Cameroun &amp; en Afrique Centrale depuis 2018.
          </p>
          <div class="ftr-certifs">
            <span class="ftr-certif">✔ ISO</span>
            <span class="ftr-certif">✔ FIFA</span>
            <span class="ftr-certif">✔ FIBA</span>
            <span class="ftr-certif">✔ CAF</span>
          </div>
          <div class="ftr-social">
            <a href="#" aria-label="Facebook" class="ftr-soc">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" aria-label="Instagram" class="ftr-soc">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="#" aria-label="TikTok" class="ftr-soc">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.17 8.17 0 0 0 4.77 1.52V6.73a4.85 4.85 0 0 1-1-.04z"/></svg>
            </a>
            <a href="#" aria-label="YouTube" class="ftr-soc">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>
            </a>
            <a href="#" aria-label="WhatsApp" class="ftr-soc ftr-soc-wa" data-wa>${WA_SVG}</a>
          </div>
        </div>

        <!-- ── Col 2 : Nos produits ── -->
        <div class="ftr-col">
          <h4 class="ftr-heading">Nos produits</h4>
          <ul class="ftr-list">
            <li><a href="products.html">Tous les produits</a></li>
            <li><a href="products.html?category=Textiles">Textiles sportifs</a></li>
            <li><a href="products.html?category=%C3%89quipements+club">Équipements club</a></li>
            <li><a href="products.html?category=Arbitrage">Matériel arbitrage</a></li>
            <li><a href="products.html?category=Entra%C3%AEnement">Entraînement</a></li>
            <li><a href="products.html?category=Accessoires">Accessoires</a></li>
            <li><a href="products.html?category=Ballons">Ballons</a></li>
            <li><a href="products.html?category=Maillots+nationaux" class="ftr-can">🏆 Maillots CAN 2024</a></li>
            <li><a href="products.html?category=Promotions" class="ftr-promo">🔥 Promotions</a></li>
          </ul>
        </div>

        <!-- ── Col 3 : Navigation ── -->
        <div class="ftr-col">
          <h4 class="ftr-heading">Navigation</h4>
          <ul class="ftr-list">
            <li><a href="/">Accueil</a></li>
            <li><a href="products.html">Boutique</a></li>
            <li><a href="devis.html">Demander un devis</a></li>
            <li><a href="blog.html">Blog &amp; Conseils</a></li>
            <li><a href="contact.html">Nous contacter</a></li>
            <li><a href="account.html">Mon compte</a></li>
            <li><a href="cart.html">Mon panier</a></li>
            <li><a href="#">À propos d'ISantas</a></li>
            <li><a href="#">Livraison &amp; retours</a></li>
            <li><a href="#">Mentions légales</a></li>
          </ul>
        </div>

        <!-- ── Col 4 : Sports couverts ── -->
        <div class="ftr-col">
          <h4 class="ftr-heading">Sports couverts</h4>
          <ul class="ftr-list">
            <li><a href="products.html?search=football">⚽ Football</a></li>
            <li><a href="products.html?search=basketball">🏀 Basketball</a></li>
            <li><a href="products.html?search=handball">🤾 Handball</a></li>
            <li><a href="products.html?search=volleyball">🏐 Volleyball</a></li>
            <li><a href="products.html?search=rugby">🏉 Rugby</a></li>
            <li><a href="products.html?search=tennis">🎾 Tennis</a></li>
            <li><a href="products.html?search=athletisme">🏃 Athlétisme</a></li>
            <li><a href="products.html?search=natation">🏊 Natation</a></li>
            <li><a href="products.html?search=arts+martiaux">🥋 Arts martiaux</a></li>
          </ul>
        </div>

        <!-- ── Col 5 : Contact & Support ── -->
        <div class="ftr-col">
          <h4 class="ftr-heading">Contact &amp; Support</h4>
          <ul class="ftr-contact">
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span id="ftrPhone">+237 6XX XX XX XX</span>
            </li>
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <a href="mailto:contact@isantas.com">contact@isantas.com</a>
            </li>
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>Lun–Ven : 8h–18h &nbsp;|&nbsp; Sam : 8h–14h</span>
            </li>
            <li>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Yaoundé, Cameroun<br>Livraison dans tout le pays</span>
            </li>
          </ul>
          <div class="ftr-ctas">
            <a href="devis.html" class="ftr-cta-btn ftr-cta-primary">📋 Devis gratuit</a>
            <a href="#" class="ftr-cta-btn ftr-cta-wa" data-wa>💬 WhatsApp</a>
          </div>
          <div class="ftr-payment">
            <p class="ftr-payment-label">Paiements acceptés</p>
            <div class="ftr-pay-badges">
              <span class="ftr-pay">MTN MoMo</span>
              <span class="ftr-pay">Orange Money</span>
              <span class="ftr-pay">Virement</span>
              <span class="ftr-pay">Espèces</span>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- ═══ NEWSLETTER ═══ -->
    <div class="ftr-newsletter">
      <div class="container ftr-nl-inner">
        <div class="ftr-nl-text">
          <h4>📬 Restez informé de nos offres</h4>
          <p>Promotions exclusives · Nouveaux équipements · Actualités sportives camerounaises</p>
        </div>
        <form class="ftr-nl-form" id="ftrNlForm">
          <input type="tel" id="ftrNlPhone" class="ftr-nl-input"
                 placeholder="+237 6 XX XX XX XX — Votre WhatsApp" />
          <button type="submit" class="ftr-nl-btn">S'abonner →</button>
        </form>
      </div>
    </div>

    <!-- ═══ BOTTOM BAR ═══ -->
    <div class="ftr-bottom">
      <div class="container ftr-bottom-inner">
        <p>© <span id="year"></span> International Santa Sport · ISantas Cameroun. Tous droits réservés.</p>
        <div class="ftr-bottom-links">
          <a href="#">Mentions légales</a>
          <a href="#">CGV</a>
          <a href="#">Confidentialité</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </div>

  </footer>`;

  function init() {
    const placeholder = document.getElementById('site-footer');
    if (!placeholder) return;
    placeholder.outerHTML = HTML;

    const yr = document.getElementById('year');
    if (yr) yr.textContent = new Date().getFullYear();

    if (typeof apiFetch === 'function') {
      apiFetch('/api/settings').then(function(s) {
        const n = (s.whatsappNumber || '').replace(/\D/g, '');
        if (!n) return;
        const waUrl = 'https://wa.me/' + n + '?text=' + encodeURIComponent('Bonjour ISantas ! Je souhaite obtenir des informations.');
        document.querySelectorAll('[data-wa]').forEach(function(el) { el.href = waUrl; });
        const ph = document.getElementById('ftrPhone');
        if (ph && s.whatsappNumber) ph.textContent = s.whatsappNumber;
      }).catch(function() {});
    }

    const nlForm = document.getElementById('ftrNlForm');
    if (nlForm) {
      nlForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const phone = (document.getElementById('ftrNlPhone') || {}).value || '';
        const waEl  = document.querySelector('.ftr-soc-wa[data-wa]');
        const waHref = waEl ? waEl.href : '';
        const waNum  = waHref.replace(/.*wa\.me\//, '').split('?')[0];
        const msg = encodeURIComponent('Bonjour ISantas ! Inscrivez-moi à vos offres. Mon numéro : ' + phone);
        if (waNum) window.open('https://wa.me/' + waNum + '?text=' + msg, '_blank');
        if (typeof showToast === 'function') showToast('Merci ! Vous recevrez nos offres sur WhatsApp.');
        this.reset();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
