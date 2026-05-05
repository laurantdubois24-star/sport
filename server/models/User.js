const db = require('../db');

// Ajoute _id pour compatibilité avec le code client existant
function map(row) {
  if (!row) return null;
  return { ...row, _id: String(row.id) };
}

const User = {
  async findByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return map(rows[0]);
  },

  async findById(id) {
    const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [id]);
    return map(rows[0]);
  },

  async findAll() {
    const [rows] = await db.execute(
      'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC'
    );
    return rows.map(map);
  },

  async create({ name, email, password, role = 'user' }) {
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, password, role]
    );
    return { id: result.insertId, _id: String(result.insertId), name, email, role };
  },

  async update(id, data) {
    const allowed = ['name', 'email', 'password', 'role'];
    const sets = [];
    const params = [];
    for (const key of allowed) {
      if (data[key] !== undefined) { sets.push(`${key} = ?`); params.push(data[key]); }
    }
    if (!sets.length) return;
    params.push(id);
    await db.execute(`UPDATE users SET ${sets.join(', ')} WHERE id = ?`, params);
  },

  async deleteById(id) {
    await db.execute('DELETE FROM users WHERE id = ?', [id]);
  },

  async countCustomers() {
    const [rows] = await db.execute("SELECT COUNT(*) AS cnt FROM users WHERE role = 'user'");
    return rows[0].cnt;
  },
};

module.exports = User;
