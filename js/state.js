const USE_BACKEND = window.location.protocol !== 'file:';

// Default mock menu data to populate the browser fallback database
const DEFAULT_MENU = [
  // STARTERS
  {
    id: "start-1", name: "Sekuwa Skewers", category: "Starters",
    description: "Authentic Nepali-style charcoal-grilled meat skewers marinated in aromatic local spices and mustard oil.",
    price: 320, image: "https://placehold.co/400x300?text=Sekuwa+Skewers",
    ingredients: "Buff/chicken, mustard oil, ginger, garlic, timur, cumin, turmeric, coriander, green chilli.",
    badge: "Popular"
  },
  {
    id: "start-2", name: "Fish Nuggets", category: "Starters",
    description: "Crispy golden fish nuggets seasoned with Nepali herbs, served with tangy mint chutney.",
    price: 290, image: "https://placehold.co/400x300?text=Fish+Nuggets",
    ingredients: "River fish fillet, breadcrumbs, egg, garlic, ginger, ajwain, mustard oil.",
    badge: "Chef Special"
  },
  {
    id: "start-3", name: "Spicy Timur Potatoes", category: "Starters",
    description: "Tossed crispy potatoes fired up with Szechuan timur pepper, garlic, and fresh spring onions.",
    price: 220, image: "https://placehold.co/400x300?text=Timur+Potatoes",
    ingredients: "Potatoes, timur pepper, garlic, green chilli, spring onion, soy sauce, mustard oil.",
    badge: ""
  },
  {
    id: "start-4", name: "Loaded Nachos", category: "Starters",
    description: "Crunchy tortilla chips piled high with melted cheese, jalapeños, salsa, and sour cream.",
    price: 350, image: "https://placehold.co/400x300?text=Loaded+Nachos",
    ingredients: "Tortilla chips, cheddar cheese, jalapeños, salsa, sour cream, black beans, spring onion.",
    badge: "Best Seller"
  },

  // MAIN COURSE
  {
    id: "main-1", name: "Grilled Chicken with Garlic Butter Rice", category: "Main Course",
    description: "Juicy grilled chicken breast served alongside fragrant garlic butter rice and seasonal vegetables.",
    price: 650, image: "https://placehold.co/400x300?text=Grilled+Chicken+Rice",
    ingredients: "Chicken breast, basmati rice, garlic, butter, rosemary, thyme, seasonal vegetables.",
    badge: "Popular"
  },
  {
    id: "main-2", name: "Chicken Alfredo Pasta", category: "Main Course",
    description: "Creamy fettuccine pasta tossed with tender grilled chicken in a rich Parmesan Alfredo sauce.",
    price: 590, image: "https://placehold.co/400x300?text=Chicken+Alfredo",
    ingredients: "Fettuccine, chicken breast, heavy cream, Parmesan, garlic, butter, black pepper, parsley.",
    badge: ""
  },
  {
    id: "main-3", name: "BBQ Chicken Pizza", category: "Main Course",
    description: "Wood-fired thin-crust pizza topped with smoky BBQ chicken, red onion, mozzarella, and fresh herbs.",
    price: 720, image: "https://placehold.co/400x300?text=BBQ+Chicken+Pizza",
    ingredients: "Pizza dough, BBQ sauce, chicken, mozzarella, red onion, cilantro, oregano.",
    badge: "Signature"
  },
  {
    id: "main-4", name: "Classic Chicken Burger", category: "Main Course",
    description: "Crispy fried chicken fillet layered with lettuce, tomato, pickles, and house sauce in a soft brioche bun.",
    price: 480, image: "https://placehold.co/400x300?text=Chicken+Burger",
    ingredients: "Chicken fillet, brioche bun, lettuce, tomato, pickles, mayo, house sauce.",
    badge: "Best Seller"
  },
  {
    id: "main-5", name: "Fish Fillet with Fries", category: "Main Course",
    description: "Golden beer-battered fish fillet served with crispy fries, tartar sauce, and a lemon wedge.",
    price: 550, image: "https://placehold.co/400x300?text=Fish+Fillet+Fries",
    ingredients: "Fish fillet, beer batter, potatoes, tartar sauce, lemon.",
    badge: ""
  },

  // REFRESHERS
  {
    id: "drink-1", name: "Lemon Mint Refresher", category: "Refreshers",
    description: "Zesty fresh-squeezed lemon blended with garden mint, a hint of ginger, and chilled soda water.",
    price: 180, image: "https://placehold.co/400x300?text=Lemon+Mint",
    ingredients: "Lemon juice, fresh mint, ginger syrup, soda water, sugar, ice.",
    badge: "Refreshing"
  },
  {
    id: "drink-2", name: "Strawberry Refresher", category: "Refreshers",
    description: "Fresh strawberries blended smooth with basil seeds, lemon, and chilled sparkling water.",
    price: 200, image: "https://placehold.co/400x300?text=Strawberry+Refresher",
    ingredients: "Strawberries, basil seeds, lemon juice, sugar, sparkling water, ice.",
    badge: ""
  },
  {
    id: "drink-3", name: "Green Apple Refresher", category: "Refreshers",
    description: "Tangy green apple juice shaken with fresh lime, mint, and a splash of fizzy soda.",
    price: 190, image: "https://placehold.co/400x300?text=Green+Apple",
    ingredients: "Green apple juice, lime, mint, soda water, sugar syrup, ice.",
    badge: ""
  },
  {
    id: "drink-4", name: "Peach Iced Tea", category: "Refreshers",
    description: "Freshly brewed black tea infused with sweet peach essence, served chilled over ice.",
    price: 160, image: "https://placehold.co/400x300?text=Peach+Iced+Tea",
    ingredients: "Black tea, peach syrup, lemon slices, mint, ice.",
    badge: ""
  },
  {
    id: "drink-5", name: "Blue Lagoon Refresher", category: "Refreshers",
    description: "A stunning tropical blend with blue syrup, lemon, and sparkling water — vibrant and ice-cold.",
    price: 210, image: "https://placehold.co/400x300?text=Blue+Lagoon",
    ingredients: "Blue curacao syrup, lemon juice, soda water, sugar, ice.",
    badge: "Must Try"
  },

  // DESSERTS
  {
    id: "dess-1", name: "Chocolate Mousse", category: "Desserts",
    description: "Velvety smooth dark chocolate mousse topped with whipped cream and chocolate shavings.",
    price: 280, image: "https://placehold.co/400x300?text=Chocolate+Mousse",
    ingredients: "Dark chocolate, heavy cream, eggs, sugar, vanilla.",
    badge: "Must Try"
  },
  {
    id: "dess-2", name: "Fruit Salad", category: "Desserts",
    description: "A vibrant bowl of fresh seasonal fruits tossed in honey, lemon zest, and a touch of mint.",
    price: 200, image: "https://placehold.co/400x300?text=Fruit+Salad",
    ingredients: "Seasonal fruits, honey, lemon zest, mint.",
    badge: ""
  },
  {
    id: "dess-3", name: "Ice Cream Sundae", category: "Desserts",
    description: "Classic three-scoop ice cream sundae drizzled with hot fudge, caramel, and a cherry on top.",
    price: 250, image: "https://placehold.co/400x300?text=Ice+Cream+Sundae",
    ingredients: "Vanilla ice cream, hot fudge, caramel sauce, whipped cream, cherry.",
    badge: "Popular"
  },
  {
    id: "dess-4", name: "Triple Chocolate Brownie", category: "Desserts",
    description: "Dense, fudgy brownie made with three types of chocolate, served warm with a scoop of ice cream.",
    price: 290, image: "https://placehold.co/400x300?text=Triple+Brownie",
    ingredients: "Dark, milk and white chocolate, butter, eggs, sugar, flour, vanilla.",
    badge: "Chef Special"
  },
  {
    id: "dess-5", name: "Cheesecake", category: "Desserts",
    description: "Classic New York-style baked cheesecake with a buttery biscuit base and fresh berry coulis.",
    price: 320, image: "https://placehold.co/400x300?text=Cheesecake",
    ingredients: "Cream cheese, sugar, eggs, vanilla, butter biscuit base, berry coulis.",
    badge: "Premium"
  }
];

