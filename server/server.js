const express = require('express');
const cors    = require('cors');
const path    = require('path');
require('dotenv').config();

const app = express();
const db  = require('./db');

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({
  origin: [
    'https://ridemax.shop',
    'https://www.ridemax.shop',
    'http://localhost:5000',
  ],
  credentials: true,
}));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ── API Routes ──────────────────────────────────────────────────────────────
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders',   require('./routes/orders'));
app.use('/api/admin',    require('./routes/admin'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api/upload',   require('./routes/upload'));
app.use('/api/blog',     require('./routes/blog'));

// ── Static Files ────────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, '../client')));
app.use('/admin', express.static(path.join(__dirname, '../admin')));

// ── MySQL connection test + seed ────────────────────────────────────────────
async function init() {
  try {
    const conn = await db.getConnection();
    conn.release();
    console.log('✅ MySQL connecté');
    await seedDefaults();
  } catch (err) {
    console.error('❌ MySQL erreur de connexion :', err.message);
    console.log('   Vérifiez que MySQL est démarré et que le fichier .env est correct');
    console.log('   Importez schema.sql d\'abord : mysql -u root -p < schema.sql');
  }
}

async function seedDefaults() {
  const bcrypt = require('bcryptjs');

  // Paramètres par défaut
  const [sets] = await db.execute('SELECT id FROM settings LIMIT 1');
  if (!sets.length) {
    await db.execute(
      'INSERT INTO settings (slogan, whatsapp_number) VALUES (?, ?)',
      ['Your Ultimate Sports Destination', '1234567890']
    );
    console.log('⚙️  Paramètres par défaut créés');
  }

  // Compte admin par défaut
  const [admins] = await db.execute("SELECT id FROM users WHERE role = 'admin' LIMIT 1");
  if (!admins.length) {
    const hash = await bcrypt.hash('admin123', 10);
    await db.execute(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Admin', 'admin@sportzone.com', hash, 'admin']
    );
    console.log('👤 Admin par défaut : admin@sportzone.com / admin123');
  }
}

init();

// ── Start ───────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
  console.log(`🛒 Boutique : http://localhost:${PORT}/`);
  console.log(`🔧 Admin    : http://localhost:${PORT}/admin/`);
});
