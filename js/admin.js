document.addEventListener("DOMContentLoaded", async () => {
  // Perform initial render on page load
  await renderAdminDashboard();
  setupAdminListeners();

  // Re-render components when data sync events trigger across tabs
  window.addEventListener('orders-updated', async () => {
    await renderAdminDashboard();
  });
  
  window.addEventListener('storage', async (e) => {
    if (e.key === 'shark_foods_orders' || e.key === 'shark_foods_menu') {
      await renderAdminDashboard();
    }
  });

  setInterval(async () => {
    await renderReviewsTable();
  }, 5000);

  // Manual refresh button
  const refreshBtn = document.getElementById("refresh-reviews-btn");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", async () => {
      await renderReviewsTable();
      showToast("Reviews refreshed.");
    });
  }

  // Filter dropdown
  const filterSelect = document.getElementById("reviews-filter-select");
  if (filterSelect) {
    filterSelect.addEventListener("change", async () => {
      await renderReviewsTable();
    });
  }
});

// Render all sections of the Admin Console
async function renderAdminDashboard() {
  await renderStats();
  await renderOrdersTable();
  await renderMenuManagerTable();
  await renderReviewsTable();
}

// Calculate and render dashboard stats 
async function renderStats() {
  const orders = await getOrders();
  const menu = await getMenu();

  //  Sum earnings from orders that have been successfully delivered
  const deliveredOrders = orders.filter(o => o.status === "Delivered");
  const totalEarnings = deliveredOrders.reduce((acc, o) => acc + o.total, 0);

  // Active delivery orders 
  const activeOrders = orders.filter(o => o.status !== "Delivered");

  // Total customer reviews across all menu items
  const totalReviews = menu.reduce((acc, item) => acc + (item.reviews ? item.reviews.length : 0), 0);

  // DOM bindings
  const earningsEl = document.getElementById("stat-earnings");
  const totalOrdersEl = document.getElementById("stat-orders");
  const activeOrdersEl = document.getElementById("stat-active");
  const totalMenuItemsEl = document.getElementById("stat-menu-items");
  const totalReviewsEl = document.getElementById("stat-review-count");

  if (earningsEl) earningsEl.textContent = formatNPR(totalEarnings);
  if (totalOrdersEl) totalOrdersEl.textContent = orders.length;
  if (activeOrdersEl) activeOrdersEl.textContent = activeOrders.length;
  if (totalMenuItemsEl) totalMenuItemsEl.textContent = menu.length;
  if (totalReviewsEl) totalReviewsEl.textContent = totalReviews;
}

