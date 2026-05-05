-- ═══════════════════════════════════════════════════════════
-- ISantas — Migration : ajout de la table blog_posts
-- Pour les installations existantes (schema.sql déjà importé)
-- phpMyAdmin : Importer ce fichier
-- ou : mysql -u root -p sports_store < migration_blog.sql
-- ═══════════════════════════════════════════════════════════

USE sports_store;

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
