const DEMO_EMAIL = 'uma28012007@gmail.com';
const DEMO_PASSWORD = 'sashtika0508';
const STORAGE_KEYS = {
  auth: 'devi-flour-mill-auth',
  customers: 'devi-flour-mill-customers',
  orders: 'devi-flour-mill-orders',
  hotelOrders: 'devi-flour-mill-hotel-orders',
  products: 'devi-flour-mill-products',
  inventory: 'devi-flour-mill-inventory',
  billing: 'devi-flour-mill-billing',
  profile: 'devi-flour-mill-profile',
  theme: 'devi-flour-mill-theme'
};

const defaultProfile = {
  fullName: 'Uma Devi T',
  username: 'umadevi',
  email: DEMO_EMAIL,
  mobile: '9876543210',
  role: 'Manager',
  photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=300&q=80',
  password: DEMO_PASSWORD,
  lastLogin: new Date().toLocaleString(),
  status: 'Active'
};

const demoCustomers = [
  { id: crypto.randomUUID(), name: 'Anand Hotels', mobile: '9123456780', address: 'Coimbatore', type: 'Hotel', previousOrders: 3, totalSpending: 18000, notes: 'Prefers same day delivery' },
  { id: crypto.randomUUID(), name: 'Karthik Stores', mobile: '9443322110', address: 'Erode', type: 'Wholesale', previousOrders: 8, totalSpending: 54000, notes: 'Bulk grain orders' }
];

const demoOrders = [
  { id: crypto.randomUUID(), customer: 'Anand Hotels', orderDate: '2026-07-06', productType: 'Rice', quantity: 50, charge: 500, deliveryDate: '2026-07-07', status: 'Grinding' },
  { id: crypto.randomUUID(), customer: 'Karthik Stores', orderDate: '2026-07-05', productType: 'Wheat', quantity: 100, charge: 800, deliveryDate: '2026-07-06', status: 'Ready' }
];

const demoHotelOrders = [
  { id: crypto.randomUUID(), hotelName: 'Royal Kitchen', contactPerson: 'Ravi', phone: '9787654321', product: 'Wheat Flour', quantity: 200, deliveryDate: '2026-07-08', instructions: 'Pack in 5kg bags', paymentStatus: 'Pending' }
];

const demoProducts = [
  { id: crypto.randomUUID(), name: 'Wheat Flour', price: 85, stock: 24, availability: 'In Stock', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=300&q=80' },
  { id: crypto.randomUUID(), name: 'Sathu Maavu', price: 120, stock: 6, availability: 'Low Stock', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80' }
];

const demoInventory = [
  { id: crypto.randomUUID(), name: 'Wheat', stock: 10, threshold: 15, status: 'Low Stock' },
  { id: crypto.randomUUID(), name: 'Rice', stock: 45, threshold: 20, status: 'In Stock' },
  { id: crypto.randomUUID(), name: 'Sugar', stock: 0, threshold: 10, status: 'Out of Stock' }
];

const demoBilling = [
  { id: crypto.randomUUID(), invoiceNumber: 'INV-1001', customer: 'Anand Hotels', amount: 3500, method: 'UPI', status: 'Paid', date: '2026-07-06', balance: 0 },
  { id: crypto.randomUUID(), invoiceNumber: 'INV-1002', customer: 'Karthik Stores', amount: 8200, method: 'Credit', status: 'Pending', date: '2026-07-05', balance: 2200 }
];

const state = {
  currentSection: 'dashboard'
};

function initializeStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.profile)) localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(defaultProfile));
  if (!localStorage.getItem(STORAGE_KEYS.customers)) localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(demoCustomers));
  if (!localStorage.getItem(STORAGE_KEYS.orders)) localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(demoOrders));
  if (!localStorage.getItem(STORAGE_KEYS.hotelOrders)) localStorage.setItem(STORAGE_KEYS.hotelOrders, JSON.stringify(demoHotelOrders));
  if (!localStorage.getItem(STORAGE_KEYS.products)) localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(demoProducts));
  if (!localStorage.getItem(STORAGE_KEYS.inventory)) localStorage.setItem(STORAGE_KEYS.inventory, JSON.stringify(demoInventory));
  if (!localStorage.getItem(STORAGE_KEYS.billing)) localStorage.setItem(STORAGE_KEYS.billing, JSON.stringify(demoBilling));
  if (!localStorage.getItem(STORAGE_KEYS.theme)) localStorage.setItem(STORAGE_KEYS.theme, 'light');
}

