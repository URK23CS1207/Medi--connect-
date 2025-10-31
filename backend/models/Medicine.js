const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: Number,
  quantity: Number,
  description: String,
  imageUrl: String,        // served from /uploads
  pharmacies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Pharmacy' }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // who added it (pharmacist)
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);
