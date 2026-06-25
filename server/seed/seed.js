const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const MenuItem = require('../models/MenuItem');
const User = require('../models/User');
const Counter = require('../models/Counter');

const menuItems = [
  // Starters
  {
    id: "start-1",
    name: "Sekuwa Skewers",
    category: "Starters",
    description: "Traditionally marinated Nepalese spiced chicken skewers grilled over charcoal.",
    price: 320,
    image: "https://placehold.co/400x300?text=Sekuwa+Skewers",
    ingredients: "Chicken breast, ginger garlic paste, mustard oil, local spices, lemon juice",
    badge: "Popular"
  },
  {
    id: "start-2",
    name: "Fish Nuggets",
    category: "Starters",
    description: "Crispy golden fish bite nuggets served with a signature dipping sauce.",
    price: 290,
    image: "https://placehold.co/400x300?text=Fish+Nuggets",
    ingredients: "Fish fillet, breadcrumbs, egg, garlic powder, secret seasoning",
    badge: "Chef Special"
  },
  {
    id: "start-3",
    name: "Spicy Timur Potatoes",
    category: "Starters",
    description: "Wok-tossed potato wedges flavored with native Szechuan pepper (Timur) and green chillies.",
    price: 220,
    image: "https://placehold.co/400x300?text=Spicy+Timur+Potatoes",
    ingredients: "Potatoes, timur pepper, green chillies, mustard oil, turmeric",
    badge: ""
  },
  {
    id: "start-4",
    name: "Loaded Nachos",
    category: "Starters",
    description: "Crunchy tortilla chips piled high with melted cheese, salsa, sour cream, and jalapeños.",
    price: 350,
    image: "https://placehold.co/400x300?text=Loaded+Nachos",
    ingredients: "Tortilla chips, cheese sauce, tomato salsa, sour cream, jalapeños",
    badge: "Best Seller"
  },

  // Main Course
  {
    id: "main-1",
    name: "Grilled Chicken with Garlic Butter Rice",
    category: "Main Course",
    description: "Tender grilled chicken breast served alongside aromatic garlic butter rice and seasonal veggies.",
    price: 650,
    image: "https://placehold.co/400x300?text=Grilled+Chicken",
    ingredients: "Chicken breast, basmati rice, garlic, butter, seasonal vegetables, herbs",
    badge: "Popular"
  },
  {
    id: "main-2",
    name: "Chicken Alfredo Pasta",
    category: "Main Course",
    description: "Creamy fettuccine pasta tossed in a rich, buttery parmesan sauce with grilled chicken.",
    price: 590,
    image: "https://placehold.co/400x300?text=Alfredo+Pasta",
    ingredients: "Fettuccine pasta, chicken breast, heavy cream, parmesan cheese, garlic",
    badge: ""
  },
  {
    id: "main-3",
    name: "BBQ Chicken Pizza",
    category: "Main Course",
    description: "Thick-crust pizza loaded with smoky BBQ sauce, grilled chicken, red onions, and mozzarella.",
    price: 720,
    image: "https://placehold.co/400x300?text=BBQ+Chicken+Pizza",
    ingredients: "Pizza dough, BBQ sauce, grilled chicken, red onions, mozzarella cheese",
    badge: "Signature"
  },
  {
    id: "main-4",
    name: "Classic Chicken Burger",
    category: "Main Course",
    description: "Crispy fried chicken patty topped with fresh lettuce, tomatoes, and house mayo on a brioche bun.",
    price: 480,
    image: "https://placehold.co/400x300?text=Chicken+Burger",
    ingredients: "Chicken patty, brioche bun, lettuce, tomato, house mayonnaise",
    badge: "Best Seller"
  },
  {
    id: "main-5",
    name: "Fish Fillet with Fries",
    category: "Main Course",
    description: "Golden battered fish fillet served with crispy French fries and tartar sauce.",
    price: 550,
    image: "https://placehold.co/400x300?text=Fish+Fillet",
    ingredients: "Fish fillet, batter mix, potatoes, tartar sauce, lemon",
    badge: ""
  },

  // Refreshers (which map to Drinks on frontend)
  {
    id: "drink-1",
    name: "Lemon Mint Refresher",
    category: "Refreshers",
    description: "A cooling, bubbly blend of fresh mint leaves, lime juice, and carbonated soda.",
    price: 180,
    image: "https://placehold.co/400x300?text=Lemon+Mint",
    ingredients: "Mint leaves, lime juice, soda, sugar syrup, ice",
    badge: "Refreshing"
  },
  {
    id: "drink-2",
    name: "Strawberry Refresher",
    category: "Refreshers",
    description: "Sweet and refreshing beverage loaded with fresh strawberries, lime, and soda.",
    price: 200,
    image: "https://placehold.co/400x300?text=Strawberry+Refresher",
    ingredients: "Strawberry syrup, lime juice, club soda, ice",
    badge: ""
  },
  {
    id: "drink-3",
    name: "Green Apple Refresher",
    category: "Refreshers",
    description: "Crisp and tangy green apple mocktail served ice cold with mint leaves.",
    price: 190,
    image: "https://placehold.co/400x300?text=Green+Apple",
    ingredients: "Green apple syrup, lime, club soda, mint, ice",
    badge: ""
  },
  {
    id: "drink-4",
    name: "Peach Iced Tea",
    category: "Refreshers",
    description: "Brewed black tea infused with sweet peach juice and served over crushed ice.",
    price: 160,
    image: "https://placehold.co/400x300?text=Peach+Iced+Tea",
    ingredients: "Black tea, peach syrup, lemon slice, ice",
    badge: ""
  },
  {
    id: "drink-5",
    name: "Blue Lagoon Refresher",
    category: "Refreshers",
    description: "A vibrant tropical blend of blue curaçao syrup, lemon juice, and fizzy soda.",
    price: 210,
    image: "https://placehold.co/400x300?text=Blue+Lagoon",
    ingredients: "Blue curaçao syrup, lemon juice, sprite, ice",
    badge: "Must Try"
  },

  // Desserts
  {
    id: "dess-1",
    name: "Chocolate Mousse",
    category: "Desserts",
    description: "Light and airy chocolate cream dessert topped with shaved dark chocolate.",
    price: 280,
    image: "https://placehold.co/400x300?text=Chocolate+Mousse",
    ingredients: "Dark chocolate, whipping cream, sugar, cocoa powder",
    badge: "Must Try"
  },
  {
    id: "dess-2",
    name: "Fruit Salad",
    category: "Desserts",
    description: "A medley of fresh, seasonal Kathmandu valley fruits served with a touch of honey.",
    price: 200,
    image: "https://placehold.co/400x300?text=Fruit+Salad",
    ingredients: "Apples, bananas, grapes, honey, orange juice",
    badge: ""
  },
  {
    id: "dess-3",
    name: "Ice Cream Sundae",
    category: "Desserts",
    description: "Three scoops of premium vanilla and chocolate ice cream topped with syrup and a cherry.",
    price: 250,
    image: "https://placehold.co/400x300?text=Ice+Cream+Sundae",
    ingredients: "Vanilla ice cream, chocolate ice cream, chocolate syrup, cherry, nuts",
    badge: "Popular"
  },
  {
    id: "dess-4",
    name: "Triple Chocolate Brownie",
    category: "Desserts",
    description: "Rich, dense, fudgy chocolate brownie loaded with chocolate chunks and served warm.",
    price: 290,
    image: "https://placehold.co/400x300?text=Chocolate+Brownie",
    ingredients: "Cocoa powder, chocolate chunks, butter, flour, eggs, sugar",
    badge: "Chef Special"
  },
  {
    id: "dess-5",
    name: "Cheesecake",
    category: "Desserts",
    description: "A slice of classic New York style cheesecake with a buttery graham cracker crust.",
    price: 320,
    image: "https://placehold.co/400x300?text=Cheesecake",
    ingredients: "Cream cheese, graham crackers, butter, sugar, vanilla extract",
    badge: "Premium"
  }
];