function getStorage(key) {
  return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function showMessage(text, isError = false) {
  const el = document.getElementById('loginMessage');
  if (el) {
    el.textContent = text;
    el.style.color = isError ? 'var(--danger)' : 'var(--primary)';
  }
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const rememberMe = document.getElementById('rememberMe').checked;

  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    const profile = JSON.parse(localStorage.getItem(STORAGE_KEYS.profile) || JSON.stringify(defaultProfile));
    profile.lastLogin = new Date().toLocaleString();
    profile.password = password;
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    if (rememberMe) {
      localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify({ email, password }));
    } else {
      localStorage.removeItem(STORAGE_KEYS.auth);
    }
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('appShell').classList.remove('hidden');
    renderAll();
  } else {
    showMessage('Incorrect email or password. Please try again.', true);
  }
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.auth);
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('loginPage').classList.remove('hidden');
  document.getElementById('loginForm').reset();
  showMessage('');
}

function bindNavigation() {
  document.querySelectorAll('.nav-link').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const target = button.dataset.target;
      state.currentSection = target;
      document.querySelectorAll('.panel').forEach(panel => panel.classList.remove('active-panel'));
      document.getElementById(target).classList.add('active-panel');
      document.getElementById('pageTitle').textContent = button.textContent;
      document.getElementById('pageSubtitle').textContent = button.textContent + ' management panel';
    });
  });

  document.querySelectorAll('.action-btn').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.dataset.target;
      document.querySelectorAll('.nav-link').forEach(nav => nav.classList.toggle('active', nav.dataset.target === target));
      document.querySelectorAll('.panel').forEach(panel => panel.classList.remove('active-panel'));
      document.getElementById(target).classList.add('active-panel');
      document.getElementById('pageTitle').textContent = target === 'orders' ? 'Grinding Orders' : target === 'customers' ? 'Customers' : target === 'inventory' ? 'Inventory' : target === 'billing' ? 'Billing & Payments' : 'Dashboard';
      document.getElementById('pageSubtitle').textContent = 'Manage this section from the CRM workspace.';
    });
  });
}

function setTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  const themeButton = document.getElementById('themeToggle');
  if (themeButton) themeButton.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

function renderDashboard() {
  const customers = getStorage(STORAGE_KEYS.customers);
  const orders = getStorage(STORAGE_KEYS.orders);
  const hotelOrders = getStorage(STORAGE_KEYS.hotelOrders);
  const products = getStorage(STORAGE_KEYS.products);
  const inventory = getStorage(STORAGE_KEYS.inventory);
  const billing = getStorage(STORAGE_KEYS.billing);
  const stats = document.getElementById('dashboardStats');
  const recentCustomers = document.getElementById('recentCustomers');
  const notifications = document.getElementById('dashboardNotifications');

  const revenue = billing.reduce((sum, item) => sum + Number(item.amount), 0);
  const pendingOrders = orders.filter(order => order.status !== 'Delivered').length;
  const completedOrders = orders.filter(order => order.status === 'Delivered').length;
  const hotelCount = hotelOrders.length;
  const alerts = inventory.filter(item => item.status !== 'In Stock').length;

  stats.innerHTML = `
    <div class="stat-card"><h4>Today's Orders</h4><div class="value">${orders.length}</div></div>
    <div class="stat-card"><h4>Pending Orders</h4><div class="value">${pendingOrders}</div></div>
    <div class="stat-card"><h4>Completed Orders</h4><div class="value">${completedOrders}</div></div>
    <div class="stat-card"><h4>Hotel Orders</h4><div class="value">${hotelCount}</div></div>
    <div class="stat-card"><h4>Revenue Today</h4><div class="value">₹${revenue}</div></div>
    <div class="stat-card"><h4>Inventory Alerts</h4><div class="value">${alerts}</div></div>
  `;

  recentCustomers.innerHTML = customers.slice(0, 4).map(customer => `<li>${customer.name} · ${customer.mobile}</li>`).join('');
  notifications.innerHTML = `
    <li>Low stock items: ${inventory.filter(item => item.status === 'Low Stock' || item.status === 'Out of Stock').length}</li>
    <li>Pending orders: ${pendingOrders}</li>
    <li>Today's deliveries: ${orders.filter(order => order.status === 'Ready').length}</li>
    <li>Hotel reminders: ${hotelOrders.filter(order => order.paymentStatus !== 'Paid').length}</li>
  `;

  document.getElementById('pageTitle').textContent = 'Dashboard';
  document.getElementById('pageSubtitle').textContent = 'Welcome back to your mill operations hub.';
}

