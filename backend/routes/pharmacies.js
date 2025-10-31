const express = require('express');
const Pharmacy = require('../models/Pharmacy');
const auth = require('../middleware/auth');

const router = express.Router();

// Create pharmacy (protected)
router.post('/', auth, async (req, res) => {
  try {
    // only pharmacists allowed to add? optional check:
    // if (req.user.role !== 'pharmacist') return res.status(403).json({message:'Forbidden'});
    const { name, address, phone, lat, lng } = req.body;
    const p = new Pharmacy({ name, address, phone, lat: lat ? +lat : undefined, lng: lng ? +lng : undefined, owner: req.user._id });
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// List all pharmacies
router.get('/', async (req, res) => {
  try {
    const list = await Pharmacy.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const p = await Pharmacy.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    await p.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