function initDatabase() {
  if (!localStorage.getItem("shark_foods_menu")) {
    localStorage.setItem("shark_foods_menu", JSON.stringify(DEFAULT_MENU));
  }
  if (!localStorage.getItem("shark_foods_cart")) {
    localStorage.setItem("shark_foods_cart", JSON.stringify([]));
  }
  //mock users
  if (!localStorage.getItem("shark_foods_users")) {
    const initialUsers = [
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
    localStorage.setItem("shark_foods_users", JSON.stringify(initialUsers));
  }
  if (!localStorage.getItem("shark_foods_orders")) {
    localStorage.setItem("shark_foods_orders", JSON.stringify([]));
  }
}

// Perform local database setup
initDatabase();

// MENU DATABASE SERVICES

// Retrieve full menu offerings
async function getMenu() {
  if (USE_BACKEND) {
    try {
      const response = await fetch('/api/menu');
      if (response.ok) return await response.json();
    } catch (e) {
      console.warn("Backend API menu query failed. Falling back to LocalStorage:", e);
    }
  }
  return JSON.parse(localStorage.getItem("shark_foods_menu")) || [];
}

// Retrieve single item specs by id code
async function getMenuItem(id) {
  if (USE_BACKEND) {
    try {
      const response = await fetch(`/api/menu/${id}`);
      if (response.ok) return await response.json();
    } catch (e) {
      console.warn(`Backend API single menu item query failed for ${id}:`, e);
    }
  }
  const menu = await getMenu();
  return menu.find(item => item.id === id);
}

async function getAllReviews() {
  const menu = await getMenu();
  const allReviews = [];

  menu.forEach(item => {
    if (item.reviews && Array.isArray(item.reviews)) {
      item.reviews.forEach(review => {
        allReviews.push({
          ...review,
          itemId: item.id,
          itemName: item.name
        });
      });
    }
  });

  allReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
  return allReviews;
}

// Retrieve the top 4 most popular food items sold
async function getPopularItems() {
  if (USE_BACKEND) {
    try {
      const response = await fetch('/api/menu/popular');
      if (response.ok) return await response.json();
    } catch (e) {
      console.warn("Backend API popular items query failed. Falling back to LocalStorage:", e);
    }
  }

  // LocalStorage fallback path
  const menu = await getMenu();
  const orders = JSON.parse(localStorage.getItem("shark_foods_orders")) || [];
  
  // Aggregate sales quantities
  const tallies = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      tallies[item.id] = (tallies[item.id] || 0) + item.qty;
    });
  });

  // Sort by volume descending
  const sortedIds = Object.keys(tallies).sort((a, b) => tallies[b] - tallies[a]);
  let popular = sortedIds.map(id => menu.find(m => m.id === id)).filter(Boolean);

  // Default popular items fallback
  if (popular.length < 4) {
    const defaultIds = ["start-2", "main-1", "drink-1", "bake-1"];
    defaultIds.forEach(id => {
      if (!popular.some(p => p.id === id)) {
        const item = menu.find(m => m.id === id);
        if (item) popular.push(item);
      }
    });
  }

  return popular.slice(0, 4);
}

