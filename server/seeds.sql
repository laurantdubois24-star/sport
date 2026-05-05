-- ═══════════════════════════════════════════════════════════
-- ISantas — Produits de démonstration (prix en FCFA)
-- Importer via phpMyAdmin : Importer > choisir ce fichier
-- ou : mysql -u root -p sports_store < seeds.sql
-- ═══════════════════════════════════════════════════════════

USE sports_store;

INSERT INTO products (name, price, description, image, category, stock) VALUES

-- ── Textiles ──────────────────────────────────────────────
('Maillot de football personnalisable',
 19500,
 'Maillot léger en polyester respirant, disponible en plusieurs coloris. Personnalisation flocage/broderie disponible (nom, numéro, logo club).',
 '', 'Textiles', 50),

('Short de football club',
 9500,
 'Short technique avec ceinture élastique et cordon de serrage. Tissu séchage rapide, coupe droite confortable.',
 '', 'Textiles', 80),

('Survêtement d\'entraînement (veste + pantalon)',
 36000,
 'Ensemble d\'entraînement coupe-vent léger. Idéal pour les séances sur le terrain. Disponible du S au 3XL.',
 '', 'Textiles', 40),

('Maillot basketball personnalisable',
 18000,
 'Maillot réversible ou simple face pour équipes de basketball. Tissu mesh respirant, personnalisation numéro et nom.',
 '', 'Textiles', 45),

('Tenue handball (maillot + short)',
 27500,
 'Pack maillot + short pour équipes de handball. Tissu stretch 4 directions, liberté de mouvement maximale.',
 '', 'Textiles', 35),

-- ── Équipements club ──────────────────────────────────────
('Ballon de football d\'entraînement — lot de 10',
 59000,
 'Lot de 10 ballons d\'entraînement taille 5, pré-gonflés, résistants à l\'abrasion. Idéal pour les séances collectives.',
 '', 'Équipements club', 20),

('Filets de but de football (la paire)',
 42500,
 'Paire de filets pour buts 7,32 m × 2,44 m. Maille carrée 120 mm, corde polyéthylène haute densité.',
 '', 'Équipements club', 15),

('Dossards d\'entraînement — lot de 20',
 15000,
 'Lot de 20 dossards légers en filet. 10 couleurs disponibles, taille unique adulte. Idéal pour distinguer les équipes.',
 '', 'Équipements club', 60),

('Sac à ballons (contient 12 ballons)',
 23000,
 'Sac en filet résistant avec bandoulière réglable. Fermeture cordon, capacité 12 ballons taille 5.',
 '', 'Équipements club', 25),

('Cage de football pliable — 3 m × 2 m',
 97500,
 'But de football portable en aluminium léger. Montage en 5 minutes, livré avec filet et sac de transport.',
 '', 'Équipements club', 10),

-- ── Arbitrage ─────────────────────────────────────────────
('Kit arbitre complet (veste + short + chaussettes)',
 32500,
 'Tenue officielle arbitre avec veste zippée, short et chaussettes. Disponible en noir, jaune fluo, rouge. Poches pour cartons.',
 '', 'Arbitrage', 30),

('Sifflet professionnel Fox40 Classic',
 8500,
 'Sifflet sans bille, son puissant jusqu\'à 115 dB. Inaltérable à l\'humidité, idéal pour tous sports collectifs.',
 '', 'Arbitrage', 100),

('Set cartons rouge + jaune (10 paires)',
 5500,
 'Set de 10 cartons jaunes et 10 cartons rouges en PVC rigide. Format officiel 7 × 11 cm.',
 '', 'Arbitrage', 80),

('Chronomètre arbitre digital',
 13000,
 'Chronomètre digital waterproof avec fonctions compte à rebours, mémoire de temps et alarme sonore.',
 '', 'Arbitrage', 40),

-- ── Entraînement ──────────────────────────────────────────
('Plots d\'entraînement — lot de 20',
 13000,
 'Lot de 20 plots colorés (rouge, jaune, vert, bleu). Hauteur 23 cm, base antidérapante, empilables.',
 '', 'Entraînement', 70),

('Échelle de vitesse et d\'agilité (6 m)',
 16500,
 'Échelle de coordination 6 mètres avec 10 échelons. Barreaux réglables, sac de rangement inclus.',
 '', 'Entraînement', 35),

('Mini-haies d\'athlétisme — lot de 10',
 26000,
 'Lot de 10 mini-haies réglables en hauteur (15, 20, 30 cm). Légères et robustes, idéales pour les exercices de vitesse.',
 '', 'Entraînement', 25),

