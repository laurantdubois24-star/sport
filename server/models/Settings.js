const db = require('../db');

function map(row) {
  if (!row) return null;
  return {
    slogan:         row.slogan,
    whatsappNumber: row.whatsapp_number,
    facebookUrl:    row.facebook_url   || '',
    instagramUrl:   row.instagram_url  || '',
    tiktokUrl:      row.tiktok_url     || '',
    youtubeUrl:     row.youtube_url    || '',
  };
}

const Settings = {
  async get() {
    try {
      const [rows] = await db.execute('SELECT * FROM settings WHERE id = 1 LIMIT 1');
      return map(rows[0]);
    } catch {
      // Colonnes sociales absentes (migration non encore exécutée)
      const [rows] = await db.execute(
        'SELECT id, slogan, whatsapp_number FROM settings WHERE id = 1 LIMIT 1'
      );
      return map(rows[0]);
    }
  },

  async update({ slogan, whatsappNumber, facebookUrl, instagramUrl, tiktokUrl, youtubeUrl }) {
    const [rows] = await db.execute('SELECT id FROM settings LIMIT 1');
    const exists = rows.length > 0;

    // Essaie la requête complète (avec colonnes sociales)
    try {
      if (exists) {
        await db.execute(
          `UPDATE settings
           SET slogan = ?, whatsapp_number = ?,
               facebook_url = ?, instagram_url = ?,
               tiktok_url = ?,  youtube_url = ?
           WHERE id = 1`,
          [slogan, whatsappNumber,
           facebookUrl || '', instagramUrl || '',
           tiktokUrl   || '', youtubeUrl   || '']
        );
      } else {
        await db.execute(
          `INSERT INTO settings
             (slogan, whatsapp_number, facebook_url, instagram_url, tiktok_url, youtube_url)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [slogan, whatsappNumber,
           facebookUrl || '', instagramUrl || '',
           tiktokUrl   || '', youtubeUrl   || '']
        );
      }
    } catch (err) {
      // Fallback : colonnes sociales manquantes → sauvegarde slogan + whatsapp uniquement
      if (err.code === 'ER_BAD_FIELD_ERROR') {
        if (exists) {
          await db.execute(
            'UPDATE settings SET slogan = ?, whatsapp_number = ? WHERE id = 1',
            [slogan, whatsappNumber]
          );
        } else {
          await db.execute(
            'INSERT INTO settings (slogan, whatsapp_number) VALUES (?, ?)',
            [slogan, whatsappNumber]
          );
        }
      } else {
        throw err;
      }
    }

    return this.get();
  },
};

module.exports = Settings;
