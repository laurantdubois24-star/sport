const express   = require('express');
const router    = express.Router();
const BlogPost  = require('../models/BlogPost');
const adminAuth = require('../middleware/adminAuth');

// ── Public ────────────────────────────────────────────────────────────────────

// GET /api/blog — articles publiés
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const posts = await BlogPost.findAll({ publishedOnly: true, category });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

// GET /api/blog/:id — article unique
router.get('/:id', async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post || !post.published)
      return res.status(404).json({ message: 'Article introuvable' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// ── Admin ─────────────────────────────────────────────────────────────────────

// GET /api/blog/admin/all — tous les articles (y compris brouillons)
router.get('/admin/all', adminAuth, async (req, res) => {
  try {
    const posts = await BlogPost.findAll({ publishedOnly: false });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// POST /api/blog — créer un article
router.post('/', adminAuth, async (req, res) => {
  try {
    const { title, slug, excerpt, content, category, image, published } = req.body;
    if (!title) return res.status(400).json({ message: 'Le titre est obligatoire' });
    const post = await BlogPost.create({ title, slug, excerpt, content, category, image, published });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

// PUT /api/blog/:id — modifier un article
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Article introuvable' });
    const updated = await BlogPost.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

// DELETE /api/blog/:id
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Article introuvable' });
    await BlogPost.deleteById(req.params.id);
    res.json({ message: 'Article supprimé' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