('Mannequin d\'entraînement articulé',
 36000,
 'Mannequin pour entraînement à la frappe et dribble. Hauteur réglable 120–190 cm, base lestée anti-basculement.',
 '', 'Entraînement', 12),

-- ── Accessoires ───────────────────────────────────────────
('Sac de sport multipoches 40 L',
 18500,
 'Sac de sport spacieux avec compartiment chaussures séparé, 3 poches extérieures et bandoulière rembourrée.',
 '', 'Accessoires', 55),

('Gants de gardien de but — niveau club',
 23000,
 'Gants gardien latex 4 mm, coupe Negative Cut. Bande de fermeture large, doigts anatomiques. Du 5 au 11.',
 '', 'Accessoires', 40),

('Protège-tibias à chaussettes intégrées',
 6500,
 'Protège-tibias avec chaussette de maintien intégrée. Protection certifiée, tailles XS à XL.',
 '', 'Accessoires', 90),

('Bouteille d\'eau sport 1 L avec paille',
 8000,
 'Bouteille isotherme 1 litre avec bec verseur intégré. Sans BPA, résistante aux chocs, lavable en machine.',
 '', 'Accessoires', 60),

-- ── Promotions ────────────────────────────────────────────
('Pack Équipement Débutant — Maillot + Short + Chaussettes',
 23000,
 '🔥 PROMO — Pack complet pour joueurs débutants : 1 maillot + 1 short + 1 paire de chaussettes. Économisez 10 000 FCFA vs achat séparé !',
 '', 'Promotions', 30),

('Lot 5 maillots club — PROMO fin de saison',
 78000,
 '🔥 PROMO — Lot de 5 maillots personnalisables au prix exceptionnel. Idéal pour compléter une équipe. Flocage inclus.',
 '', 'Promotions', 20),

('Kit Arbitre Complet + Sifflet Fox40 — PACK',
 36000,
 '🔥 PROMO — Kit arbitre (veste + short + chaussettes) + sifflet Fox40 Classic. 8 000 FCFA d\'économie vs achat séparé !',
 '', 'Promotions', 18);

-- ── Maillots nationaux africains — CAN 2024 ──────────────
INSERT INTO products (name, price, description, image, category, stock) VALUES

('Maillot Cameroun — Domicile (CAN 2024)',
 25000,
 'Maillot officiel des Lions Indomptables du Cameroun, version domicile. Équipementier ONE. Tissu technique respirant, coupe ajustée.',
 'images/Maillot/Maillot-home-Cameroun-One-CAN-2024-.png', 'Maillots nationaux', 30),

('Maillot Cameroun — Extérieur (CAN 2024)',
 25000,
 'Maillot officiel des Lions Indomptables du Cameroun, version extérieur. Équipementier ONE. Design moderne aux couleurs nationales.',
 'images/Maillot/Maillot-away-Cameroun-One-CAN-2024-.png', 'Maillots nationaux', 30),

('Maillot Cameroun — Third (CAN 2024)',
 22000,
 'Troisième maillot officiel des Lions Indomptables du Cameroun. Équipementier ONE. Design exclusif CAN 2024.',
 'images/Maillot/Maillot-third-Cameroun-One-CAN-2024-.png', 'Maillots nationaux', 25),

('Maillot Côte d\'Ivoire — Domicile (CAN 2024)',
 27000,
 'Maillot officiel des Éléphants de Côte d\'Ivoire. Équipementier Puma. Champion CAN 2024 à domicile.',
 'images/Maillot/Maillot-home-Cote-dIvoire-Puma-CAN-2024-.png', 'Maillots nationaux', 25),

('Maillot Côte d\'Ivoire — Extérieur (CAN 2024)',
 27000,
 'Maillot extérieur des Éléphants de Côte d\'Ivoire. Équipementier Puma. Design épuré pour la CAN 2024.',
 'images/Maillot/Maillot-away-Cote-dIvoire-Puma-CAN-2024-.png', 'Maillots nationaux', 25),

('Maillot Algérie — Domicile (CAN 2024)',
 26000,
 'Maillot officiel des Fennecs d\'Algérie. Équipementier Adidas. Blanc iconique des champions d\'Afrique.',
 'images/Maillot/Maillot-home-Algerie-adidas-CAN-2024-.png', 'Maillots nationaux', 25),