function renderCustomers() {
  const tbody = document.getElementById('customerTableBody');
  const search = document.getElementById('customerSearch').value.toLowerCase();
  const customers = getStorage(STORAGE_KEYS.customers).filter(customer => `${customer.name} ${customer.mobile}`.toLowerCase().includes(search));
  tbody.innerHTML = customers.map(customer => `
    <tr>
      <td>${customer.name}</td>
      <td>${customer.mobile}</td>
      <td>${customer.type}</td>
      <td>${customer.previousOrders}</td>
      <td>₹${customer.totalSpending}</td>
      <td class="table-actions">
        <button class="edit-btn" data-id="${customer.id}" data-type="customer">Edit</button>
        <button class="delete-btn" data-id="${customer.id}" data-type="customer">Delete</button>
        <button class="secondary-btn" data-id="${customer.id}" data-type="customer-history">View History</button>
      </td>
    </tr>
  `).join('');
  bindTableActions();
}

function renderOrders() {
  const tbody = document.getElementById('orderTableBody');
  const search = document.getElementById('orderSearch').value.toLowerCase();
  const orders = getStorage(STORAGE_KEYS.orders).filter(order => `${order.customer} ${order.productType}`.toLowerCase().includes(search));
  tbody.innerHTML = orders.map(order => `
    <tr>
      <td>${order.customer}</td>
      <td>${order.productType}</td>
      <td>${order.quantity}</td>
      <td>₹${order.charge}</td>
      <td>${order.status}</td>
      <td class="table-actions">
        <button class="edit-btn" data-id="${order.id}" data-type="order">Edit</button>
        <button class="delete-btn" data-id="${order.id}" data-type="order">Delete</button>
      </td>
    </tr>
  `).join('');
  bindTableActions();
}

function renderHotelOrders() {
  const tbody = document.getElementById('hotelOrderTableBody');
  const search = document.getElementById('hotelSearch').value.toLowerCase();
  const orders = getStorage(STORAGE_KEYS.hotelOrders).filter(order => `${order.hotelName} ${order.product}`.toLowerCase().includes(search));
  tbody.innerHTML = orders.map(order => `
    <tr>
      <td>${order.hotelName}</td>
      <td>${order.contactPerson}</td>
      <td>${order.product}</td>
      <td>${order.quantity}</td>
      <td>${order.deliveryDate}</td>
      <td>${order.paymentStatus}</td>
      <td class="table-actions">
        <button class="edit-btn" data-id="${order.id}" data-type="hotel">Edit</button>
        <button class="delete-btn" data-id="${order.id}" data-type="hotel">Delete</button>
      </td>
    </tr>
  `).join('');
  bindTableActions();
}

function renderProducts() {
  const tbody = document.getElementById('productTableBody');
  const search = document.getElementById('productSearch').value.toLowerCase();
  const products = getStorage(STORAGE_KEYS.products).filter(product => product.name.toLowerCase().includes(search));
  tbody.innerHTML = products.map(product => `
    <tr>
      <td>${product.name}</td>
      <td>₹${product.price}</td>
      <td>${product.stock}</td>
      <td>${product.availability}</td>
      <td class="table-actions">
        <button class="edit-btn" data-id="${product.id}" data-type="product">Edit</button>
        <button class="delete-btn" data-id="${product.id}" data-type="product">Delete</button>
      </td>
    </tr>
  `).join('');
  bindTableActions();
}

