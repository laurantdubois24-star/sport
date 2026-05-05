const express   = require('express');
const router    = express.Router();
const Order     = require('../models/Order');
const adminAuth = require('../middleware/adminAuth');

// POST /api/orders  — public (client envoie commande avant redirection WhatsApp)
router.post('/', async (req, res) => {
  try {
    const { customerName, customerPhone, items, total } = req.body;
    if (!customerName || !customerPhone || !items?.length)
      return res.status(400).json({ message: 'Champs requis manquants' });

    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/orders  — admin
router.get('/', adminAuth, async (req, res) => {
  try {
    res.json(await Order.findAll());
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// GET /api/orders/:id  — admin
router.get('/:id', adminAuth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Commande introuvable' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// PUT /api/orders/:id  — admin (mise à jour statut / notes)
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const order = await Order.update(req.params.id, req.body);
    if (!order) return res.status(404).json({ message: 'Commande introuvable' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/orders/:id  — admin
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    await Order.deleteById(req.params.id);
    res.json({ message: 'Commande supprimée' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

module.exports = router;
