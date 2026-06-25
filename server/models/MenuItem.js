const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Starters', 'Main Course', 'Refreshers', 'Desserts']
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  image: {
    type: String,
    required: true,
    trim: true
  },
  ingredients: {
    type: String,
    default: ''
  },
  badge: {
    type: String,
    default: '',
    trim: true
  },
  averageRating: {
    type: Number,
    default: 0
  },
  isBestSeller: {
    type: Boolean,
    default: false
  },
  reviews: [
    {
      customerName: { type: String, required: true },
      customerEmail: { type: String, required: true },
      rating: { type: Number, required: true, min: 1, max: 5 },
      reviewText: { type: String, required: true },
      date: { type: Date, default: Date.now }
    }
  ]
});

module.exports = mongoose.model('MenuItem', MenuItemSchema);
