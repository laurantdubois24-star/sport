const db = require('../db');

function map(p) {
  if (!p) return null;
  return { ...p, _id: String(p.id) };
}

const Product = {
  async findAll({ search, category, sort } = {}) {
    let sql    = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (search) {
      sql += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    if (category) {
      sql += ' AND category = ?';
      params.push(category);
    }

    if (sort === 'price_asc')  sql += ' ORDER BY price ASC';
    else if (sort === 'price_desc') sql += ' ORDER BY price DESC';
    else sql += ' ORDER BY created_at DESC';

    const [rows] = await db.execute(sql, params);
    return rows.map(map);
  },

  async findById(id) {
    const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [id]);
    return map(rows[0]);
  },

  async create({ name, price, description = '', image = '', category = 'General', stock = 0 }) {
    const [result] = await db.execute(
      'INSERT INTO products (name, price, description, image, category, stock) VALUES (?, ?, ?, ?, ?, ?)',
      [name, price, description, image, category, stock]
    );
    return this.findById(result.insertId);
  },

  async update(id, data) {
    const allowed = ['name', 'price', 'description', 'image', 'category', 'stock'];
    const sets    = [];
    const params  = [];

    for (const key of allowed) {
      if (data[key] !== undefined) {
        sets.push(`${key} = ?`);
        params.push(data[key]);
      }
    }
    if (!sets.length) return this.findById(id);

    params.push(id);
    await db.execute(`UPDATE products SET ${sets.join(', ')} WHERE id = ?`, params);
    return this.findById(id);
  },

  async deleteById(id) {
    await db.execute('DELETE FROM products WHERE id = ?', [id]);
  },

  async count() {
    const [rows] = await db.execute('SELECT COUNT(*) AS cnt FROM products');
    return rows[0].cnt;
  },

  async countLowStock(threshold = 5) {
    const [rows] = await db.execute(
      'SELECT COUNT(*) AS cnt FROM products WHERE stock <= ? AND stock >= 0',
      [threshold]
    );
    return rows[0].cnt;
  },

  async findLowStock(threshold = 5) {
    const [rows] = await db.execute(
      'SELECT * FROM products WHERE stock <= ? AND stock >= 0 ORDER BY stock ASC LIMIT 10',
      [threshold]
    );
    return rows.map(map);
  },
};

module.exports = Product;