function renderInventory() {
  const tbody = document.getElementById('inventoryTableBody');
  const search = document.getElementById('inventorySearch').value.toLowerCase();
  const items = getStorage(STORAGE_KEYS.inventory).filter(item => item.name.toLowerCase().includes(search));
  tbody.innerHTML = items.map(item => `
    <tr>
      <td>${item.name}</td>
      <td>${item.stock}</td>
      <td>${item.threshold}</td>
      <td>${item.status}</td>
      <td class="table-actions">
        <button class="edit-btn" data-id="${item.id}" data-type="inventory">Edit</button>
        <button class="delete-btn" data-id="${item.id}" data-type="inventory">Delete</button>
      </td>
    </tr>
  `).join('');
  bindTableActions();
}

function renderBilling() {
  const tbody = document.getElementById('billingTableBody');
  const billing = getStorage(STORAGE_KEYS.billing);
  tbody.innerHTML = billing.map(item => `
    <tr>
      <td>${item.invoiceNumber}</td>
      <td>${item.customer}</td>
      <td>₹${item.amount}</td>
      <td>${item.method}</td>
      <td>${item.status}</td>
      <td>₹${item.balance}</td>
      <td class="table-actions">
        <button class="edit-btn" data-id="${item.id}" data-type="billing">Edit</button>
        <button class="delete-btn" data-id="${item.id}" data-type="billing">Delete</button>
      </td>
    </tr>
  `).join('');
  bindTableActions();
}

function renderTracking() {
  const tbody = document.getElementById('trackingTableBody');
  const orders = getStorage(STORAGE_KEYS.orders);
  tbody.innerHTML = orders.map(order => `
    <tr>
      <td>${order.customer}</td>
      <td>${order.customer}</td>
      <td>${order.productType}</td>
      <td>${order.status}</td>
      <td>${order.deliveryDate}</td>
    </tr>
  `).join('');
}

function renderReports() {
  const billing = getStorage(STORAGE_KEYS.billing);
  const customers = getStorage(STORAGE_KEYS.customers);
  const hotelOrders = getStorage(STORAGE_KEYS.hotelOrders);
  const inventory = getStorage(STORAGE_KEYS.inventory);
  const orders = getStorage(STORAGE_KEYS.orders);
  document.getElementById('dailySalesReport').innerHTML = `<tr><td>Revenue</td><td>₹${billing.reduce((sum, item) => sum + Number(item.amount), 0)}</td></tr>`;
  document.getElementById('weeklySalesReport').innerHTML = `<tr><td>Orders</td><td>${orders.length}</td></tr>`;
  document.getElementById('monthlySalesReport').innerHTML = `<tr><td>Customers</td><td>${customers.length}</td></tr>`;
  document.getElementById('summaryReport').innerHTML = `
    <tr><td>Customers</td><td>${customers.length}</td></tr>
    <tr><td>Hotel Orders</td><td>${hotelOrders.length}</td></tr>
    <tr><td>Inventory Items</td><td>${inventory.length}</td></tr>
    <tr><td>Pending Orders</td><td>${orders.filter(order => order.status !== 'Delivered').length}</td></tr>
  `;
}

function renderNotifications() {
  const inventory = getStorage(STORAGE_KEYS.inventory);
  const orders = getStorage(STORAGE_KEYS.orders);
  const hotelOrders = getStorage(STORAGE_KEYS.hotelOrders);
  const cards = document.getElementById('notificationCards');
  cards.innerHTML = `
    <div class="notification-card"><h4>Low Stock</h4><p>${inventory.filter(item => item.status === 'Low Stock' || item.status === 'Out of Stock').length} item(s) need attention.</p></div>
    <div class="notification-card"><h4>Pending Orders</h4><p>${orders.filter(order => order.status !== 'Delivered').length} order(s) are still pending.</p></div>
    <div class="notification-card"><h4>Today's Deliveries</h4><p>${orders.filter(order => order.status === 'Ready').length} order(s) are ready for delivery.</p></div>
    <div class="notification-card"><h4>Hotel Order Reminders</h4><p>${hotelOrders.filter(order => order.paymentStatus !== 'Paid').length} hotel order(s) require follow-up.</p></div>
  `;
}

