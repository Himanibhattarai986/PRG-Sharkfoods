const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const authRouter = require('./routes/auth');
const menuRouter = require('./routes/menu');
const ordersRouter = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all origins during development
app.use(cors());

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB Database
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error(" Error: MONGODB_URI is not defined in the environment variables (check .env file).");
  process.exit(1);
}

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log(" Connected to MongoDB Atlas database successfully.");
  })
  .catch((err) => {
    console.error(" Failed to connect to MongoDB Atlas database:", err.message);
  });

// Mount REST API endpoints
app.use('/api/auth', authRouter);
app.use('/api/menu', menuRouter);
app.use('/api/orders', ordersRouter);

// Serve uploads statically
const uploadsPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}
app.use('/uploads', express.static(uploadsPath));

// Serve the frontend static files
let staticPath = path.join(__dirname, '../shark_foods');
if (!fs.existsSync(staticPath)) {
  staticPath = path.join(__dirname, '..');
}

console.log(`Serving static frontend files from: ${staticPath}`);
app.use(express.static(staticPath));

// Fallback for HTML5 client-side routing or direct page visits (serves index.html at root if not found)
app.get('*', (req, res, next) => {
  // If it looks like an API call, don't serve index.html, return 404
  if (req.url.startsWith('/api')) {
    return next();
  }
  const indexPath = path.join(staticPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).send("Page not found");
  }
});

// Start Express Server
app.listen(PORT, () => {
  console.log(` Shark Foods server running on port ${PORT}`);
});
