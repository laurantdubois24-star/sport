const express   = require('express');
const router    = express.Router();
const Settings  = require('../models/Settings');
const adminAuth = require('../middleware/adminAuth');

// GET /api/settings  — public
router.get('/', async (req, res) => {
  try {
    const s = await Settings.get();
    res.json(s || { slogan: '', whatsappNumber: '', facebookUrl: '', instagramUrl: '', tiktokUrl: '', youtubeUrl: '' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// PUT /api/settings  — admin
router.put('/', adminAuth, async (req, res) => {
  try {
    const { slogan, whatsappNumber, facebookUrl, instagramUrl, tiktokUrl, youtubeUrl } = req.body;
    if (!slogan || !whatsappNumber)
      return res.status(400).json({ message: 'Slogan et numéro WhatsApp requis' });

    const settings = await Settings.update({ slogan, whatsappNumber, facebookUrl, instagramUrl, tiktokUrl, youtubeUrl });
    res.json(settings);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