function renderProfile() {
  const profile = JSON.parse(localStorage.getItem(STORAGE_KEYS.profile) || JSON.stringify(defaultProfile));
  document.getElementById('profilePhoto').src = profile.photo || 'https://via.placeholder.com/120';
  document.getElementById('profileName').textContent = profile.fullName;
  document.getElementById('profileRole').textContent = profile.role;
  document.getElementById('profileEmail').textContent = profile.email;
  document.getElementById('profileMobile').textContent = profile.mobile;
  document.getElementById('profileUsername').textContent = profile.username;
  document.getElementById('profileLastLogin').textContent = profile.lastLogin;
  document.getElementById('profileStatus').textContent = profile.status;

  document.getElementById('profileFullName').value = profile.fullName;
  document.getElementById('profileUsernameInput').value = profile.username;
  document.getElementById('profileEmailInput').value = profile.email;
  document.getElementById('profileMobileInput').value = profile.mobile;
  document.getElementById('profileRoleInput').value = profile.role;
  document.getElementById('profilePhotoInput').value = profile.photo;
}

function bindTableActions() {
  document.querySelectorAll('[data-type="customer"]').forEach(button => {
    const id = button.getAttribute('data-id');
    button.addEventListener('click', () => {
      if (button.classList.contains('delete-btn')) {
        deleteRecord(STORAGE_KEYS.customers, id);
        renderCustomers();
        renderDashboard();
        alert('Customer deleted successfully.');
      } else if (button.classList.contains('edit-btn')) {
        editCustomer(id);
      }
    });
  });

  document.querySelectorAll('[data-type="customer-history"]').forEach(button => {
    button.addEventListener('click', () => {
      const customer = getStorage(STORAGE_KEYS.customers).find(item => item.id === button.getAttribute('data-id'));
      const panel = document.getElementById('customerHistoryPanel');
      panel.innerHTML = `<strong>${customer?.name}</strong><br/>Previous Orders: ${customer?.previousOrders}<br/>Notes: ${customer?.notes}`;
    });
  });

  document.querySelectorAll('[data-type="order"]').forEach(button => {
    const id = button.getAttribute('data-id');
    button.addEventListener('click', () => {
      if (button.classList.contains('delete-btn')) {
        deleteRecord(STORAGE_KEYS.orders, id);
        renderOrders();
        renderDashboard();
        alert('Order deleted successfully.');
      } else if (button.classList.contains('edit-btn')) {
        editOrder(id);
      }
    });
  });

  document.querySelectorAll('[data-type="hotel"]').forEach(button => {
    const id = button.getAttribute('data-id');
    button.addEventListener('click', () => {
      if (button.classList.contains('delete-btn')) {
        deleteRecord(STORAGE_KEYS.hotelOrders, id);
        renderHotelOrders();
        renderDashboard();
        alert('Hotel order deleted successfully.');
      } else if (button.classList.contains('edit-btn')) {
        editHotelOrder(id);
      }
    });
  });

  document.querySelectorAll('[data-type="product"]').forEach(button => {
    const id = button.getAttribute('data-id');
    button.addEventListener('click', () => {
      if (button.classList.contains('delete-btn')) {
        deleteRecord(STORAGE_KEYS.products, id);
        renderProducts();
        renderDashboard();
        alert('Product deleted successfully.');
      } else if (button.classList.contains('edit-btn')) {
        editProduct(id);
      }
    });
  });

  document.querySelectorAll('[data-type="inventory"]').forEach(button => {
    const id = button.getAttribute('data-id');
    button.addEventListener('click', () => {
      if (button.classList.contains('delete-btn')) {
        deleteRecord(STORAGE_KEYS.inventory, id);
        renderInventory();
        renderDashboard();
        alert('Inventory item deleted successfully.');
      } else if (button.classList.contains('edit-btn')) {
        editInventory(id);
      }
    });
  });

  document.querySelectorAll('[data-type="billing"]').forEach(button => {
    const id = button.getAttribute('data-id');
    button.addEventListener('click', () => {
      if (button.classList.contains('delete-btn')) {
        deleteRecord(STORAGE_KEYS.billing, id);
        renderBilling();
        renderDashboard();
        alert('Invoice deleted successfully.');
      } else if (button.classList.contains('edit-btn')) {
        editBilling(id);
      }
    });
  });
}