// Add a brand new dish catalog details
async function addMenuItem(item) {
  if (USE_BACKEND) {
    try {
      const response = await fetch('/api/menu', {
        method: 'POST',

        body: item
      });
      if (response.ok) return await response.json();
    } catch (e) {
      console.warn("Backend API menu insertion failed. Falling back to LocalStorage:", e);
    }
  }
  
  // LocalStorage logic
  const itemObj = {};
  if (item instanceof FormData) {
    item.forEach((value, key) => {
      if (key !== 'image') {
        itemObj[key] = value;
      }
    });
    itemObj.price = parseFloat(itemObj.price);
  } else {
    Object.assign(itemObj, item);
  }

  const menu = JSON.parse(localStorage.getItem("shark_foods_menu")) || [];
  itemObj.id = "custom-" + Date.now();
  itemObj.rating = 5.0;
  if (!itemObj.image) {
    itemObj.image = `https://placehold.co/400x250?text=${encodeURIComponent(itemObj.name)}`;
  }
  menu.push(itemObj);
  localStorage.setItem("shark_foods_menu", JSON.stringify(menu));
  return itemObj;
}


async function updateMenuItem(updatedItem) {
  if (USE_BACKEND) {
    try {
      const id = updatedItem instanceof FormData ? updatedItem.get('id') : updatedItem.id;
      const response = await fetch(`/api/menu/${id}`, {
        method: 'PUT',
        body: updatedItem
      });
      if (response.ok) return await response.json();
    } catch (e) {
      console.warn("Backend API menu update failed. Falling back to LocalStorage:", e);
    }
  }

  // LocalStorage logic
  const itemObj = {};
  if (updatedItem instanceof FormData) {
    updatedItem.forEach((value, key) => {
      if (key !== 'image') {
        itemObj[key] = value;
      }
    });
    itemObj.price = parseFloat(itemObj.price);
  } else {
    Object.assign(itemObj, updatedItem);
  }

  let menu = JSON.parse(localStorage.getItem("shark_foods_menu")) || [];
  menu = menu.map(item => item.id === itemObj.id ? { ...item, ...itemObj } : item);
  localStorage.setItem("shark_foods_menu", JSON.stringify(menu));
}

