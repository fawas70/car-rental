const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  status: { type: String, default: 'Available' },
  image: { type: String },
  category: { type: String, default: 'Uncategorized' }, // NEW
  details: {
    year: { type: Number },
    transmission: { type: String },
    seats: { type: Number },
    fuelType: { type: String },
  },
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);
