const db = require('../db');

// Convertit les colonnes snake_case MySQL → camelCase pour l'API
function map(row, items = []) {
  if (!row) return null;
  return {
    _id:           String(row.id),
    id:            row.id,
    customerName:  row.customer_name,
    customerPhone: row.customer_phone,
    customerEmail: row.customer_email || '',
    total:         parseFloat(row.total),
    status:        row.status,
    notes:         row.notes || '',
    createdAt:     row.created_at,
    items,
  };
}

async function getItems(orderId) {
  const [rows] = await db.execute(
    'SELECT * FROM order_items WHERE order_id = ?',
    [orderId]
  );
  return rows.map(r => ({
    productId: r.product_id,
    name:      r.name,
    price:     parseFloat(r.price),
    quantity:  r.quantity,
  }));
}

const Order = {
  async findAll() {
    const [orders] = await db.execute('SELECT * FROM orders ORDER BY created_at DESC');
    const result = [];
    for (const o of orders) {
      result.push(map(o, await getItems(o.id)));
    }
    return result;
  },

  async findById(id) {
    const [rows] = await db.execute('SELECT * FROM orders WHERE id = ?', [id]);
    if (!rows[0]) return null;
    return map(rows[0], await getItems(id));
  },

  async findRecent(limit = 5) {
    const [orders] = await db.execute(
      'SELECT * FROM orders ORDER BY created_at DESC LIMIT ?',
      [limit]
    );
    const result = [];
    for (const o of orders) {
      result.push(map(o, await getItems(o.id)));
    }
    return result;
  },

  async create({ customerName, customerPhone, customerEmail = '', total, notes = '', items = [] }) {
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();

      const [result] = await conn.execute(
        'INSERT INTO orders (customer_name, customer_phone, customer_email, total, notes) VALUES (?, ?, ?, ?, ?)',
        [customerName, customerPhone, customerEmail, total, notes]
      );
      const orderId = result.insertId;

      for (const item of items) {
        await conn.execute(
          'INSERT INTO order_items (order_id, product_id, name, price, quantity) VALUES (?, ?, ?, ?, ?)',
          [orderId, item.productId || null, item.name, item.price, item.quantity]
        );
      }

      await conn.commit();
      return this.findById(orderId);
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  },

  async update(id, data) {
    const sets   = [];
    const params = [];
    if (data.status !== undefined) { sets.push('status = ?'); params.push(data.status); }
    if (data.notes  !== undefined) { sets.push('notes = ?');  params.push(data.notes); }
    if (!sets.length) return this.findById(id);
    params.push(id);
    await db.execute(`UPDATE orders SET ${sets.join(', ')} WHERE id = ?`, params);
    return this.findById(id);
  },

  async deleteById(id) {
    await db.execute('DELETE FROM orders WHERE id = ?', [id]);
  },

  async count() {
    const [rows] = await db.execute('SELECT COUNT(*) AS cnt FROM orders');
    return rows[0].cnt;
  },

  async totalRevenue() {
    const [rows] = await db.execute(
      "SELECT COALESCE(SUM(total), 0) AS rev FROM orders WHERE status != 'cancelled'"
    );
    return parseFloat(rows[0].rev);
  },

  async countPending() {
    const [rows] = await db.execute("SELECT COUNT(*) AS cnt FROM orders WHERE status = 'pending'");
    return rows[0].cnt;
  },

};

module.exports = Order;