// Remove food item from active catalogs
async function deleteMenuItem(itemId) {
  if (USE_BACKEND) {
    try {
      const response = await fetch(`/api/menu/${itemId}`, {
        method: 'DELETE'
      });
      if (response.ok) return await response.json();
    } catch (e) {
      console.warn("Backend API menu deletion failed. Falling back to LocalStorage:", e);
    }
  }

  // LocalStorage logic
  let menu = JSON.parse(localStorage.getItem("shark_foods_menu")) || [];
  menu = menu.filter(item => item.id !== itemId);
  localStorage.setItem("shark_foods_menu", JSON.stringify(menu));
}

//CLIENT CART OPERATIONS 

// Get cart items list
function getCart() {
  return JSON.parse(localStorage.getItem("shark_foods_cart")) || [];
}

// Save active cart cache
function saveCart(cart) {
  localStorage.setItem("shark_foods_cart", JSON.stringify(cart));
  window.dispatchEvent(new Event('cart-updated'));
}

// Add item to bag or increment quantity
async function addToCart(itemId, quantity = 1) {
  const cart = getCart();
  const menuItem = await getMenuItem(itemId);
  
  if (!menuItem) return false;
  
  const existingItemIndex = cart.findIndex(item => item.id === itemId);
  
  if (existingItemIndex > -1) {
    cart[existingItemIndex].qty += parseInt(quantity);
  } else {
    cart.push({
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      image: menuItem.image,
      qty: parseInt(quantity)
    });
  }
  
  saveCart(cart);
  showToast(`${menuItem.name} added to cart!`);
  return true;
}

// Update item quantity
function updateCartQty(itemId, quantity) {
  let cart = getCart();
  const index = cart.findIndex(item => item.id === itemId);
  
  if (index > -1) {
    if (quantity <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].qty = parseInt(quantity);
    }
    saveCart(cart);
    return true;
  }
  return false;
}

// Remove single item from cart completely
function removeFromCart(itemId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== itemId);
  saveCart(cart);
  showToast("Item removed from cart");
}

// Reset cart list
function clearCart() {
  saveCart([]);
}

