const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  qty: {
    type: Number,
    required: true,
    min: 1
  }
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  customerName: {
    type: String,
    required: true,
    trim: true
  },
  customerPhone: {
    type: String,
    required: true,
    trim: true
  },
  customerAddress: {
    type: String,
    required: true,
    trim: true
  },
  customerEmail: {
    type: String,
    default: null,
    lowercase: true,
    trim: true
  },
  items: [OrderItemSchema],
  subtotal: {
    type: Number,
    required: true,
    min: 0
  },
  deliveryCharge: {
    type: Number,
    default: 100
  },
  vat: {
    type: Number,
    required: true,
    min: 0
  },
  total: {
    type: Number,
    required: true,
    min: 0
  },
  paymentMethod: {
    type: String,
    default: "Cash on Delivery (COD)"
  },
  status: {
    type: String,
    enum: ['Placed', 'Accepted', 'Preparing', 'Ready for Delivery', 'Delivered'],
    default: 'Placed'
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  estimatedTime: {
    type: Number,
    default: 40
  }
});

module.exports = mongoose.model('Order', OrderSchema);