// Populate the active & historical orders log table
async function renderOrdersTable() {
  const ordersTableBody = document.getElementById("orders-table-body");
  if (!ordersTableBody) return;

  const orders = await getOrders();

  if (orders.length === 0) {
    ordersTableBody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-4 text-muted">
          <i class="bi bi-inbox fs-3 d-block mb-2"></i> No orders placed yet.
        </td>
      </tr>
    `;
    return;
  }

  ordersTableBody.innerHTML = orders.map(order => {
    const itemsText = order.items.map(item => `${item.name} x${item.qty}`).join(", ");
    const dateFormatted = new Date(order.timestamp).toLocaleString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
      month: 'short',
      day: 'numeric'
    });

    let statusClass = "badge-placed";
    if (order.status === "Accepted") statusClass = "badge-accepted";
    if (order.status === "Preparing") statusClass = "badge-preparing";
    if (order.status === "Ready for Delivery") statusClass = "badge-ready";
    if (order.status === "Delivered") statusClass = "badge-delivered";

    return `
      <tr>
        <td><strong>#${order.id}</strong></td>
        <td>
          <div class="fw-bold">${order.customerName}</div>
          <div class="small text-secondary"><i class="bi bi-telephone"></i> ${order.customerPhone}</div>
          <div class="small text-secondary" style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <i class="bi bi-geo-alt"></i> ${order.customerAddress}
          </div>
        </td>
        <td><span class="small text-wrap" title="${itemsText}">${itemsText}</span></td>
        <td><strong>${formatNPR(order.total)}</strong></td>
        <td><div class="small">${dateFormatted}</div></td>
        <td>
          <div class="d-flex align-items-center gap-2">
            <span class="badge badge-pill-custom ${statusClass} status-badge-${order.id}">${order.status}</span>
            <select class="form-select form-select-sm" style="width: auto;" onchange="adminUpdateStatus('${order.id}', this.value)">
              <option value="Placed" ${order.status === "Placed" ? "selected" : ""}>Placed</option>
              <option value="Accepted" ${order.status === "Accepted" ? "selected" : ""}>Accepted</option>
              <option value="Preparing" ${order.status === "Preparing" ? "selected" : ""}>Preparing</option>
              <option value="Ready for Delivery" ${order.status === "Ready for Delivery" ? "selected" : ""}>Ready</option>
              <option value="Delivered" ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
            </select>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

// Render Table of Menu Items for Customization
async function renderMenuManagerTable() {
  const tableBody = document.getElementById("menu-manager-table-body");
  if (!tableBody) return;

  const menu = await getMenu();

  if (menu.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center py-4 text-muted">
          <i class="bi bi-egg-fried fs-3 d-block mb-2"></i> No menu offerings found.
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = menu.map(item => {
    const badgeHTML = item.badge ? `<span class="badge bg-danger-subtle text-danger border ms-2" style="font-size:0.7rem;">${item.badge}</span>` : "";
    return `
      <tr>
        <td>
          <img src="${item.image}" alt="${item.name}" class="rounded-circle border" style="width: 50px; height: 50px; object-fit: cover;">
        </td>
        <td>
          <div class="fw-bold d-flex align-items-center">${item.name} ${badgeHTML}</div>
          <div class="small text-secondary text-truncate" style="max-width: 350px;" title="${item.description}">${item.description}</div>
        </td>
        <td><span class="badge bg-light text-dark border">${item.category}</span></td>
        <td><strong>${formatNPR(item.price)}</strong></td>
        <td>
          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-outline-custom px-2 py-1" onclick="openEditMenuModal('${item.id}')" title="Edit">
              <i class="bi bi-pencil"></i>
            </button>
            <button class="btn btn-sm btn-outline-danger px-2 py-1" onclick="adminDeleteMenuItem('${item.id}')" title="Delete">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

// Render Table of Customer Reviews & Ratings 
async function renderReviewsTable() {
  const tableBody = document.getElementById("reviews-table-body");
  if (!tableBody) return;

  const allReviews = await getAllReviews();
  const menu = await getMenu();

  //  Dish filter dropdown in sync with current menu items
  const filterSelect = document.getElementById("reviews-filter-select");
  let selectedItemId = "";
  if (filterSelect) {
    selectedItemId = filterSelect.value;
    const existingValues = new Set(Array.from(filterSelect.options).map(o => o.value));
    menu.forEach(item => {
      if (!existingValues.has(item.id)) {
        const opt = document.createElement("option");
        opt.value = item.id;
        opt.textContent = item.name;
        filterSelect.appendChild(opt);
      }
    });
    filterSelect.value = selectedItemId;
  }

  const filteredReviews = selectedItemId
    ? allReviews.filter(r => r.itemId === selectedItemId)
    : allReviews;

  // Stamp the time of this refresh so the admin can see the data is live
  const lastUpdatedEl = document.getElementById("reviews-last-updated");
  if (lastUpdatedEl) {
    lastUpdatedEl.textContent = `Updated ${new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true })}`;
  }

  if (filteredReviews.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center py-4 text-muted">
          <i class="bi bi-chat-square-text fs-3 d-block mb-2"></i> No customer reviews yet.
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = filteredReviews.map(review => {
    const dateFormatted = new Date(review.date).toLocaleString('en-US', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const starsHTML = Array.from({ length: 5 }, (_, i) =>
      `<i class="bi ${i < review.rating ? 'bi-star-fill' : 'bi-star'} text-warning"></i>`
    ).join("");

    return `
      <tr>
        <td><strong>${review.itemName || review.itemId}</strong></td>
        <td>
          <div class="fw-bold">${review.customerName}</div>
          <div class="small text-secondary">${review.customerEmail}</div>
        </td>
        <td><span title="${review.rating} / 5">${starsHTML}</span></td>
        <td><span class="small text-wrap" style="max-width: 350px; display: inline-block;">${review.reviewText}</span></td>
        <td><div class="small text-secondary">${dateFormatted}</div></td>
      </tr>
    `;
  }).join("");
}

// Order status changer  
window.adminUpdateStatus = async function(orderId, newStatus) {
  const success = await updateOrderStatus(orderId, newStatus);
  if (success) {
    showToast(`Order #${orderId} status updated to "${newStatus}"`);
    await renderAdminDashboard();
  } else {
    showToast(`Failed to update status for Order #${orderId}`);
  }
};

// Setup Listeners for Modal Addition and Modifications
function setupAdminListeners() {
  // Add Menu Item Form Submission
  const addForm = document.getElementById("add-menu-form");
  if (addForm) {
    addForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const name = document.getElementById("add-name").value.trim();
      
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", parseFloat(document.getElementById("add-price").value));
      formData.append("category", document.getElementById("add-category").value);
      formData.append("description", document.getElementById("add-description").value.trim());
      formData.append("badge", document.getElementById("add-badge").value.trim());
      
      const fileInput = document.getElementById("add-image-file");
      if (fileInput && fileInput.files[0]) {
        formData.append("image", fileInput.files[0]);
      }
      
      await addMenuItem(formData);
      
      const modalEl = document.getElementById("addMenuItemModal");
      const modal = bootstrap.Modal.getInstance(modalEl);
      if (modal) modal.hide();
      
      addForm.reset();
      showToast(`${name} successfully added to the catalog!`);
      await renderAdminDashboard();
    });
  }

  // Editing Menu Items Form
  const editForm = document.getElementById("edit-menu-form");
  if (editForm) {
    editForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const id = document.getElementById("edit-id").value;
      const name = document.getElementById("edit-name").value.trim();
      
      const formData = new FormData();
      formData.append("id", id);
      formData.append("name", name);
      formData.append("price", parseFloat(document.getElementById("edit-price").value));
      formData.append("category", document.getElementById("edit-category").value);
      formData.append("description", document.getElementById("edit-description").value.trim());
      formData.append("badge", document.getElementById("edit-badge").value.trim());
      
      const fileInput = document.getElementById("edit-image-file");
      if (fileInput && fileInput.files[0]) {
        formData.append("image", fileInput.files[0]);
      }
      
      await updateMenuItem(formData);
      
      const modalEl = document.getElementById("editMenuItemModal");
      const modal = bootstrap.Modal.getInstance(modalEl);
      if (modal) modal.hide();
      
      showToast(`${name} specs updated successfully!`);
      await renderAdminDashboard();
    });
  }
}

// Prefill for the forms values
window.openEditMenuModal = async function(itemId) {
  const item = await getMenuItem(itemId);
  if (!item) return;
  
  document.getElementById("edit-id").value = item.id;
  document.getElementById("edit-name").value = item.name;
  document.getElementById("edit-price").value = item.price;
  document.getElementById("edit-category").value = item.category;
  document.getElementById("edit-description").value = item.description;
  document.getElementById("edit-badge").value = item.badge || "";
  
  const editModal = new bootstrap.Modal(document.getElementById("editMenuItemModal"));
  editModal.show();
};

// Removing catalog item
window.adminDeleteMenuItem = async function(itemId) {
  const item = await getMenuItem(itemId);
  if (!item) return;
  
  if (confirm(`Are you sure you want to permanently remove "${item.name}" from the active menu offerings?`)) {
    await deleteMenuItem(itemId);
    showToast(`"${item.name}" deleted successfully.`);
    await renderAdminDashboard();
  }
};