// Calculate billing totals
function getCartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const deliveryCharge = subtotal > 0 ? 100 : 0;
  const vat = parseFloat((subtotal * 0.13).toFixed(2));
  const total = parseFloat((subtotal + deliveryCharge + vat).toFixed(2));
  
  return {
    subtotal,
    deliveryCharge,
    vat,
    total,
    count: cart.reduce((acc, item) => acc + item.qty, 0)
  };
}

// ORDER LOGISTICS SERVICES 

// Retrieve all customer order logs
async function getOrders() {
  if (USE_BACKEND) {
    try {
      const response = await fetch('/api/orders');
      if (response.ok) return await response.json();
    } catch (e) {
      console.warn("Backend API orders query failed. Falling back to LocalStorage:", e);
    }
  }
  return JSON.parse(localStorage.getItem("shark_foods_orders")) || [];
}

// Get single order specs by code
async function getOrder(orderId) {
  if (USE_BACKEND) {
    try {
      const response = await fetch(`/api/orders/${orderId}`);
      if (response.ok) return await response.json();
    } catch (e) {
      console.warn(`Backend API lookup failed for Order #${orderId}. Falling back to LocalStorage:`, e);
    }
  }
  const orders = await getOrders();
  return orders.find(order => order.id === orderId);
}

// Submit user information to register order
async function placeNewOrder(customerName, customerPhone, customerAddress) {
  const cart = getCart();
  if (cart.length === 0) return null;
  
  const currentUser = getCurrentUser();
  const totals = getCartTotals();
  
  const orderDetails = {
    customerName,
    customerPhone,
    customerAddress,
    customerEmail: currentUser ? currentUser.email : null,
    items: [...cart],
    subtotal: totals.subtotal,
    deliveryCharge: totals.deliveryCharge,
    vat: totals.vat,
    total: totals.total,
    paymentMethod: "Cash on Delivery (COD)"
  };

  let placedOrder = null;

  if (USE_BACKEND) {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderDetails)
      });
      if (response.ok) {
        placedOrder = await response.json();
        // Sync to local storage
        const orders = JSON.parse(localStorage.getItem("shark_foods_orders")) || [];
        orders.unshift(placedOrder);
        localStorage.setItem("shark_foods_orders", JSON.stringify(orders));
        window.dispatchEvent(new Event('orders-updated'));
      }
    } catch (e) {
      console.warn("Backend API order placement failed. Falling back to LocalStorage:", e);
    }
  }

  // LocalStorage fallback path
  if (!placedOrder) {
    const newId = "SF-" + Math.floor(1000 + Math.random() * 9000);
    placedOrder = {
      id: newId,
      ...orderDetails,
      status: "Placed",
      timestamp: new Date().toISOString(),
      estimatedTime: 40
    };
    
    const orders = JSON.parse(localStorage.getItem("shark_foods_orders")) || [];
    orders.unshift(placedOrder);
    localStorage.setItem("shark_foods_orders", JSON.stringify(orders));
    window.dispatchEvent(new Event('orders-updated'));
  }
  
  clearCart();
  return placedOrder;
}

// Dispatch status changes on a dynamic order
async function updateOrderStatus(orderId, status) {
  if (USE_BACKEND) {
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        window.dispatchEvent(new Event('orders-updated'));
        return true;
      }
    } catch (e) {
      console.warn("Backend API status update failed. Falling back to LocalStorage:", e);
    }
  }

  // LocalStorage fallback path
  let orders = JSON.parse(localStorage.getItem("shark_foods_orders")) || [];
  const index = orders.findIndex(order => order.id === orderId);
  
  if (index > -1) {
    orders[index].status = status;
    
    if (status === "Placed") orders[index].estimatedTime = 40;
    else if (status === "Accepted") orders[index].estimatedTime = 35;
    else if (status === "Preparing") orders[index].estimatedTime = 20;
    else if (status === "Ready for Delivery") orders[index].estimatedTime = 10;
    else if (status === "Delivered") orders[index].estimatedTime = 0;
    
    localStorage.setItem("shark_foods_orders", JSON.stringify(orders));
    window.dispatchEvent(new Event('orders-updated'));
    return true;
  }
  return false;
}

