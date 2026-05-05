const db = require('../db');

function map(p) {
  if (!p) return null;
  return { ...p, _id: String(p.id) };
}

const BlogPost = {
  async findAll({ publishedOnly = false, category } = {}) {
    let sql = 'SELECT * FROM blog_posts WHERE 1=1';
    const params = [];
    if (publishedOnly) { sql += ' AND published = 1'; }
    if (category) { sql += ' AND category = ?'; params.push(category); }
    sql += ' ORDER BY created_at DESC';
    const [rows] = await db.execute(sql, params);
    return rows.map(map);
  },

  async findById(id) {
    const [rows] = await db.execute('SELECT * FROM blog_posts WHERE id = ?', [id]);
    return map(rows[0]);
  },

  async create({ title, slug = '', excerpt = '', content = '', category = 'Actualités', image = '', published = false }) {
    const [result] = await db.execute(
      'INSERT INTO blog_posts (title, slug, excerpt, content, category, image, published) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, slug, excerpt, content, category, image, published ? 1 : 0]
    );
    return this.findById(result.insertId);
  },

  async update(id, data) {
    const allowed = ['title', 'slug', 'excerpt', 'content', 'category', 'image', 'published'];
    const sets = [];
    const params = [];
    for (const key of allowed) {
      if (data[key] !== undefined) {
        sets.push(`${key} = ?`);
        params.push(key === 'published' ? (data[key] ? 1 : 0) : data[key]);
      }
    }
    if (!sets.length) return this.findById(id);
    params.push(id);
    await db.execute(`UPDATE blog_posts SET ${sets.join(', ')} WHERE id = ?`, params);
    return this.findById(id);
  },

  async deleteById(id) {
    await db.execute('DELETE FROM blog_posts WHERE id = ?', [id]);
  },

  async count() {
    const [rows] = await db.execute('SELECT COUNT(*) AS cnt FROM blog_posts');
    return rows[0].cnt;
  },

  async countPublished() {
    const [rows] = await db.execute('SELECT COUNT(*) AS cnt FROM blog_posts WHERE published = 1');
    return rows[0].cnt;
  },
};

module.exports = BlogPost;
