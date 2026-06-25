const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Counter = require('../models/Counter');
const MenuItem = require('../models/MenuItem');

// GET /api/orders -> Return all orders (newest first)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ timestamp: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//  GET /api/orders/:id -> Return a single order by its custom ID (e.g. "SF-00001")
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findOne({ id: req.params.id });
    if (!order) {
      return res.status(404).json({ error: "Order not found." });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//  POST /api/orders -> Place a new order
router.post('/', async (req, res) => {
  try {
    const {
      customerName,
      customerPhone,
      customerAddress,
      customerEmail,
      items,
      paymentMethod
    } = req.body;

    if (!customerName || !customerPhone || !customerAddress || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Invalid order details. Name, phone, address, and items are required." });
    }

    // Calculate subtotal and other totals on backend to verify and enforce correct numbers
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const deliveryCharge = subtotal > 0 ? 100 : 0;
    const vat = parseFloat((subtotal * 0.13).toFixed(2));
    const total = parseFloat((subtotal + deliveryCharge + vat).toFixed(2));

    // Atomically increment the order ID counter
    const counter = await Counter.findOneAndUpdate(
      { _id: "orderId" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    
    const orderId = `SF-${String(counter.seq).padStart(5, '0')}`;

    const newOrder = new Order({
      id: orderId,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: customerAddress.trim(),
      customerEmail: customerEmail ? customerEmail.toLowerCase().trim() : null,
      items,
      subtotal,
      deliveryCharge,
      vat,
      total,
      paymentMethod: paymentMethod || "Cash on Delivery (COD)",
      status: "Placed",
      estimatedTime: 40,
      timestamp: new Date()
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PATCH /api/orders/:id -> Update status and adjust estimated delivery time
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ['Placed', 'Accepted', 'Preparing', 'Ready for Delivery', 'Delivered'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status value." });
    }

    // Map status to estimated time in minutes
    const statusTimes = {
      'Placed': 40,
      'Accepted': 35,
      'Preparing': 20,
      'Ready for Delivery': 10,
      'Delivered': 0
    };

    const estimatedTime = statusTimes[status];

    const updatedOrder = await Order.findOneAndUpdate(
      { id: req.params.id },
      { $set: { status, estimatedTime } },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ error: "Order not found." });
    }

    // Automatically recalculate isBestSeller if order was successfully delivered
    if (status === 'Delivered') {
      try {
        const deliveredOrders = await Order.find({ status: 'Delivered' });
        const itemQuantities = {};
        
        deliveredOrders.forEach(order => {
          if (order.items && Array.isArray(order.items)) {
            order.items.forEach(item => {
              itemQuantities[item.id] = (itemQuantities[item.id] || 0) + (item.qty || 1);
            });
          }
        });

        let bestSellerId = null;
        let maxQty = 0;
        for (const [itemId, qty] of Object.entries(itemQuantities)) {
          if (qty > maxQty) {
            maxQty = qty;
            bestSellerId = itemId;
          }
        }

        if (bestSellerId) {
          await MenuItem.updateMany({}, { $set: { isBestSeller: false } });
          await MenuItem.updateOne({ id: bestSellerId }, { $set: { isBestSeller: true } });
        }
      } catch (calcError) {
        console.error("Failed to recalculate best seller status:", calcError);
      }
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