('Maillot Algérie — Extérieur (CAN 2024)',
 26000,
 'Maillot extérieur des Fennecs d\'Algérie. Équipementier Adidas. Design vert et rouge pour la CAN 2024.',
 'images/Maillot/Maillot-away-Algerie-adidas-CAN-2024-.png', 'Maillots nationaux', 25),

('Maillot Maroc — Domicile (Coupe du Monde 2022)',
 28000,
 'Maillot officiel des Lions de l\'Atlas. Équipementier Puma. Version domicile portée lors de la Coupe du Monde Qatar 2022.',
 'images/Maillot/Maillot-domicile-Maroc-Puma-coupe-du-monde-football-Qatar-2022.png', 'Maillots nationaux', 20),

('Maillot Maroc — Extérieur (Coupe du Monde 2022)',
 28000,
 'Maillot extérieur des Lions de l\'Atlas. Équipementier Puma. Porté lors du parcours historique au Qatar 2022.',
 'images/Maillot/nouveau-maillot-extérieur-maroc-coupe-du-monde-qatar-2022-puma-football.jpg', 'Maillots nationaux', 20),

('Maillot Égypte — Domicile (CAN 2024)',
 26000,
 'Maillot officiel des Pharaons d\'Égypte. Équipementier Puma. Rouge passion pour les 7 fois champions d\'Afrique.',
 'images/Maillot/Maillot-home-Egypte-Puma-CAN-2024.png', 'Maillots nationaux', 20),

('Maillot Égypte — Extérieur (CAN 2024)',
 26000,
 'Maillot extérieur des Pharaons d\'Égypte. Équipementier Puma. Design blanc et rouge pour la CAN 2024.',
 'images/Maillot/Maillot-away-Egypte-Puma-CAN-2024.png', 'Maillots nationaux', 20),

('Maillot Mali — Domicile (CAN 2024)',
 24000,
 'Maillot officiel des Aigles du Mali. Équipementier Airness. Design aux couleurs nationales vertes, jaunes et rouges.',
 'images/Maillot/Maillot-home-Mali-Airness-CAN-2024.png', 'Maillots nationaux', 20),

('Maillot Mali — Extérieur (CAN 2024)',
 24000,
 'Maillot extérieur des Aigles du Mali. Équipementier Airness. Version alternative pour la CAN 2024.',
 'images/Maillot/Maillot-away-Mali-Airness-CAN-2024-.png', 'Maillots nationaux', 20),

('Maillot Tunisie — Domicile (CAN 2024)',
 24000,
 'Maillot officiel des Aigles de Carthage. Équipementier Kappa. Rouge et blanc des champions du Maghreb.',
 'images/Maillot/Maillot-domicile-Tunisie-Kappa-CAN-2024-.png', 'Maillots nationaux', 20),

('Maillot Tunisie — Extérieur (CAN 2024)',
 24000,
 'Maillot extérieur des Aigles de Carthage. Équipementier Kappa. Design épuré pour la CAN 2024.',
 'images/Maillot/Maillot-exterieur-Tunisie-Kappa-CAN-2024.png', 'Maillots nationaux', 20),

('Maillot Ghana — Domicile (Coupe du Monde 2022)',
 25000,
 'Maillot officiel des Black Stars du Ghana. Équipementier Puma. Version domicile Qatar 2022.',
 'images/Maillot/Maillot-domicile-Ghana-Puma-coupe-du-monde-football-Qatar-2022.png', 'Maillots nationaux', 15),

('Maillot Ghana — Extérieur (Coupe du Monde 2022)',
 25000,
 'Maillot extérieur des Black Stars du Ghana. Équipementier Puma. Design signature noir et or Qatar 2022.',
 'images/Maillot/Maillot-extérieur-Ghana-Puma-coupe-du-monde-football-Qatar-2022.png', 'Maillots nationaux', 15),

('Maillot RD Congo — Domicile (CAN 2024)',
 23000,
 'Maillot officiel des Léopards de la RD Congo. Équipementier Umbro. Bleu et rouge congolais pour la CAN 2024.',
 'images/Maillot/Maillot-home-RD-Congo-Umbro-CAN-2024.png', 'Maillots nationaux', 20),

('Maillot RD Congo — Extérieur (CAN 2024)',
 23000,
 'Maillot extérieur des Léopards de la RD Congo. Équipementier Umbro.',
 'images/Maillot/Maillot-away-RD-Congo-Umbro-CAN-2024.png', 'Maillots nationaux', 20),

