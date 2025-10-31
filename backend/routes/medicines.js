const express = require('express');
const multer = require('multer');
const path = require('path');
const Medicine = require('../models/Medicine');
const Pharmacy = require('../models/Pharmacy');
const auth = require('../middleware/auth');

const router = express.Router();

// multer storage (store in /uploads)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = file.fieldname + '-' + Date.now() + ext;
    cb(null, name);
  }
});
const upload = multer({ storage });

// Create medicine (protected, form-data with possible image and pharmacy IDs)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { name, price, quantity, description, pharmacies } = req.body;
    const med = new Medicine({
      name,
      price: price ? +price : undefined,
      quantity: quantity ? +quantity : undefined,
      description,
      owner: req.user._id
    });
    if (req.file) med.imageUrl = `/uploads/${req.file.filename}`;
    if (pharmacies) {
      // expect pharmacies as JSON array or comma-separated IDs
      try {
        med.pharmacies = typeof pharmacies === 'string' && pharmacies.startsWith('[') ? JSON.parse(pharmacies) : pharmacies.split(',');
      } catch {
        med.pharmacies = pharmacies.split ? pharmacies.split(',') : [];
      }
    }
    await med.save();
    res.status(201).json(med);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update medicine (protected)
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const med = await Medicine.findById(req.params.id);
    if (!med) return res.status(404).json({ message: 'Not found' });

    const { name, price, quantity, description, pharmacies } = req.body;
    if (name !== undefined) med.name = name;
    if (price !== undefined) med.price = +price;
    if (quantity !== undefined) med.quantity = +quantity;
    if (description !== undefined) med.description = description;
    if (pharmacies !== undefined) {
      try {
        med.pharmacies = typeof pharmacies === 'string' && pharmacies.startsWith('[') ? JSON.parse(pharmacies) : pharmacies.split(',');
      } catch {
        med.pharmacies = pharmacies.split ? pharmacies.split(',') : [];
      }
    }
    if (req.file) med.imageUrl = `/uploads/${req.file.filename}`;
    await med.save();
    res.json(med);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const med = await Medicine.findById(req.params.id);
    if (!med) return res.status(404).json({ message: 'Not found' });
    await med.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all medicines (populate pharmacies)
router.get('/', async (req, res) => {
  try {
    const list = await Medicine.find().populate('pharmacies').sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Search endpoint: /api/medicines/search?q=paracetamol
router.get('/search', async (req, res) => {
  try {
    const q = req.query.q || '';
    const regex = new RegExp(q, 'i');
    const list = await Medicine.find({ name: { $regex: regex } }).populate('pharmacies');
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single medicine
router.get('/:id', async (req, res) => {
  try {
    const med = await Medicine.findById(req.params.id).populate('pharmacies');
    if (!med) return res.status(404).json({ message: 'Not found' });
    res.json(med);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