function deleteRecord(key, id) {
  const items = getStorage(key).filter(item => item.id !== id);
  saveStorage(key, items);
}

function editCustomer(id) {
  const customer = getStorage(STORAGE_KEYS.customers).find(item => item.id === id);
  if (!customer) return;
  document.getElementById('customerId').value = customer.id;
  document.getElementById('customerName').value = customer.name;
  document.getElementById('customerMobile').value = customer.mobile;
  document.getElementById('customerAddress').value = customer.address;
  document.getElementById('customerType').value = customer.type;
  document.getElementById('customerOrders').value = customer.previousOrders;
  document.getElementById('customerSpending').value = customer.totalSpending;
  document.getElementById('customerNotes').value = customer.notes;
  document.getElementById('pageTitle').textContent = 'Customer Management';
  document.getElementById('pageSubtitle').textContent = 'Editing customer details.';
}

function editOrder(id) {
  const order = getStorage(STORAGE_KEYS.orders).find(item => item.id === id);
  if (!order) return;
  document.getElementById('orderId').value = order.id;
  document.getElementById('orderCustomer').value = order.customer;
  document.getElementById('orderDate').value = order.orderDate;
  document.getElementById('orderProductType').value = order.productType;
  document.getElementById('orderQuantity').value = order.quantity;
  document.getElementById('orderCharge').value = order.charge;
  document.getElementById('orderDeliveryDate').value = order.deliveryDate;
  document.getElementById('orderStatus').value = order.status;
}

function editHotelOrder(id) {
  const order = getStorage(STORAGE_KEYS.hotelOrders).find(item => item.id === id);
  if (!order) return;
  document.getElementById('hotelOrderId').value = order.id;
  document.getElementById('hotelName').value = order.hotelName;
  document.getElementById('hotelContact').value = order.contactPerson;
  document.getElementById('hotelPhone').value = order.phone;
  document.getElementById('hotelProduct').value = order.product;
  document.getElementById('hotelQuantity').value = order.quantity;
  document.getElementById('hotelDeliveryDate').value = order.deliveryDate;
  document.getElementById('hotelInstructions').value = order.instructions;
  document.getElementById('hotelPaymentStatus').value = order.paymentStatus;
}

function editProduct(id) {
  const product = getStorage(STORAGE_KEYS.products).find(item => item.id === id);
  if (!product) return;
  document.getElementById('productId').value = product.id;
  document.getElementById('productName').value = product.name;
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productStock').value = product.stock;
  document.getElementById('productAvailability').value = product.availability;
  document.getElementById('productImage').value = product.image;
}

function editInventory(id) {
  const item = getStorage(STORAGE_KEYS.inventory).find(entry => entry.id === id);
  if (!item) return;
  document.getElementById('inventoryId').value = item.id;
  document.getElementById('inventoryName').value = item.name;
  document.getElementById('inventoryStock').value = item.stock;
  document.getElementById('inventoryThreshold').value = item.threshold;
  document.getElementById('inventoryStatus').value = item.status;
}

function editBilling(id) {
  const bill = getStorage(STORAGE_KEYS.billing).find(item => item.id === id);
  if (!bill) return;
  document.getElementById('invoiceId').value = bill.id;
  document.getElementById('invoiceNumber').value = bill.invoiceNumber;
  document.getElementById('invoiceCustomer').value = bill.customer;
  document.getElementById('invoiceAmount').value = bill.amount;
  document.getElementById('invoiceMethod').value = bill.method;
  document.getElementById('invoiceStatus').value = bill.status;
  document.getElementById('invoiceDate').value = bill.date;
  document.getElementById('invoiceBalance').value = bill.balance;
}