// Get order logs for customer account
async function getCustomerOrders(email) {
  const orders = await getOrders();
  return orders.filter(o => o.customerEmail && o.customerEmail.toLowerCase() === email.toLowerCase());
}

//UI SERVICES 

function showToast(message) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container position-fixed bottom-0 end-0 p-3";
    document.body.appendChild(container);
  }
  
  const toastId = "toast-" + Date.now();
  const toastHTML = `
    <div id="${toastId}" class="toast custom-toast align-items-center show" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body">
          <i class="bi bi-check-circle-fill text-success me-2"></i> ${message}
        </div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    </div>
  `;
  
  container.insertAdjacentHTML("beforeend", toastHTML);
  const toastEl = document.getElementById(toastId);
  
  setTimeout(() => {
    if (toastEl) {
      toastEl.classList.remove("show");
      setTimeout(() => toastEl.remove(), 300);
    }
  }, 3000);
  
  toastEl.querySelector(".btn-close").addEventListener("click", () => {
    toastEl.classList.remove("show");
    setTimeout(() => toastEl.remove(), 300);
  });
}

// USER SESSION AUTH SERVICES 

// Validate user log in
async function loginUser(email, password) {
  if (USE_BACKEND) {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("shark_foods_session", JSON.stringify(data));
        window.dispatchEvent(new Event('auth-state-changed'));
        return { success: true, user: data };
      } else {
        return { success: false, message: data.error || "Credentials verification failed." };
      }
    } catch (e) {
      console.warn("Backend API auth failed. Falling back to LocalStorage:", e);
    }
  }

  // LocalStorage fallback path
  const users = JSON.parse(localStorage.getItem("shark_foods_users")) || [];
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (user) {
    const sessionDetails = {
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone || "",
      address: user.address || ""
    };
    localStorage.setItem("shark_foods_session", JSON.stringify(sessionDetails));
    window.dispatchEvent(new Event('auth-state-changed'));
    return { success: true, user: sessionDetails };
  }
  return { success: false, message: "Invalid email or password." };
}

// Create new customer account login
async function registerUser(name, email, password, phone = "", address = "") {
  if (USE_BACKEND) {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone, address })
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("shark_foods_session", JSON.stringify(data));
        window.dispatchEvent(new Event('auth-state-changed'));
        return { success: true, user: data };
      } else {
        return { success: false, message: data.error || "Registration request failed." };
      }
    } catch (e) {
      console.warn("Backend API user registration failed. Falling back to LocalStorage:", e);
    }
  }

  // LocalStorage fallback path
  const users = JSON.parse(localStorage.getItem("shark_foods_users")) || [];
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, message: "Email is already registered." };
  }
  const newUser = { name, email, password, role: "customer", phone, address };
  users.push(newUser);
  localStorage.setItem("shark_foods_users", JSON.stringify(users));
  
  const sessionDetails = { name: newUser.name, email: newUser.email, role: newUser.role, phone: newUser.phone, address: newUser.address };
  localStorage.setItem("shark_foods_session", JSON.stringify(sessionDetails));
  window.dispatchEvent(new Event('auth-state-changed'));
  return { success: true, user: sessionDetails };
}

// Remove local session credentials
function logoutUser() {
  localStorage.removeItem("shark_foods_session");
  window.dispatchEvent(new Event('auth-state-changed'));
}

// Get currently active credentials
function getCurrentUser() {
  return JSON.parse(localStorage.getItem("shark_foods_session")) || null;
}

// Check logged in state
function isLoggedIn() {
  return getCurrentUser() !== null;
}

// Check administrator permission level
function isAdmin() {
  const user = getCurrentUser();
  return user !== null && user.role === "admin";
}