const users = [
  {
    name: "Shark Admin",
    email: "admin@sharkfoods.com",
    password: "sharkadmin2026",
    role: "admin",
    phone: "+977-1-4412345",
    address: "New Baneshwor, Kathmandu, Nepal"
  },
  {
    name: "Aarav Shrestha",
    email: "customer@sharkfoods.com",
    password: "customer123",
    role: "customer",
    phone: "9841234567",
    address: "Lazimpat, Kathmandu, Nepal"
  }
];

async function seedDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('<username>')) {
    console.error("❌ Error: Please provide a valid MONGODB_URI in your .env file before seeding.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB for seeding...");

    // Check if MenuItem already has documents
    const itemCount = await MenuItem.countDocuments();
    if (itemCount > 0) {
      console.log(" Database already has menu items. Seeding aborted to preserve data.");
    } else {
      await MenuItem.insertMany(menuItems);
      console.log(" Successfully seeded 20 menu items!");
    }

    // Check users
    for (const u of users) {
      const existingUser = await User.findOne({ email: u.email });
      if (!existingUser) {
        await User.create(u);
        console.log(` Seeded user account: ${u.email}`);
      } else {
        console.log(`User account ${u.email} already exists. Skipping.`);
      }
    }

    // Initialize Order Counter sequence
    const existingCounter = await Counter.findOne({ _id: "orderId" });
    if (!existingCounter) {
      await Counter.create({ _id: "orderId", seq: 0 });
      console.log(" Seeded order counter sequence starting at 0.");
    } else {
      console.log(" Order counter sequence already exists.");
    }

    console.log(" Database seeding complete!");
    mongoose.connection.close();
  } catch (error) {
    console.error(" Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
