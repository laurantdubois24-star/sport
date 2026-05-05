-- ═══════════════════════════════════════════════════
-- SportZone — Schéma MySQL
-- Sur hébergement mutualisé : importer directement dans
-- la base existante (sans CREATE DATABASE / USE)
-- ═══════════════════════════════════════════════════

-- ── Utilisateurs ─────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id         INT          AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(100) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  role       ENUM('user','admin') DEFAULT 'user',
  created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Produits ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id          INT           AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(200)  NOT NULL,
  price       DECIMAL(10,2) NOT NULL,
  description TEXT,
  image       VARCHAR(500)  DEFAULT '',
  category    VARCHAR(100)  DEFAULT 'General',
  stock       INT           DEFAULT 0,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Commandes ────────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
  id              INT           AUTO_INCREMENT PRIMARY KEY,
  customer_name   VARCHAR(100)  NOT NULL,
  customer_phone  VARCHAR(50)   NOT NULL,
  customer_email  VARCHAR(100)  DEFAULT '',
  total           DECIMAL(10,2) NOT NULL,
  status          ENUM('pending','confirmed','shipped','delivered','cancelled') DEFAULT 'pending',
  notes           TEXT,
  created_at      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Lignes de commande ────────────────────────────
CREATE TABLE IF NOT EXISTS order_items (
  id         INT           AUTO_INCREMENT PRIMARY KEY,
  order_id   INT           NOT NULL,
  product_id INT           DEFAULT NULL,
  name       VARCHAR(200)  NOT NULL,
  price      DECIMAL(10,2) NOT NULL,
  quantity   INT           NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Paramètres du site ───────────────────────────
CREATE TABLE IF NOT EXISTS settings (
  id               INT          AUTO_INCREMENT PRIMARY KEY,
  slogan           VARCHAR(500) DEFAULT 'Spécialiste équipement sportif au Cameroun',
  whatsapp_number  VARCHAR(50)  DEFAULT '+237600000000',
  facebook_url     VARCHAR(255) DEFAULT '',
  instagram_url    VARCHAR(255) DEFAULT '',
  tiktok_url       VARCHAR(255) DEFAULT '',
  youtube_url      VARCHAR(255) DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Ligne unique de paramètres (upsert via id=1)
INSERT IGNORE INTO settings (id, slogan, whatsapp_number)
VALUES (1, 'Spécialiste équipement sportif au Cameroun', '+237600000000');

-- ── Articles du blog ─────────────────────────────
CREATE TABLE IF NOT EXISTS blog_posts (
  id          INT           AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(255)  NOT NULL,
  slug        VARCHAR(255)  DEFAULT '',
  excerpt     TEXT,
  content     LONGTEXT,
  category    VARCHAR(100)  DEFAULT 'Actualités',
  image       VARCHAR(500)  DEFAULT '',
  published   TINYINT(1)    DEFAULT 0,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