function bindForms() {
  document.getElementById('loginForm').addEventListener('submit', handleLoginSubmit);
  document.getElementById('logoutBtn').addEventListener('click', logout);

  document.getElementById('customerForm').addEventListener('submit', event => {
    event.preventDefault();
    const customer = {
      id: document.getElementById('customerId').value || crypto.randomUUID(),
      name: document.getElementById('customerName').value,
      mobile: document.getElementById('customerMobile').value,
      address: document.getElementById('customerAddress').value,
      type: document.getElementById('customerType').value,
      previousOrders: Number(document.getElementById('customerOrders').value),
      totalSpending: Number(document.getElementById('customerSpending').value),
      notes: document.getElementById('customerNotes').value
    };
    const customers = getStorage(STORAGE_KEYS.customers);
    const existingIndex = customers.findIndex(item => item.id === customer.id);
    if (existingIndex >= 0) customers[existingIndex] = customer; else customers.push(customer);
    saveStorage(STORAGE_KEYS.customers, customers);
    event.target.reset();
    renderCustomers();
    renderDashboard();
    alert('Customer saved successfully.');
  });

  document.getElementById('cancelCustomer').addEventListener('click', () => document.getElementById('customerForm').reset());

  document.getElementById('orderForm').addEventListener('submit', event => {
    event.preventDefault();
    const order = {
      id: document.getElementById('orderId').value || crypto.randomUUID(),
      customer: document.getElementById('orderCustomer').value,
      orderDate: document.getElementById('orderDate').value,
      productType: document.getElementById('orderProductType').value,
      quantity: Number(document.getElementById('orderQuantity').value),
      charge: Number(document.getElementById('orderCharge').value),
      deliveryDate: document.getElementById('orderDeliveryDate').value,
      status: document.getElementById('orderStatus').value
    };
    const orders = getStorage(STORAGE_KEYS.orders);
    const existingIndex = orders.findIndex(item => item.id === order.id);
    if (existingIndex >= 0) orders[existingIndex] = order; else orders.push(order);
    saveStorage(STORAGE_KEYS.orders, orders);
    event.target.reset();
    renderOrders();
    renderDashboard();
    renderTracking();
    alert('Grinding order saved successfully.');
  });

  document.getElementById('cancelOrder').addEventListener('click', () => document.getElementById('orderForm').reset());

  document.getElementById('hotelOrderForm').addEventListener('submit', event => {
    event.preventDefault();
    const order = {
      id: document.getElementById('hotelOrderId').value || crypto.randomUUID(),
      hotelName: document.getElementById('hotelName').value,
      contactPerson: document.getElementById('hotelContact').value,
      phone: document.getElementById('hotelPhone').value,
      product: document.getElementById('hotelProduct').value,
      quantity: Number(document.getElementById('hotelQuantity').value),
      deliveryDate: document.getElementById('hotelDeliveryDate').value,
      instructions: document.getElementById('hotelInstructions').value,
      paymentStatus: document.getElementById('hotelPaymentStatus').value
    };
    const orders = getStorage(STORAGE_KEYS.hotelOrders);
    const existingIndex = orders.findIndex(item => item.id === order.id);
    if (existingIndex >= 0) orders[existingIndex] = order; else orders.push(order);
    saveStorage(STORAGE_KEYS.hotelOrders, orders);
    event.target.reset();
    renderHotelOrders();
    renderDashboard();
    alert('Hotel order saved successfully.');
  });

  document.getElementById('cancelHotelOrder').addEventListener('click', () => document.getElementById('hotelOrderForm').reset());

  document.getElementById('productForm').addEventListener('submit', event => {
    event.preventDefault();
    const product = {
      id: document.getElementById('productId').value || crypto.randomUUID(),
      name: document.getElementById('productName').value,
      price: Number(document.getElementById('productPrice').value),
      stock: Number(document.getElementById('productStock').value),
      availability: document.getElementById('productAvailability').value,
      image: document.getElementById('productImage').value
    };
    const products = getStorage(STORAGE_KEYS.products);
    const existingIndex = products.findIndex(item => item.id === product.id);
    if (existingIndex >= 0) products[existingIndex] = product; else products.push(product);
    saveStorage(STORAGE_KEYS.products, products);
    event.target.reset();
    renderProducts();
    renderDashboard();
    alert('Product saved successfully.');
  });

  document.getElementById('cancelProduct').addEventListener('click', () => document.getElementById('productForm').reset());

  document.getElementById('inventoryForm').addEventListener('submit', event => {
    event.preventDefault();
    const item = {
      id: document.getElementById('inventoryId').value || crypto.randomUUID(),
      name: document.getElementById('inventoryName').value,
      stock: Number(document.getElementById('inventoryStock').value),
      threshold: Number(document.getElementById('inventoryThreshold').value),
      status: document.getElementById('inventoryStatus').value
    };
    const items = getStorage(STORAGE_KEYS.inventory);
    const existingIndex = items.findIndex(entry => entry.id === item.id);
    if (existingIndex >= 0) items[existingIndex] = item; else items.push(item);
    saveStorage(STORAGE_KEYS.inventory, items);
    event.target.reset();
    renderInventory();
    renderDashboard();
    alert('Inventory item saved successfully.');
  });

  document.getElementById('cancelInventory').addEventListener('click', () => document.getElementById('inventoryForm').reset());

  document.getElementById('billingForm').addEventListener('submit', event => {
    event.preventDefault();
    const bill = {
      id: document.getElementById('invoiceId').value || crypto.randomUUID(),
      invoiceNumber: document.getElementById('invoiceNumber').value,
      customer: document.getElementById('invoiceCustomer').value,
      amount: Number(document.getElementById('invoiceAmount').value),
      method: document.getElementById('invoiceMethod').value,
      status: document.getElementById('invoiceStatus').value,
      date: document.getElementById('invoiceDate').value,
      balance: Number(document.getElementById('invoiceBalance').value)
    };
    const bills = getStorage(STORAGE_KEYS.billing);
    const existingIndex = bills.findIndex(item => item.id === bill.id);
    if (existingIndex >= 0) bills[existingIndex] = bill; else bills.push(bill);
    saveStorage(STORAGE_KEYS.billing, bills);
    event.target.reset();
    renderBilling();
    renderDashboard();
    alert('Invoice generated successfully.');
  });

  document.getElementById('cancelInvoice').addEventListener('click', () => document.getElementById('billingForm').reset());

  document.getElementById('profileForm').addEventListener('submit', event => {
    event.preventDefault();
    const profile = JSON.parse(localStorage.getItem(STORAGE_KEYS.profile) || JSON.stringify(defaultProfile));
    profile.fullName = document.getElementById('profileFullName').value;
    profile.username = document.getElementById('profileUsernameInput').value;
    profile.email = document.getElementById('profileEmailInput').value;
    profile.mobile = document.getElementById('profileMobileInput').value;
    profile.role = document.getElementById('profileRoleInput').value;
    profile.photo = document.getElementById('profilePhotoInput').value;
    if (document.getElementById('profilePassword').value) profile.password = document.getElementById('profilePassword').value;
    profile.lastLogin = new Date().toLocaleString();
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    renderProfile();
    alert('Profile updated successfully.');
  });

  document.getElementById('themeToggle').addEventListener('click', () => {
    const current = document.body.classList.contains('dark') ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
  });

  document.getElementById('customerSearch').addEventListener('input', renderCustomers);
  document.getElementById('orderSearch').addEventListener('input', renderOrders);
  document.getElementById('hotelSearch').addEventListener('input', renderHotelOrders);
  document.getElementById('productSearch').addEventListener('input', renderProducts);
  document.getElementById('inventorySearch').addEventListener('input', renderInventory);
}

function renderAll() {
  const theme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
  setTheme(theme);
  renderDashboard();
  renderCustomers();
  renderOrders();
  renderHotelOrders();
  renderProducts();
  renderInventory();
  renderBilling();
  renderTracking();
  renderReports();
  renderNotifications();
  renderProfile();
}

function checkAuth() {
  const savedAuth = JSON.parse(localStorage.getItem(STORAGE_KEYS.auth) || 'null');
  if (savedAuth && savedAuth.email === DEMO_EMAIL && savedAuth.password === DEMO_PASSWORD) {
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('appShell').classList.remove('hidden');
    renderAll();
  } else {
    document.getElementById('loginPage').classList.remove('hidden');
    document.getElementById('appShell').classList.add('hidden');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  initializeStorage();
  bindNavigation();
  bindForms();
  checkAuth();
});
