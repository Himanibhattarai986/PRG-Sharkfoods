const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');

// Configure Multer for local uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Helper to map DB categories to frontend expectations
function mapCategoryToFrontend(item) {
  if (!item) return null;
  const obj = item.toObject ? item.toObject() : { ...item };
  if (obj.category === 'Refreshers') {
    obj.category = 'Drinks';
  } else if (obj.category === 'Desserts' && obj.id && (obj.id.startsWith('bake-') || obj.id.startsWith('custom-bake-'))) {
    obj.category = 'Bakery Items';
  }
  return obj;
}

// Helper to map frontend categories to DB schema constraints
function mapCategoryToBackend(body) {
  const data = { ...body };
  if (data.category === 'Drinks') {
    data.category = 'Refreshers';
  } else if (data.category === 'Bakery Items') {
    data.category = 'Desserts';
    if (data.id && !data.id.startsWith('bake-')) {
      data.id = 'bake-' + data.id;
    }
  }
  return data;
}

// GET /api/menu/popular -> Return top 4 popular items based on orders 
router.get('/popular', async (req, res) => {
  try {
    const orders = await Order.find();
    
    // Count frequencies of each item in historical orders
    const counts = {};
    orders.forEach(order => {
      if (order.items && Array.isArray(order.items)) {
        order.items.forEach(item => {
          counts[item.id] = (counts[item.id] || 0) + (item.qty || 1);
        });
      }
    });

    // Sort by order volume descending
    const sortedIds = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    
    let popularItems = [];
    for (const id of sortedIds) {
      const item = await MenuItem.findOne({ id });
      if (item) {
        popularItems.push(mapCategoryToFrontend(item));
      }
      if (popularItems.length >= 4) break;
    }

    // Fallback if we don't have enough popular items yet
    if (popularItems.length < 4) {
      const fallbackIds = ['start-1', 'main-1', 'drink-1', 'dess-3'];
      for (const id of fallbackIds) {
        if (!popularItems.some(item => item.id === id)) {
          const item = await MenuItem.findOne({ id });
          if (item) {
            popularItems.push(mapCategoryToFrontend(item));
          }
        }
        if (popularItems.length >= 4) break;
      }
    }

    res.json(popularItems.slice(0, 4));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//  GET /api/menu -> Return all menu items
router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find();
    const mappedItems = items.map(mapCategoryToFrontend);
    res.json(mappedItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//  GET /api/menu/:id -> Return a single item by its custom id
router.get('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findOne({ id: req.params.id });
    if (!item) {
      return res.status(404).json({ error: "Menu item not found." });
    }
    res.json(mapCategoryToFrontend(item));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//  POST /api/menu -> Create new menu item (Admin)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    let itemData = mapCategoryToBackend(req.body);

    // Generate custom id based on category
    if (!itemData.id) {
      if (req.body.category === 'Bakery Items') {
        itemData.id = "bake-" + Date.now();
      } else {
        itemData.id = "custom-" + Date.now();
      }
    }

    // Set image path if uploaded, fallback to placehold.co
    if (req.file) {
      itemData.image = `/uploads/${req.file.filename}`;
    } else if (!itemData.image) {
      itemData.image = `https://placehold.co/400x300?text=${encodeURIComponent(itemData.name || 'Food+Item')}`;
    }

    // Convert price to number
    if (itemData.price) itemData.price = Number(itemData.price);

    const newItem = new MenuItem(itemData);
    const savedItem = await newItem.save();
    res.status(201).json(mapCategoryToFrontend(savedItem));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

//  PUT /api/menu/:id -> Update a menu item by its custom id (Admin)
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    let updateData = mapCategoryToBackend(req.body);
    
    // Set image path if a new file is uploaded
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    // Convert price to number
    if (updateData.price) updateData.price = Number(updateData.price);

    // If category is changing to Bakery Items, ensure ID is updated accordingly
    if (req.body.category === 'Bakery Items' && !req.params.id.startsWith('bake-')) {
      updateData.id = 'bake-' + req.params.id;
    } else if (req.body.category !== 'Bakery Items' && req.params.id.startsWith('bake-')) {
      updateData.id = req.params.id.replace('bake-', '');
      if (!updateData.id.startsWith('custom-')) {
        updateData.id = 'custom-' + updateData.id;
      }
    }

    const updatedItem = await MenuItem.findOneAndUpdate(
      { id: req.params.id },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ error: "Menu item not found." });
    }

    res.json(mapCategoryToFrontend(updatedItem));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

//  DELETE /api/menu/:id -> Delete a menu item by its custom id (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const deletedItem = await MenuItem.findOneAndDelete({ id: req.params.id });
    if (!deletedItem) {
      return res.status(404).json({ error: "Menu item not found." });
    }
    res.json({ message: "Item successfully deleted.", deletedItem: mapCategoryToFrontend(deletedItem) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//  POST /api/menu/:id/reviews -> Submit customer review
router.post('/:id/reviews', async (req, res) => {
  try {
    const { rating, reviewText, customerName, customerEmail } = req.body;

    if (!rating || !reviewText || !customerName || !customerEmail) {
      return res.status(400).json({ error: "Rating, review text, customer name, and email are required." });
    }

    const emailNormalized = customerEmail.toLowerCase().trim();

    // Verify if this user has previously ordered the item
    const hasOrdered = await Order.findOne({
      customerEmail: emailNormalized,
      "items.id": req.params.id,
      status: "Delivered"
    });

    if (!hasOrdered) {
      return res.status(403).json({ error: "You can only review items you have previously ordered." });
    }

    const item = await MenuItem.findOne({ id: req.params.id });
    if (!item) {
      return res.status(404).json({ error: "Menu item not found." });
    }

    // Check if the user has already reviewed this item
    const alreadyReviewed = item.reviews.some(r => r.customerEmail.toLowerCase() === emailNormalized);
    if (alreadyReviewed) {
      return res.status(400).json({ error: "You have already reviewed this item." });
    }

    item.reviews.push({
      customerName,
      customerEmail: emailNormalized,
      rating: Number(rating),
      reviewText,
      date: new Date()
    });

    // Recompute average rating
    const totalRating = item.reviews.reduce((sum, r) => sum + r.rating, 0);
    item.averageRating = parseFloat((totalRating / item.reviews.length).toFixed(1));

    await item.save();
    res.status(201).json(mapCategoryToFrontend(item));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
