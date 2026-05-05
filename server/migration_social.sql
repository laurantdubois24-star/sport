-- Migration : ajout des colonnes réseaux sociaux dans la table settings
ALTER TABLE settings
  ADD COLUMN IF NOT EXISTS facebook_url  VARCHAR(255) DEFAULT '' AFTER whatsapp_number,
  ADD COLUMN IF NOT EXISTS instagram_url VARCHAR(255) DEFAULT '' AFTER facebook_url,
  ADD COLUMN IF NOT EXISTS tiktok_url    VARCHAR(255) DEFAULT '' AFTER instagram_url,
  ADD COLUMN IF NOT EXISTS youtube_url   VARCHAR(255) DEFAULT '' AFTER tiktok_url;
