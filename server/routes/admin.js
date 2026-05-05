const express   = require('express');
const router    = express.Router();
const bcrypt    = require('bcryptjs');
const User      = require('../models/User');
const Product   = require('../models/Product');
const Order     = require('../models/Order');
const BlogPost  = require('../models/BlogPost');
const adminAuth = require('../middleware/adminAuth');

// GET /api/admin/stats  — chiffres du tableau de bord
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const [totalOrders, totalProducts, totalUsers, totalRevenue, recentOrders, pendingOrders, lowStockCount, lowStockItems, totalBlogPosts] =
      await Promise.all([
        Order.count(),
        Product.count(),
        User.countCustomers(),
        Order.totalRevenue(),
        Order.findRecent(5),
        Order.countPending(),
        Product.countLowStock(5),
        Product.findLowStock(5),
        BlogPost.count(),
      ]);

    res.json({ totalOrders, totalProducts, totalUsers, totalRevenue, recentOrders, pendingOrders, lowStockCount, lowStockItems, totalBlogPosts });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

// GET /api/admin/users
router.get('/users', adminAuth, async (req, res) => {
  try {
    res.json(await User.findAll());
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// POST /api/admin/users — créer un utilisateur
router.post('/users', adminAuth, async (req, res) => {
  try {
    const { name, email, password, role = 'user' } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Nom, email et mot de passe sont obligatoires' });
    if (await User.findByEmail(email))
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    const hashed = await bcrypt.hash(password, 10);
    const user   = await User.create({ name, email, password: hashed, role });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

// PUT /api/admin/users/:id — modifier un utilisateur
router.put('/users/:id', adminAuth, async (req, res) => {
  try {
    const { name, email, role, password } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });

    const updates = {};
    if (name)  updates.name  = name;
    if (email) updates.email = email;
    if (role)  updates.role  = role;
    if (password) updates.password = await bcrypt.hash(password, 10);

    await User.update(req.params.id, updates);
    res.json(await User.findById(req.params.id));
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });
    if (user.role === 'admin')
      return res.status(400).json({ message: 'Impossible de supprimer le compte admin' });

    await User.deleteById(req.params.id);
    res.json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