('Maillot RD Congo — Third (CAN 2024)',
 21000,
 'Troisième maillot des Léopards de la RD Congo. Équipementier Umbro. Design exclusif CAN 2024.',
 'images/Maillot/Maillot-third-RD-Congo-Umbro-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Afrique du Sud — Domicile (CAN 2024)',
 24000,
 'Maillot officiel de Bafana Bafana. Équipementier Le Coq Sportif. Jaune emblématique des champions africains.',
 'images/Maillot/Maillot-domicile-Afrique-du-Sud-Le-Coq-Sportif-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Afrique du Sud — Extérieur (CAN 2024)',
 24000,
 'Maillot extérieur de Bafana Bafana. Équipementier Le Coq Sportif. CAN 2024.',
 'images/Maillot/Maillot-away-Afrique-du-Sud-Le-Coq-Sportif-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Angola — Domicile (CAN 2024)',
 22000,
 'Maillot officiel des Palancas Negras de l\'Angola. Équipementier Lacatoni.',
 'images/Maillot/Maillot-home-Angola-Lacatoni-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Angola — Extérieur (CAN 2024)',
 22000,
 'Maillot extérieur des Palancas Negras de l\'Angola. Équipementier Lacatoni. CAN 2024.',
 'images/Maillot/Maillot-away-Angola-Lacatoni-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Angola — Third (CAN 2024)',
 20000,
 'Troisième maillot des Palancas Negras. Équipementier Lacatoni. Design exclusif CAN 2024.',
 'images/Maillot/Maillot-third-Angola-Lacatoni-CAN-2024.png', 'Maillots nationaux', 10),

('Maillot Burkina Faso — Domicile (CAN 2024)',
 22000,
 'Maillot officiel des Étalons du Burkina Faso. Équipementier Tovio. Rouge et vert pour la CAN 2024.',
 'images/Maillot/Maillot-home-Burkina-Faso-Tovio-CAN-2024-.png', 'Maillots nationaux', 15),

('Maillot Burkina Faso — Extérieur (CAN 2024)',
 22000,
 'Maillot extérieur des Étalons du Burkina Faso. Équipementier Tovio.',
 'images/Maillot/Maillot-away-Burkina-Faso-Tovio-CAN-2024-.png', 'Maillots nationaux', 15),

('Maillot Burkina Faso — Third (CAN 2024)',
 20000,
 'Troisième maillot des Étalons du Burkina Faso. Équipementier Tovio. Design alternatif CAN 2024.',
 'images/Maillot/Maillot-third-Burkina-Faso-Tovio-CAN-2024-.png', 'Maillots nationaux', 10),

('Maillot Cap-Vert — Domicile (CAN 2024)',
 22000,
 'Maillot officiel des Tubarões Azuis du Cap-Vert. Équipementier Tempo.',
 'images/Maillot/Maillot-home-Cap-Vert-Tempo-CAN-2024-.png', 'Maillots nationaux', 15),

('Maillot Cap-Vert — Extérieur (CAN 2024)',
 22000,
 'Maillot extérieur des Tubarões Azuis du Cap-Vert. Équipementier Tempo. CAN 2024.',
 'images/Maillot/Maillot-away-Cap-Vert-Tempo-CAN-2024-.png', 'Maillots nationaux', 15),

('Maillot Gambie — Domicile (CAN 2024)',
 21000,
 'Maillot officiel des Scorpions de Gambie. Équipementier Saller.',
 'images/Maillot/Maillot-home-Gambie-Saller-CAN-2024-.png', 'Maillots nationaux', 15),

('Maillot Gambie — Extérieur (CAN 2024)',
 21000,
 'Maillot extérieur des Scorpions de Gambie. Équipementier Saller. CAN 2024.',
 'images/Maillot/Maillot-away-Gambie-Saller-CAN-2024-.png', 'Maillots nationaux', 15),

('Maillot Mauritanie — Domicile (CAN 2024)',
 21000,
 'Maillot officiel des Mourabitounes de Mauritanie. Équipementier AB Sport.',
 'images/Maillot/Maillot-home-Mauritanie-AB-Sport-CAN-2024-.png', 'Maillots nationaux', 15),

('Maillot Mauritanie — Extérieur (CAN 2024)',
 21000,
 'Maillot extérieur des Mourabitounes de Mauritanie. Équipementier AB Sport.',
 'images/Maillot/Maillot-away-Mauritanie-AB-Sport-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Mozambique — Domicile (CAN 2024)',
 21000,
 'Maillot officiel des Mambas du Mozambique. Équipementier Lacatoni.',
 'images/Maillot/Maillot-home-Mozambique-Lacatoni-CAN-2024-.png', 'Maillots nationaux', 15),

