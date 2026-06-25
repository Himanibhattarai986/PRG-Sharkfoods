// Format Prices
function formatNPR(amount) {
  return "Rs. " + parseFloat(amount).toLocaleString('en-NP', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Update Nav Badges and Totals
function updateGlobalUI() {
  const totals = getCartTotals();
  
  // Desktop Nav Badge & Text
  const cartBadge = document.querySelector(".navbar .cart-badge");
  const cartText = document.querySelector(".navbar .cart-text");
  
  if (cartBadge) {
    cartBadge.textContent = totals.count;
    cartBadge.style.display = totals.count > 0 ? "flex" : "none";
  }
  
  if (cartText) {
    cartText.textContent = totals.count > 0 ? `(${formatNPR(totals.subtotal)})` : "";
  }
  
  // Mobile Nav Badge
  const mobileCartBadge = document.querySelector(".mobile-nav-bar .mobile-cart-badge");
  if (mobileCartBadge) {
    mobileCartBadge.textContent = totals.count;
    mobileCartBadge.style.display = totals.count > 0 ? "flex" : "none";
  }
}

// Active Navigation State based on active page URL
function updateActiveNavLink() {
  const path = window.location.pathname;
  const page = path.split("/").pop() || "index.html";
  
  // Desktop Navbar Links
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    // Handle hash pages or query parameters
    const cleanHref = href.split("#")[0].split("?")[0];
    const cleanPage = page.split("#")[0].split("?")[0];
    if (cleanHref === cleanPage || (cleanPage === "index.html" && cleanHref === "./")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Mobile Bottom Bar Links
  const mobileLinks = document.querySelectorAll(".mobile-nav-bar .mobile-nav-item");
  mobileLinks.forEach(link => {
    const href = link.getAttribute("href");
    const cleanHref = href.split("#")[0].split("?")[0];
    const cleanPage = page.split("#")[0].split("?")[0];
    if (cleanHref === cleanPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Dynamic Authentication Header and Navigation Render
function renderAuthUI() {
  const currentUser = getCurrentUser();
  
  // Toggle cart visibility for Admin users
  const cartBtn = document.querySelector(".btn-nav-cart");
  if (cartBtn) {
    if (currentUser && currentUser.role === 'admin') {
      cartBtn.classList.add("d-none");
    } else {
      cartBtn.classList.remove("d-none");
    }
  }
  
  //Update Desktop Navbar Authentication Area
  const navContent = document.querySelector("#navbarContent");
  if (navContent) {

    let authContainer = navContent.querySelector(".navbar-auth-container");
    if (!authContainer) {

      const flexWrapper = navContent.querySelector(".d-flex.align-items-center");
      if (flexWrapper) {
        authContainer = document.createElement("div");
        authContainer.className = "navbar-auth-container d-inline-block";
        flexWrapper.appendChild(authContainer);
      }
    }
    
    if (authContainer) {
      if (currentUser) {
        authContainer.innerHTML = `
          <div class="dropdown ms-2 d-inline-block">
            <button class="btn btn-secondary-custom py-2 px-3 rounded-pill dropdown-toggle d-flex align-items-center gap-1" type="button" id="userMenuButton" data-bs-toggle="dropdown" aria-expanded="false" style="font-size: 0.85rem;">
              <i class="bi bi-person-circle text-danger"></i>
              <span>${currentUser.name}</span>
            </button>
            <ul class="dropdown-menu dropdown-menu-end border shadow-sm rounded-3" aria-labelledby="userMenuButton">
              <li><h6 class="dropdown-header text-secondary small">Signed in as <br><strong class="text-dark">${currentUser.email}</strong></h6></li>
              <li><hr class="dropdown-divider"></li>
              ${currentUser.role !== 'admin' ? `<li><a class="dropdown-item" href="tracking.html"><i class="bi bi-clock-history me-2"></i>My Orders</a></li>` : ''}
              ${currentUser.role === 'admin' ? `<li><a class="dropdown-item" href="admin.html"><i class="bi bi-person-workspace me-2"></i>Admin Panel</a></li>` : ''}
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item text-danger" href="#" onclick="triggerLogout(event)"><i class="bi bi-box-arrow-right me-2"></i>Logout</a></li>
            </ul>
          </div>
        `;
      } else {
        authContainer.innerHTML = `
          <a href="login.html" class="btn btn-outline-custom ms-2 py-2 px-3 rounded-pill" style="font-size: 0.85rem;">
            <i class="bi bi-person-fill me-1"></i>Login
          </a>
        `;
      }
    }
  }

  // Update Desktop Navbar Links 
  const navList = document.querySelector(".navbar-nav");
  if (navList) {
    if (currentUser && currentUser.role === 'admin') {
      navList.innerHTML = `
        <li class="nav-item">
          <a class="nav-link text-danger fw-bold" href="admin.html">
            <i class="bi bi-shield-lock me-1"></i>Admin
          </a>
        </li>
      `;
    } else {
      navList.innerHTML = `
        <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="menu.html">Menu</a></li>
        <li class="nav-item"><a class="nav-link" href="tracking.html">Track Order</a></li>
      `;
    }
    updateActiveNavLink();
  }

  // Update Mobile Bottom Navbar
  const mobileNavBar = document.querySelector(".mobile-nav-bar");
  if (mobileNavBar) {
    let mobileNavHTML = "";
    if (currentUser && currentUser.role === "admin") {
      mobileNavHTML = `
        <a href="admin.html" class="mobile-nav-item active">
          <i class="bi bi-shield-lock"></i>
          <span>Admin</span>
        </a>
      `;
    } else {
      mobileNavHTML = `
        <a href="index.html" class="mobile-nav-item">
          <i class="bi bi-house-door"></i>
          <span>Home</span>
        </a>
        <a href="menu.html" class="mobile-nav-item">
          <i class="bi bi-menu-button-wide"></i>
          <span>Menu</span>
        </a>
        <a href="cart.html" class="mobile-nav-item">
          <i class="bi bi-bag-heart"></i>
          <span>Cart</span>
          <span class="mobile-cart-badge" style="display: none;">0</span>
        </a>
        <a href="tracking.html" class="mobile-nav-item">
          <i class="bi bi-geo-alt"></i>
          <span>Tracking</span>
        </a>
      `;
      
      if (currentUser) {
        mobileNavHTML += `
          <a href="tracking.html" class="mobile-nav-item">
            <i class="bi bi-person-check"></i>
            <span>My Orders</span>
          </a>
        `;
      } else {
        mobileNavHTML += `
          <a href="login.html" class="mobile-nav-item">
            <i class="bi bi-person"></i>
            <span>Login</span>
          </a>
        `;
      }
    }
    
    mobileNavBar.innerHTML = mobileNavHTML;
    
    // Sync cart badge on mobile bottom bar after rewriting
    const totals = getCartTotals();
    const mobileCartBadge = mobileNavBar.querySelector(".mobile-cart-badge");
    if (mobileCartBadge) {
      mobileCartBadge.textContent = totals.count;
      mobileCartBadge.style.display = totals.count > 0 ? "flex" : "none";
    }
    
    updateActiveNavLink();
  }
}

// Global logout trigger
window.triggerLogout = function(e) {
  if (e) e.preventDefault();
  logoutUser();
  showToast("Logged out successfully.");
  setTimeout(() => {
    if (window.location.pathname.includes("admin.html")) {
      window.location.href = "index.html";
    } else {
      window.location.reload();
    }
  }, 800);
};

// Document Load Event
document.addEventListener("DOMContentLoaded", () => {
  // Update dynamic authentication header and navbars
  renderAuthUI();
  
  // Update badges
  updateGlobalUI();
  
  // Update link states
  updateActiveNavLink();
  
  window.addEventListener('cart-updated', () => {
    updateGlobalUI();
  });

  window.addEventListener('auth-state-changed', () => {
    renderAuthUI();
    updateGlobalUI();
  });
  

  window.addEventListener('storage', (e) => {
    if (e.key === 'shark_foods_cart') {
      updateGlobalUI();

      if (typeof renderCartPage === 'function') {
        renderCartPage();
      }
    }
    if (e.key === 'shark_foods_session') {
      renderAuthUI();
      updateGlobalUI();
    }
  });
});