('Maillot Mozambique — Extérieur (CAN 2024)',
 21000,
 'Maillot extérieur des Mambas du Mozambique. Équipementier Lacatoni.',
 'images/Maillot/Maillot-away-Mozambique-Lacatoni-CAN-2024-.png', 'Maillots nationaux', 15),

('Maillot Mozambique — Third (CAN 2024)',
 19000,
 'Troisième maillot des Mambas du Mozambique. Équipementier Lacatoni. Design exclusif.',
 'images/Maillot/Maillot-third-Mozambique-Lacatoni-CAN-2024-.png', 'Maillots nationaux', 10),

('Maillot Tanzanie — Domicile (CAN 2024)',
 21000,
 'Maillot officiel des Taifa Stars de Tanzanie. Équipementier Sandaland.',
 'images/Maillot/Maillot-home-Tanzanie-Sandaland-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Tanzanie — Extérieur (CAN 2024)',
 21000,
 'Maillot extérieur des Taifa Stars de Tanzanie. Équipementier Sandaland.',
 'images/Maillot/Maillot-away-Tanzanie-Sandaland-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Tanzanie — Third (CAN 2024)',
 19000,
 'Troisième maillot des Taifa Stars de Tanzanie. Équipementier Sandaland. Design alternatif.',
 'images/Maillot/Maillot-third-Tanzanie-Sandaland-CAN-2024.png', 'Maillots nationaux', 10),

('Maillot Zambie — Domicile (CAN 2024)',
 21000,
 'Maillot officiel des Chipolopolo de Zambie. Équipementier CU.',
 'images/Maillot/Maillot-home-Zambie-CU-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Zambie — Extérieur (CAN 2024)',
 21000,
 'Maillot extérieur des Chipolopolo de Zambie. Équipementier CU.',
 'images/Maillot/Maillot-away-Zambie-CU-CAN-2024.png', 'Maillots nationaux', 15),

('Maillot Zambie — Third (CAN 2024)',
 19000,
 'Troisième maillot des Chipolopolo de Zambie. Équipementier CU. Design exclusif CAN 2024.',
 'images/Maillot/Maillot-third-Zambie-CU-CAN-2024.png', 'Maillots nationaux', 10);

-- ── Ballons Adidas Tiro Club ──────────────────────────────
INSERT INTO products (name, price, description, image, category, stock) VALUES

('Ballon Adidas Tiro Club — Taille 3',
 9500,
 'Ballon d\'entraînement Adidas Tiro Club taille 3. Idéal pour les enfants (6–9 ans). Couture machine, caoutchouc naturel, résistant à l\'abrasion.',
 'images/ballons/ballon-adidas-tiro-club-t3.jpg', 'Ballons', 50),

('Ballon Adidas Tiro Club — Taille 4 Rose',
 11500,
 'Ballon d\'entraînement Adidas Tiro Club taille 4. Pour les jeunes joueurs (9–12 ans). Coloris rose, couture machine, surface texturée.',
 'images/ballons/ballon-adidas-tiro-club-t4-rose.jpg', 'Ballons', 50),

('Ballon Adidas Tiro Club — Taille 5 Bleu',
 13500,
 'Ballon d\'entraînement Adidas Tiro Club taille 5. Taille officielle adulte. Coloris bleu, excellent rapport qualité/prix pour les clubs.',
 'images/ballons/ballon-adidas-tiro-club-t5-bleu.jpg', 'Ballons', 60),

('Ballon Adidas Tiro Club — Taille 5 Noir',
 13500,
 'Ballon d\'entraînement Adidas Tiro Club taille 5. Taille officielle adulte. Coloris noir classique, idéal pour l\'entraînement intensif.',
 'images/ballons/ballon-adidas-tiro-club-t5-noir.jpg', 'Ballons', 60),

('Lot 20 ballons Adidas Tiro T4 — Vert Fluo',
 195000,
 'Lot de 20 ballons Adidas Tiro Club taille 4, coloris vert fluo. Idéal pour équiper une académie ou un club. Prix dégressif — économisez 35 000 FCFA vs achat à l\'unité.',
 'images/ballons/lot-20-ballons-t4-adidas-tiro-vert-fluo.jpg', 'Ballons', 15);
