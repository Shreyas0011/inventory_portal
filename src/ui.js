import { InventoryDB } from './db.js';

// Central State for UI
let currentTab = 'dashboard';
let currentRole = 'admin';
let searchQueries = {
  inventory: '',
  requests: ''
};
let filterCategory = 'All';
let filterStatus = 'All';

// Map role value to display details
const ROLE_DETAILS = {
  super_admin: { name: 'Super Admin', alias: 'SA', icon: 'shield-alert', displayName: 'Administrator' },
  admin: { name: 'Admin', alias: 'AD', icon: 'shield-check', displayName: 'Store Manager' },
  requester: { name: 'Requester', alias: 'RQ', icon: 'clipboard-list', displayName: 'Dept. Requester' }
};

export class InventoryUI {
  static init() {
    this.setupGlobalEvents();
    
    // Check if session contains an authenticated role
    const savedRole = sessionStorage.getItem('college_inventory_logged_in_role');
    if (savedRole) {
      currentRole = savedRole;
      document.body.classList.remove('logged-out');
      document.body.classList.add('logged-in');
    } else {
      document.body.classList.remove('logged-in');
      document.body.classList.add('logged-out');
    }

    this.applyRoleSettings();
    this.render();
  }

  static getActiveUser() {
    const details = ROLE_DETAILS[currentRole];
    return { name: details.displayName, role: currentRole, label: details.name };
  }

  // --- GLOBAL UI HANDLERS ---
  static setupGlobalEvents() {
    // Sidebar Navigation
    document.querySelectorAll('.nav-item').forEach(button => {
      button.addEventListener('click', (e) => {
        const item = e.currentTarget;
        document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
        item.classList.add('active');
        
        currentTab = item.getAttribute('data-tab');
        this.render();
        
        // Close mobile sidebar if open
        document.getElementById('app-sidebar').classList.remove('active');
        document.getElementById('mobile-overlay').classList.remove('active');
      });
    });

    // Mobile navigation toggles
    document.getElementById('mobile-toggle-btn').addEventListener('click', () => {
      document.getElementById('app-sidebar').classList.add('active');
      document.getElementById('mobile-overlay').classList.add('active');
    });

    document.getElementById('mobile-overlay').addEventListener('click', () => {
      document.getElementById('app-sidebar').classList.remove('active');
      document.getElementById('mobile-overlay').classList.remove('active');
    });

    // Role Switcher Change Event (safe guarded)
    const switcher = document.getElementById('role-switcher');
    if (switcher) {
      switcher.addEventListener('change', (e) => {
        currentRole = e.target.value;
        this.applyRoleSettings();
        this.render();
        this.showToast(`Switched workspace perspective to ${ROLE_DETAILS[currentRole].name}`, 'info');
      });
    }

    // Logout Handler
    const logoutBtn = document.getElementById('header-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('college_inventory_logged_in_role');
        document.body.classList.remove('logged-in');
        document.body.classList.add('logged-out');
        this.showToast("Signed out of session successfully.", "info");
      });
    }

    // Role Card Login Click Handler
    document.querySelectorAll('.role-login-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const selectedRole = e.currentTarget.getAttribute('data-role');
        if (selectedRole) {
          sessionStorage.setItem('college_inventory_logged_in_role', selectedRole);
          currentRole = selectedRole;
          document.body.classList.remove('logged-out');
          document.body.classList.add('logged-in');
          this.applyRoleSettings();
          this.render();
          this.showToast(`Authenticated successfully as ${ROLE_DETAILS[currentRole].name}`, 'success');
        }
      });
    });

    // Scan simulator trigger
    document.getElementById('header-scan-btn').addEventListener('click', () => {
      this.openScanSimulatorModal();
    });

    // Modal Close
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
      if (e.target === document.getElementById('modal-overlay')) {
        this.closeModal();
      }
    });
  }

  static applyRoleSettings() {
    const details = ROLE_DETAILS[currentRole];
    document.getElementById('user-initials').textContent = details.alias;
    document.getElementById('user-display-name').textContent = details.displayName;
    document.getElementById('user-display-role').textContent = details.name;

    // Synchronize role switcher select value
    const switcher = document.getElementById('role-switcher');
    if (switcher) {
      switcher.value = currentRole;
    }

    // Refresh pending requests badge count in sidebar
    const requests = InventoryDB.getRequests();
    const pendingCount = requests.filter(r => r.status === 'Pending').length;
    const badge = document.getElementById('nav-pending-count');
    if (pendingCount > 0) {
      badge.textContent = pendingCount;
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }
  }

  // --- GENERAL COMPONENT RENDER PIPELINE ---
  static render() {
    this.applyRoleSettings();
    const contentArea = document.getElementById('workspace-content');
    
    // Page titles update
    const titleHeader = document.getElementById('page-title');
    const subtitleHeader = document.getElementById('page-subtitle');
    
    titleHeader.textContent = currentTab.replace('-', ' ').toUpperCase();
    subtitleHeader.textContent = this.getSubTitle(currentTab);

    switch (currentTab) {
      case 'dashboard':
        this.renderDashboard(contentArea);
        break;
      case 'inventory':
        this.renderInventory(contentArea);
        break;
      case 'locations':
        this.renderLocations(contentArea);
        break;
      case 'requests':
        this.renderRequests(contentArea);
        break;
      case 'logs':
        this.renderLogs(contentArea);
        break;
    }

    // Refresh icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  static getSubTitle(tab) {
    switch (tab) {
      case 'dashboard': return 'Central Storage Health Matrix and Consumption Analytics';
      case 'inventory': return 'Comprehensive Catalog Master, Stock Adjustments and Dispatches';
      case 'locations': return 'Storage Rooms, Shelves, Bins capacity mapping';
      case 'requests': return 'Inventory Indents, Borrowings & Approvals Dispatcher';
      case 'logs': return 'Read-Only System Activity Logs, Backups & Recovery';
      default: return '';
    }
  }

  // --- TOAST NOTIFICATIONS HELPER ---
  static showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = 'info';
    if (type === 'success') icon = 'check-circle';
    if (type === 'warning') icon = 'alert-triangle';
    if (type === 'danger') icon = 'x-circle';

    toast.innerHTML = `
      <i data-lucide="${icon}"></i>
      <span class="toast-message">${message}</span>
      <button class="toast-close"><i data-lucide="x" style="width: 14px; height: 14px;"></i></button>
    `;
    
    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    // Close button click
    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.remove();
    });

    // Auto remove toast
    setTimeout(() => {
      toast.style.animation = 'toast-in 0.3s reverse forwards';
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }

  // --- MODAL UTILS ---
  static openModal(title, bodyHtml, footerHtml = '') {
    const overlay = document.getElementById('modal-overlay');
    const box = document.getElementById('modal-box');

    box.innerHTML = `
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close-btn" id="modal-close-trigger"><i data-lucide="x"></i></button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
    `;

    overlay.classList.add('active');
    
    if (window.lucide) window.lucide.createIcons();

    // Attach close trigger
    document.getElementById('modal-close-trigger').addEventListener('click', () => {
      this.closeModal();
    });
  }

  static closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
  }

  static openAlert(title, message) {
    const bodyHtml = `
      <p style="font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary); margin: 8px 0;">
        ${message}
      </p>
    `;
    const footerHtml = `
      <button class="btn btn-primary" onclick="window.UIObj.closeModal()">Acknowledge</button>
    `;
    this.openModal(title, bodyHtml, footerHtml);
  }

  static openConfirm(title, message, onConfirm) {
    const bodyHtml = `
      <p style="font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary); margin: 8px 0;">
        ${message}
      </p>
    `;
    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-primary" id="modal-confirm-action-btn">Confirm Action</button>
    `;
    this.openModal(title, bodyHtml, footerHtml);
    
    document.getElementById('modal-confirm-action-btn').addEventListener('click', () => {
      this.closeModal();
      onConfirm();
    });
  }

  // ==========================================
  // RENDER: DASHBOARD VIEW
  // ==========================================
  static renderDashboard(container) {
    const items = InventoryDB.getItems();
    const requests = InventoryDB.getRequests();
    
    // Calculations
    const totalItems = items.length;
    const lowStockCount = items.filter(i => i.quantity <= i.reorderLevel).length;
    const activeRequests = requests.filter(r => r.status === 'Pending').length;
    const activeBorrowings = requests.filter(r => r.status === 'Issued').length;
    
    // Category stock values chart aggregation
    const categoriesList = ['Stationery', 'Sports', 'Canteen', 'Housekeeping', 'Event Materials', 'Shared Assets'];
    const catStockMap = {};
    categoriesList.forEach(c => catStockMap[c] = 0);
    items.forEach(item => {
      if (catStockMap[item.category] !== undefined) {
        catStockMap[item.category] += item.quantity;
      }
    });
    
    const maxVal = Math.max(...Object.values(catStockMap), 1);

    container.innerHTML = `
      <!-- Metrics row -->
      <div class="metrics-row">
        <div class="metric-card">
          <div class="metric-icon-box primary">
            <i data-lucide="archive"></i>
          </div>
          <div class="metric-info">
            <h3>Total Catalog Items</h3>
            <div class="metric-number">${totalItems}</div>
          </div>
          <div class="metric-card-glow primary"></div>
        </div>

        <div class="metric-card">
          <div class="metric-icon-box danger">
            <i data-lucide="alert-triangle"></i>
          </div>
          <div class="metric-info">
            <h3>Low Stock Items</h3>
            <div class="metric-number">${lowStockCount}</div>
          </div>
          <div class="metric-card-glow danger"></div>
        </div>

        <div class="metric-card">
          <div class="metric-icon-box warning">
            <i data-lucide="git-pull-request"></i>
          </div>
          <div class="metric-info">
            <h3>Pending Requests</h3>
            <div class="metric-number">${activeRequests}</div>
          </div>
          <div class="metric-card-glow warning"></div>
        </div>

        <div class="metric-card">
          <div class="metric-icon-box success">
            <i data-lucide="clock"></i>
          </div>
          <div class="metric-info">
            <h3>Active Borrowings</h3>
            <div class="metric-number">${activeBorrowings}</div>
          </div>
          <div class="metric-card-glow success"></div>
        </div>
      </div>

      <!-- Charts and alert grid -->
      <div class="charts-grid">
        <!-- Stock level charts -->
        <div class="dashboard-panel">
          <div class="panel-header">
            <h2><i data-lucide="bar-chart-2" style="color: var(--accent-color);"></i> Category Stock Levels</h2>
            <span class="v-tag">Aggregated Quantity</span>
          </div>
          <div class="custom-bar-chart">
            ${categoriesList.map(cat => {
              const qty = catStockMap[cat];
              const pct = (qty / maxVal) * 100;
              return `
                <div class="chart-bar-row">
                  <div class="bar-row-info">
                    <span>${cat}</span>
                    <span>${qty} units</span>
                  </div>
                  <div class="bar-outer">
                    <div class="bar-inner" style="width: ${pct}%"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Low stock list -->
        <div class="dashboard-panel">
          <div class="panel-header">
            <h2><i data-lucide="bell-ring" style="color: var(--danger-color);"></i> Low Stock Alerts</h2>
            <span class="badge badge-danger">${lowStockCount} critical</span>
          </div>
          <div class="low-stock-list" style="max-height: 250px; overflow-y: auto;">
            ${items.filter(i => i.quantity <= i.reorderLevel).map(item => `
              <div class="low-stock-card">
                <div class="low-stock-details">
                  <h4>${item.name}</h4>
                  <p>Location: ${item.location}</p>
                </div>
                <div class="low-stock-badge-pill">
                  ${item.quantity} Qty
                </div>
              </div>
            `).join('') || `
              <div style="text-align: center; color: var(--text-muted); padding: 40px 0;">
                <i data-lucide="smile" style="width: 32px; height: 32px; margin-bottom: 8px;"></i>
                <p>All stock levels are optimal!</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================
  // RENDER: INVENTORY ITEM MASTER VIEW
  // ==========================================
  static renderInventory(container) {
    const items = InventoryDB.getItems();
    const locations = InventoryDB.getLocations();
    
    // Filtering and Searching (accurate matching)
    let filteredItems = items.filter(item => {
      const query = searchQueries.inventory.toLowerCase().trim();
      const matchesSearch = !query ||
                            item.name.toLowerCase().includes(query) ||
                            item.id.toLowerCase().includes(query) ||
                            item.barcode.toLowerCase().includes(query) ||
                            (item.serialNumber && item.serialNumber.toLowerCase().includes(query)) ||
                            (item.vendor && item.vendor.toLowerCase().includes(query));
      
      const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
      
      let matchesStatus = true;
      if (filterStatus === 'Low') {
        matchesStatus = item.quantity <= item.reorderLevel;
      } else if (filterStatus === 'Damaged') {
        matchesStatus = item.condition === 'Damaged' || item.condition === 'Poor';
      }

      return matchesSearch && matchesCategory && matchesStatus;
    });

    container.innerHTML = `
      <!-- Table Controls -->
      <div class="table-controls">
        <div class="search-input-wrapper">
          <i data-lucide="search"></i>
          <input type="text" class="search-control" id="inv-search" placeholder="Search by name, code, serial number, barcode..." value="${searchQueries.inventory}">
        </div>

        <div class="filters-wrapper">
          <select class="filter-select" id="inv-filter-category" title="Filter by Category">
            <option value="All" ${filterCategory === 'All' ? 'selected' : ''}>📁 All Categories</option>
            <option value="Stationery" ${filterCategory === 'Stationery' ? 'selected' : ''}>✏️ Stationery</option>
            <option value="Sports" ${filterCategory === 'Sports' ? 'selected' : ''}>⚽ Sports</option>
            <option value="Canteen" ${filterCategory === 'Canteen' ? 'selected' : ''}>🍔 Canteen</option>
            <option value="Housekeeping" ${filterCategory === 'Housekeeping' ? 'selected' : ''}>🧹 Housekeeping</option>
            <option value="Event Materials" ${filterCategory === 'Event Materials' ? 'selected' : ''}>🎪 Event Materials</option>
            <option value="Shared Assets" ${filterCategory === 'Shared Assets' ? 'selected' : ''}>💻 Shared Assets</option>
          </select>

          <select class="filter-select" id="inv-filter-status" title="Filter by Stock Condition">
            <option value="All" ${filterStatus === 'All' ? 'selected' : ''}>📊 All Status</option>
            <option value="Low" ${filterStatus === 'Low' ? 'selected' : ''}>⚠️ Low Stock</option>
            <option value="Damaged" ${filterStatus === 'Damaged' ? 'selected' : ''}>🚨 Damaged / Poor</option>
          </select>

          <!-- Add Item Button based on roles -->
          ${(currentRole === 'super_admin' || currentRole === 'admin') ? `
            <button class="btn btn-primary" id="inv-add-item-btn">
              <i data-lucide="plus-circle"></i> Add Item
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Item Table -->
      <div class="table-responsive">
        <table class="table-premium">
          <thead>
            <tr>
              <th>Item Code</th>
              <th>Item Name</th>
              <th>Serial Number</th>
              <th>Category</th>
              <th>Type</th>
              <th>Qty Available</th>
              <th>Reorder Limit</th>
              <th>Condition</th>
              <th>Storage Location</th>
              <th>Action Logs / Edits</th>
            </tr>
          </thead>
          <tbody>
            ${filteredItems.map(item => {
              const isLow = item.quantity <= item.reorderLevel;
              const isDamaged = item.condition === 'Damaged' || item.condition === 'Poor';
              
              let conditionBadge = `<span class="badge badge-success">${item.condition}</span>`;
              if (isDamaged) conditionBadge = `<span class="badge badge-danger">${item.condition}</span>`;
              else if (item.condition === 'Fair') conditionBadge = `<span class="badge badge-warning">${item.condition}</span>`;

              return `
                <tr>
                  <td><span class="item-code-cell">${item.id}</span></td>
                  <td>
                    <div class="item-name-cell">${item.name}</div>
                    <span style="font-size: 0.75rem; color: var(--text-muted);">${item.uom} | Barcode: ${item.barcode}</span>
                  </td>
                  <td><code style="font-family: var(--font-mono); font-size: 0.8rem; background: var(--bg-tertiary); padding: 2px 6px; border-radius: 4px; border: 1px solid var(--border-color);">${item.serialNumber || 'N/A'}</code></td>
                  <td>${item.category}</td>
                  <td><span style="font-size: 0.8rem; font-weight: 500;">${item.type}</span></td>
                  <td>
                    <strong style="color: ${isLow ? 'var(--danger-color)' : 'inherit'}">${item.quantity}</strong>
                    ${isLow ? `<i data-lucide="alert-circle" style="display:inline-block; width:14px; height:14px; color:var(--danger-color); margin-left:4px; vertical-align:middle;"></i>` : ''}
                  </td>
                  <td>${item.reorderLevel}</td>
                  <td>${conditionBadge}</td>
                  <td><i data-lucide="map-pin" style="width: 12px; height: 12px; vertical-align: middle; margin-right:4px;"></i>${item.location}</td>
                  <td>
                    <div class="action-cell-buttons">
                      <!-- QR Tag View -->
                      <button class="btn btn-secondary btn-sm" onclick="window.UIObj.openQRTagModal('${item.id}')" title="Print Asset Tag">
                        <i data-lucide="qr-code" style="width:14px; height:14px;"></i>
                      </button>

                      <!-- Admin Specific actions -->
                      ${(currentRole === 'super_admin' || currentRole === 'admin') ? `
                        <button class="btn btn-secondary btn-sm" onclick="window.UIObj.openEditItemModal('${item.id}')" title="Edit Item Details">
                          <i data-lucide="edit-3" style="width:14px; height:14px;"></i>
                        </button>
                        <button class="btn btn-secondary btn-sm" onclick="window.UIObj.openTransferModal('${item.id}')" title="Transfer Stock Location">
                          <i data-lucide="move" style="width:14px; height:14px;"></i>
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="window.UIObj.openDamageLossModal('${item.id}')" title="Mark Damage or Loss">
                          <i data-lucide="frown" style="width:14px; height:14px;"></i>
                        </button>
                      ` : `
                        <span style="font-size: 0.8rem; color: var(--text-muted);">Read-Only</span>
                      `}
                    </div>
                  </td>
                </tr>
              `;
            }).join('') || `
              <tr>
                <td colspan="10" style="text-align: center; padding: 48px; color: var(--text-muted);">
                  <i data-lucide="info" style="width: 32px; height: 32px; margin-bottom: 8px;"></i>
                  <p>No inventory items match search or category criteria.</p>
                </td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    `;

    // Attaching search/filter triggers
    const searchEl = document.getElementById('inv-search');
    searchEl.addEventListener('input', (e) => {
      searchQueries.inventory = e.target.value;
      // Keep cursor at end of input
      setTimeout(() => {
        const inp = document.getElementById('inv-search');
        if (inp) {
          inp.focus();
          inp.setSelectionRange(inp.value.length, inp.value.length);
        }
      }, 0);
      this.render();
    });

    document.getElementById('inv-filter-category').addEventListener('change', (e) => {
      filterCategory = e.target.value;
      this.render();
    });

    document.getElementById('inv-filter-status').addEventListener('change', (e) => {
      filterStatus = e.target.value;
      this.render();
    });

    if (document.getElementById('inv-add-item-btn')) {
      document.getElementById('inv-add-item-btn').addEventListener('click', () => {
        this.openAddItemModal(locations);
      });
    }
  }

  // ==========================================
  // RENDER: LOCATIONS VIEW
  // ==========================================
  static renderLocations(container) {
    const locations = InventoryDB.getLocations();
    const items = InventoryDB.getItems();

    // Auto-update stock levels in locations first
    InventoryDB.recalculateLocations();

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
        <p style="color:var(--text-secondary)">Total locations mapped: <strong>${locations.length}</strong></p>
        ${(currentRole === 'super_admin' || currentRole === 'admin') ? `
          <button class="btn btn-primary" id="loc-add-btn">
            <i data-lucide="plus-circle"></i> Create Location
          </button>
        ` : ''}
      </div>

      <div class="locations-grid">
        ${locations.map(loc => {
          const capPercent = Math.min((loc.itemsCount / loc.capacity) * 100, 100);
          
          let colorClass = '';
          if (capPercent >= 90) colorClass = 'full';
          else if (capPercent >= 70) colorClass = 'warning';

          // Get items listed inside this location
          const itemsHere = items.filter(i => i.location === loc.name);

          return `
            <div class="location-card">
              <div class="location-card-header">
                <div class="location-icon">
                  <i data-lucide="box"></i>
                </div>
                <div>
                  <h3>${loc.name}</h3>
                  <span style="font-size:0.75rem; color:var(--text-muted);">${itemsHere.length} distinct item types</span>
                </div>
              </div>
              
              <div class="location-capacity-gauge">
                <div class="location-gauge-meta">
                  <span>Occupancy Gauge</span>
                  <strong>${loc.itemsCount} / ${loc.capacity} units (${capPercent.toFixed(0)}%)</strong>
                </div>
                <div class="gauge-bar-outer">
                  <div class="gauge-bar-inner ${colorClass}" style="width: ${capPercent}%"></div>
                </div>
              </div>

              <button class="location-items-list-trigger" onclick="window.UIObj.openLocationItemsDetailModal('${loc.name.replace(/'/g, "\\'")}')">
                <i data-lucide="eye" style="width:12px; height:12px;"></i> View Stored Items
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;

    if (document.getElementById('loc-add-btn')) {
      document.getElementById('loc-add-btn').addEventListener('click', () => {
        this.openAddLocationModal();
      });
    }
  }

  // ==========================================
  // RENDER: REQUESTS VIEW
  // ==========================================
  static renderRequests(container) {
    const requests = InventoryDB.getRequests();
    const items = InventoryDB.getItems();

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; flex-wrap:wrap; gap:16px;">
        <p style="color:var(--text-secondary)">Manage pending indents and material dispatches.</p>
        
        <!-- Only requesters and admins can raise requests -->
        ${(currentRole === 'requester' || currentRole === 'admin' || currentRole === 'super_admin') ? `
          <button class="btn btn-primary" id="req-raise-btn">
            <i data-lucide="plus-circle"></i> Raise New Request
          </button>
        ` : ''}
      </div>

      <!-- Requests Table -->
      <div class="table-responsive">
        <table class="table-premium">
          <thead>
            <tr>
              <th>Req ID</th>
              <th>Material Requested</th>
              <th>Qty</th>
              <th>Requested By</th>
              <th>Request Date</th>
              <th>Due Date (Returnable)</th>
              <th>Status</th>
              <th>Operation / Logs</th>
            </tr>
          </thead>
          <tbody>
            ${requests.map(req => {
              let statusBadge = '';
              if (req.status === 'Pending') statusBadge = '<span class="badge badge-warning">Pending</span>';
              else if (req.status === 'Admin Approved') statusBadge = '<span class="badge" style="background:rgba(37,99,235,0.12);color:#2563eb;font-size:0.75rem;font-weight:600;padding:4px 10px;border-radius:50px;">Admin Approved</span>';
              else if (req.status === 'Approved') statusBadge = '<span class="badge badge-info">Final Approved</span>';
              else if (req.status === 'Issued') statusBadge = '<span class="badge badge-success">Issued</span>';
              else if (req.status === 'Returned') statusBadge = '<span class="badge badge-success" style="background-color:rgba(16, 185, 129, 0.15)">Returned</span>';
              else if (req.status === 'Rejected') statusBadge = '<span class="badge badge-danger">Rejected</span>';

              // Two-level approval action logic
              let actionHtml = `<span style="font-size: 0.8rem; color: var(--text-muted);">—</span>`;

              // Level 1: Admin approves Pending requests
              if (req.status === 'Pending' && currentRole === 'admin') {
                actionHtml = `
                  <button class="btn btn-success btn-sm" onclick="window.UIObj.handleApproveRequest('${req.id}', 'Admin Approved', 'Level 1 — Admin Approval')">Approve</button>
                  <button class="btn btn-danger btn-sm" onclick="window.UIObj.handleRejectRequest('${req.id}')">Reject</button>
                `;
              // Super Admin sees Pending but cannot act on it (Admin must go first)
              } else if (req.status === 'Pending' && currentRole === 'super_admin') {
                actionHtml = `<span style="font-size:0.8rem;color:var(--text-muted);">Awaiting Admin</span>`;
              // Level 2: Super Admin gives final approval
              } else if (req.status === 'Admin Approved' && currentRole === 'super_admin') {
                actionHtml = `
                  <button class="btn btn-success btn-sm" onclick="window.UIObj.handleApproveRequest('${req.id}', 'Approved', 'Level 2 — Super Admin Final Approval')">Final Approve</button>
                  <button class="btn btn-danger btn-sm" onclick="window.UIObj.handleRejectRequest('${req.id}')">Reject</button>
                `;
              } else if (req.status === 'Admin Approved' && currentRole === 'admin') {
                actionHtml = `<span style="font-size:0.8rem;color:var(--text-muted);">Awaiting Super Admin</span>`;
              // Issue stock after both approvals
              } else if (req.status === 'Approved' && (currentRole === 'admin' || currentRole === 'super_admin')) {
                actionHtml = `
                  <button class="btn btn-primary btn-sm" onclick="window.UIObj.handleIssueRequest('${req.id}')">
                    <i data-lucide="send" style="width:12px; height:12px; margin-right:4px;"></i>Issue Stock
                  </button>
                `;
              // Receive return after stock is issued
              } else if (req.status === 'Issued' && (currentRole === 'admin' || currentRole === 'super_admin')) {
                const targetItem = items.find(i => i.id === req.itemId);
                if (targetItem && (targetItem.type === 'Reusable' || targetItem.type === 'Fixed Asset')) {
                  actionHtml = `
                    <button class="btn btn-warning btn-sm" onclick="window.UIObj.handleReturnRequest('${req.id}')">
                      <i data-lucide="rotate-ccw" style="width:12px; height:12px; margin-right:4px;"></i>Receive Return
                    </button>
                  `;
                } else {
                  actionHtml = `<span style="font-size:0.8rem; color:var(--text-muted);">Consumable Out</span>`;
                }
              }

              return `
                <tr>
                  <td><span class="item-code-cell">${req.id}</span></td>
                  <td>
                    <div class="item-name-cell">${req.itemName}</div>
                    <span style="font-size: 0.75rem; color: var(--text-muted);">Code: ${req.itemId}</span>
                  </td>
                  <td><strong>${req.quantity}</strong></td>
                  <td>
                    <div style="font-weight: 500;">${req.requestedBy}</div>
                  </td>
                  <td>${req.requestDate}</td>
                  <td>${req.dueDate ? `<code>${req.dueDate}</code>` : 'N/A'}</td>
                  <td>${statusBadge}</td>
                  <td>
                    <div class="action-cell-buttons">
                      ${actionHtml}
                    </div>
                  </td>
                </tr>
              `;
            }).join('') || `
              <tr>
                <td colspan="8" style="text-align: center; padding: 48px; color: var(--text-muted);">
                  <i data-lucide="inbox" style="width: 32px; height: 32px; margin-bottom: 8px;"></i>
                  <p>No material requests logged.</p>
                </td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    `;

    if (document.getElementById('req-raise-btn')) {
      document.getElementById('req-raise-btn').addEventListener('click', () => {
        this.openRaiseRequestModal(items);
      });
    }
  }



  // ==========================================
  // RENDER: AUDIT LOGS VIEW
  // ==========================================
  static renderLogs(container) {
    const logs = InventoryDB.getLogs();

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; flex-wrap:wrap; gap:16px;">
        <p style="color:var(--text-secondary)">Immutable system operations logbook.</p>
        
        <div style="display:flex; gap:12px;">
          <button class="btn btn-secondary" id="db-export-btn">
            <i data-lucide="download-cloud"></i> Export Backup
          </button>
          
          ${currentRole === 'super_admin' ? `
            <button class="btn btn-secondary" id="db-import-trigger-btn">
              <i data-lucide="upload-cloud"></i> Import Backup
            </button>
            <input type="file" id="db-import-file" style="display:none" accept=".json">
            
            <button class="btn btn-danger" id="db-reset-btn">
              <i data-lucide="refresh-cw"></i> Reset Factory Data
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Timeline audit list -->
      <div class="timeline">
        ${logs.map(log => `
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <div class="timeline-meta">
                <span class="timeline-user">👤 ${log.user} (${ROLE_DETAILS[log.role]?.name || log.role})</span>
                <span>📅 ${new Date(log.timestamp).toLocaleString()}</span>
              </div>
              <div class="timeline-action">${log.action}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Export Backup
    document.getElementById('db-export-btn').addEventListener('click', () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(InventoryDB.exportBackup());
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `college_inventory_backup_${new Date().toISOString().split('T')[0]}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      this.showToast("Database backup package generated successfully.", "success");
    });

    // Reset Factory
    const resetBtn = document.getElementById('db-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.openConfirm(
          "Factory Reset Database",
          "CRITICAL WARNING: This will delete all customized stock logs, item additions, and status changes, reverting the database to the baseline seed data. Proceed?",
          () => {
            const userObj = this.getActiveUser();
            InventoryDB.resetDatabase(userObj.name, userObj.role);
            this.showToast("Database restored to seed baseline successfully.", "warning");
            this.render();
          }
        );
      });
    }

    // Import Backup file handling
    const importTrigger = document.getElementById('db-import-trigger-btn');
    const fileInput = document.getElementById('db-import-file');
    if (importTrigger && fileInput) {
      importTrigger.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (evt) => {
          const content = evt.target.result;
          const userObj = this.getActiveUser();
          const success = InventoryDB.importBackup(content, userObj.name, userObj.role);
          if (success) {
            this.showToast("Database restore package applied successfully.", "success");
            this.render();
          } else {
            this.showToast("Corrupted or invalid database backup file format.", "danger");
          }
        };
        reader.readAsText(file);
      });
    }
  }

  // ==========================================
  // SUB-MODALS & DIALOGS
  // ==========================================
  
  // 1. ADD ITEM MODAL
  static openAddItemModal(locations) {
    const bodyHtml = `
      <form id="add-item-form">
        <div class="form-group-grid">
          <div class="form-group">
            <label for="item-id">Item Code *</label>
            <input type="text" class="form-control" id="item-id" placeholder="e.g. ST-PAP-015" required>
          </div>
          <div class="form-group">
            <label for="item-name">Item Name *</label>
            <input type="text" class="form-control" id="item-name" placeholder="e.g. A4 Paper Premium" required>
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="item-serial">Serial Number *</label>
            <input type="text" class="form-control" id="item-serial" placeholder="e.g. SN-MARK-9481" required>
          </div>
          <div class="form-group">
            <label for="item-desc">Description</label>
            <input type="text" class="form-control" id="item-desc" placeholder="Details about brand, box size etc.">
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="item-category">Category *</label>
            <select class="form-control" id="item-category" required>
              <option value="Stationery">✏️ Stationery</option>
              <option value="Sports">⚽ Sports</option>
              <option value="Canteen">🍔 Canteen</option>
              <option value="Housekeeping">🧹 Housekeeping</option>
              <option value="Event Materials">🎪 Event Materials</option>
              <option value="Shared Assets">💻 Shared Assets</option>
            </select>
          </div>
          <div class="form-group">
            <label for="item-type">Classification Type *</label>
            <select class="form-control" id="item-type" required>
              <option value="Consumable">Consumable (Single-use)</option>
              <option value="Reusable">Reusable (Borrow/Return)</option>
              <option value="Perishable">Perishable (Food/Expiry)</option>
              <option value="Fixed Asset">Fixed Asset (High Value)</option>
            </select>
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="item-qty">Quantity Available *</label>
            <input type="number" class="form-control" id="item-qty" min="0" value="10" required>
          </div>
          <div class="form-group">
            <label for="item-reorder">Reorder Threshold *</label>
            <input type="number" class="form-control" id="item-reorder" min="0" value="5" required>
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="item-uom">Unit of Measure (UOM) *</label>
            <input type="text" class="form-control" id="item-uom" placeholder="e.g. Box, Pack, Piece" value="Piece" required>
          </div>
          <div class="form-group">
            <label for="item-condition">Current Condition *</label>
            <select class="form-control" id="item-condition" required>
              <option value="New">New</option>
              <option value="Excellent">Excellent</option>
              <option value="Good" selected>Good</option>
              <option value="Fair">Fair</option>
              <option value="Damaged">Damaged</option>
            </select>
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="item-location">Storage Location *</label>
            <select class="form-control" id="item-location" required>
              ${locations.map(l => `<option value="${l.name}">${l.name}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label for="item-vendor">Vendor Details</label>
            <input type="text" class="form-control" id="item-vendor" placeholder="e.g. Raj & Co. Stationery">
          </div>
        </div>

        <div class="form-group-grid" id="expiry-date-row" style="display:none">
          <div class="form-group">
            <label for="item-expiry">Expiry Date (For Perishables)</label>
            <input type="date" class="form-control" id="item-expiry">
          </div>
          <div class="form-group">
            <label for="item-barcode">Barcode ID *</label>
            <input type="text" class="form-control" id="item-barcode" placeholder="e.g. BARCODE-015" required>
          </div>
        </div>
        
        <div class="form-group" id="barcode-fallback-row">
          <label for="item-barcode-single">Barcode ID *</label>
          <input type="text" class="form-control" id="item-barcode-single" placeholder="e.g. BARCODE-015" required>
        </div>
      </form>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-primary" id="add-item-submit-btn">Save Item</button>
    `;

    this.openModal("Create Item Master", bodyHtml, footerHtml);

    // Watch category to show expiry row automatically
    const categorySelector = document.getElementById('item-category');
    const typeSelector = document.getElementById('item-type');
    const expiryRow = document.getElementById('expiry-date-row');
    const singleBarcodeRow = document.getElementById('barcode-fallback-row');
    const inputBarcodeSingle = document.getElementById('item-barcode-single');
    const inputBarcodeDouble = document.getElementById('item-barcode');

    const toggleExpiry = () => {
      if (categorySelector.value === 'Canteen' || typeSelector.value === 'Perishable') {
        expiryRow.style.display = 'grid';
        singleBarcodeRow.style.display = 'none';
        inputBarcodeSingle.required = false;
        inputBarcodeDouble.required = true;
      } else {
        expiryRow.style.display = 'none';
        singleBarcodeRow.style.display = 'block';
        inputBarcodeSingle.required = true;
        inputBarcodeDouble.required = false;
      }
    };

    categorySelector.addEventListener('change', toggleExpiry);
    typeSelector.addEventListener('change', toggleExpiry);

    // Form submit listener
    document.getElementById('add-item-submit-btn').addEventListener('click', () => {
      const form = document.getElementById('add-item-form');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Check duplicate code
      const codeVal = document.getElementById('item-id').value.trim();
      const existingItems = InventoryDB.getItems();
      if (existingItems.find(i => i.id.toLowerCase() === codeVal.toLowerCase())) {
        this.openAlert("Duplicate Item Code", "CRITICAL ERROR: The specified Item Code already exists in the Catalog master list.");
        return;
      }

      const showExp = expiryRow.style.display === 'grid';
      const barcodeValue = showExp ? inputBarcodeDouble.value.trim() : inputBarcodeSingle.value.trim();

      const newItem = {
        id: codeVal,
        name: document.getElementById('item-name').value.trim(),
        serialNumber: document.getElementById('item-serial').value.trim(),
        description: document.getElementById('item-desc').value.trim(),
        category: categorySelector.value,
        type: typeSelector.value,
        quantity: parseInt(document.getElementById('item-qty').value),
        reorderLevel: parseInt(document.getElementById('item-reorder').value),
        uom: document.getElementById('item-uom').value.trim(),
        condition: document.getElementById('item-condition').value,
        location: document.getElementById('item-location').value,
        vendor: document.getElementById('item-vendor').value.trim(),
        expiryDate: showExp ? document.getElementById('item-expiry').value : null,
        barcode: barcodeValue
      };

      const userObj = this.getActiveUser();
      InventoryDB.addItem(newItem, userObj.name, userObj.role);
      this.closeModal();
      this.render();
      this.showToast(`Saved catalog item "${newItem.name}" successfully.`, "success");
    });
  }

  // 2. EDIT ITEM MODAL
  static openEditItemModal(itemId) {
    const items = InventoryDB.getItems();
    const locations = InventoryDB.getLocations();
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const bodyHtml = `
      <form id="edit-item-form">
        <div class="form-group-grid">
          <div class="form-group">
            <label for="edit-id">Item Code (Read-Only)</label>
            <input type="text" class="form-control" id="edit-id" value="${item.id}" readonly style="background-color: var(--bg-tertiary);">
          </div>
          <div class="form-group">
            <label for="edit-name">Item Name *</label>
            <input type="text" class="form-control" id="edit-name" value="${item.name}" required>
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="edit-serial">Serial Number *</label>
            <input type="text" class="form-control" id="edit-serial" value="${item.serialNumber || ''}" required>
          </div>
          <div class="form-group">
            <label for="edit-desc">Description</label>
            <input type="text" class="form-control" id="edit-desc" value="${item.description || ''}">
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="edit-category">Category *</label>
            <select class="form-control" id="edit-category" required>
              <option value="Stationery" ${item.category === 'Stationery' ? 'selected' : ''}>✏️ Stationery</option>
              <option value="Sports" ${item.category === 'Sports' ? 'selected' : ''}>⚽ Sports</option>
              <option value="Canteen" ${item.category === 'Canteen' ? 'selected' : ''}>🍔 Canteen</option>
              <option value="Housekeeping" ${item.category === 'Housekeeping' ? 'selected' : ''}>🧹 Housekeeping</option>
              <option value="Event Materials" ${item.category === 'Event Materials' ? 'selected' : ''}>🎪 Event Materials</option>
              <option value="Shared Assets" ${item.category === 'Shared Assets' ? 'selected' : ''}>💻 Shared Assets</option>
            </select>
          </div>
          <div class="form-group">
            <label for="edit-type">Classification Type *</label>
            <select class="form-control" id="edit-type" required>
              <option value="Consumable" ${item.type === 'Consumable' ? 'selected' : ''}>Consumable (Single-use)</option>
              <option value="Reusable" ${item.type === 'Reusable' ? 'selected' : ''}>Reusable (Borrow/Return)</option>
              <option value="Perishable" ${item.type === 'Perishable' ? 'selected' : ''}>Perishable (Food/Expiry)</option>
              <option value="Fixed Asset" ${item.type === 'Fixed Asset' ? 'selected' : ''}>Fixed Asset (High Value)</option>
            </select>
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="edit-qty">Quantity Available *</label>
            <input type="number" class="form-control" id="edit-qty" min="0" value="${item.quantity}" required>
          </div>
          <div class="form-group">
            <label for="edit-reorder">Reorder Threshold *</label>
            <input type="number" class="form-control" id="edit-reorder" min="0" value="${item.reorderLevel}" required>
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="edit-uom">Unit of Measure (UOM) *</label>
            <input type="text" class="form-control" id="edit-uom" value="${item.uom}" required>
          </div>
          <div class="form-group">
            <label for="edit-condition">Current Condition *</label>
            <select class="form-control" id="edit-condition" required>
              <option value="New" ${item.condition === 'New' ? 'selected' : ''}>New</option>
              <option value="Excellent" ${item.condition === 'Excellent' ? 'selected' : ''}>Excellent</option>
              <option value="Good" ${item.condition === 'Good' ? 'selected' : ''}>Good</option>
              <option value="Fair" ${item.condition === 'Fair' ? 'selected' : ''}>Fair</option>
              <option value="Damaged" ${item.condition === 'Damaged' ? 'selected' : ''}>Damaged</option>
            </select>
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="edit-location">Storage Location *</label>
            <select class="form-control" id="edit-location" required>
              ${locations.map(l => `<option value="${l.name}" ${item.location === l.name ? 'selected' : ''}>${l.name}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label for="edit-vendor">Vendor Details</label>
            <input type="text" class="form-control" id="edit-vendor" value="${item.vendor || ''}">
          </div>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="edit-expiry">Expiry Date (For Perishables)</label>
            <input type="date" class="form-control" id="edit-expiry" value="${item.expiryDate || ''}">
          </div>
          <div class="form-group">
            <label for="edit-barcode">Barcode ID *</label>
            <input type="text" class="form-control" id="edit-barcode" value="${item.barcode}" required>
          </div>
        </div>
      </form>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-primary" id="edit-item-submit-btn">Update Details</button>
    `;

    this.openModal(`Modify: ${item.name}`, bodyHtml, footerHtml);

    document.getElementById('edit-item-submit-btn').addEventListener('click', () => {
      const form = document.getElementById('edit-item-form');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const updatedItem = {
        id: item.id,
        name: document.getElementById('edit-name').value.trim(),
        serialNumber: document.getElementById('edit-serial').value.trim(),
        description: document.getElementById('edit-desc').value.trim(),
        category: document.getElementById('edit-category').value,
        type: document.getElementById('edit-type').value,
        quantity: parseInt(document.getElementById('edit-qty').value),
        reorderLevel: parseInt(document.getElementById('edit-reorder').value),
        uom: document.getElementById('edit-uom').value.trim(),
        condition: document.getElementById('edit-condition').value,
        location: document.getElementById('edit-location').value,
        vendor: document.getElementById('edit-vendor').value.trim(),
        expiryDate: document.getElementById('edit-expiry').value || null,
        barcode: document.getElementById('edit-barcode').value.trim()
      };

      const userObj = this.getActiveUser();
      InventoryDB.updateItem(updatedItem, userObj.name, userObj.role);
      this.closeModal();
      this.render();
      this.showToast(`Updated details for "${updatedItem.name}".`, "success");
    });
  }

  // 3. TRANSFER STOCK MODAL
  static openTransferModal(itemId) {
    const items = InventoryDB.getItems();
    const locations = InventoryDB.getLocations();
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const bodyHtml = `
      <form id="transfer-stock-form">
        <div style="background-color: var(--bg-tertiary); padding: 14px; border-radius: var(--border-radius-md); margin-bottom: 20px;">
          <p style="font-size:0.9rem; margin-bottom:4px;"><strong>Material:</strong> ${item.name} (${item.id})</p>
          <p style="font-size:0.9rem; margin-bottom:4px;"><strong>Current Location:</strong> ${item.location}</p>
          <p style="font-size:0.9rem;"><strong>Stock Available:</strong> ${item.quantity} ${item.uom}</p>
        </div>

        <div class="form-group">
          <label for="transfer-qty">Quantity to Relocate</label>
          <input type="number" class="form-control" id="transfer-qty" min="1" max="${item.quantity}" value="${item.quantity}" required>
        </div>

        <div class="form-group">
          <label for="transfer-target">Target Location</label>
          <select class="form-control" id="transfer-target" required>
            ${locations.filter(l => l.name !== item.location).map(l => `<option value="${l.name}">${l.name}</option>`).join('')}
          </select>
        </div>
      </form>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-primary" id="transfer-stock-submit-btn">Transfer Stock</button>
    `;

    this.openModal(`Relocate Stock: ${item.name}`, bodyHtml, footerHtml);

    document.getElementById('transfer-stock-submit-btn').addEventListener('click', () => {
      const qtyInput = document.getElementById('transfer-qty');
      const targetInput = document.getElementById('transfer-target');

      const qty = parseInt(qtyInput.value);
      if (isNaN(qty) || qty < 1 || qty > item.quantity) {
        this.openAlert("Invalid Relocation Quantity", "Please specify a valid stock transfer quantity between 1 and the total available storage amount.");
        return;
      }

      const target = targetInput.value;
      const userObj = this.getActiveUser();
      
      InventoryDB.transferStock(item.id, qty, target, userObj.name, userObj.role);
      this.closeModal();
      this.render();
      this.showToast(`Relocated ${qty} units to ${target} successfully.`, "success");
    });
  }

  // 4. MARK DAMAGE/LOSS MODAL
  static openDamageLossModal(itemId) {
    const items = InventoryDB.getItems();
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const bodyHtml = `
      <form id="damage-loss-form">
        <div style="background-color: var(--bg-tertiary); padding: 14px; border-radius: var(--border-radius-md); margin-bottom: 20px;">
          <p style="font-size:0.9rem; margin-bottom:4px;"><strong>Asset Name:</strong> ${item.name}</p>
          <p style="font-size:0.9rem;"><strong>In Storage:</strong> ${item.quantity} ${item.uom}</p>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="dmg-qty">Quantity Affected</label>
            <input type="number" class="form-control" id="dmg-qty" min="1" max="${item.quantity}" value="1" required>
          </div>
          <div class="form-group">
            <label for="dmg-type">Log Event Classification</label>
            <select class="form-control" id="dmg-type" required>
              <option value="damaged">Damaged Asset</option>
              <option value="lost">Lost Item</option>
              <option value="retired">Retire / Scrap Asset</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="dmg-comments">Incident / Damage Remarks *</label>
          <textarea class="form-control" id="dmg-comments" placeholder="Describe how/when item was damaged, audit details, or scrap records." required rows="3"></textarea>
        </div>
      </form>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-danger" id="dmg-submit-btn">File Damage Log</button>
    `;

    this.openModal(`Log Condition Out: ${item.name}`, bodyHtml, footerHtml);

    document.getElementById('dmg-submit-btn').addEventListener('click', () => {
      const form = document.getElementById('damage-loss-form');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const qty = parseInt(document.getElementById('dmg-qty').value);
      const type = document.getElementById('dmg-type').value;
      const comments = document.getElementById('dmg-comments').value.trim();

      const userObj = this.getActiveUser();
      InventoryDB.recordDamageLoss(item.id, qty, type, comments, userObj.name, userObj.role);
      this.closeModal();
      this.render();
      this.showToast(`Logged ${qty} item(s) as ${type} successfully.`, "warning");
    });
  }

  // 5. ASSET QR TAG MODAL
  static openQRTagModal(itemId) {
    const items = InventoryDB.getItems();
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const bodyHtml = `
      <div class="asset-tag-wrapper">
        <div class="asset-tag-container" id="printable-asset-tag">
          <div class="asset-tag-header">
            <h4>Transcend Institutions</h4>
            <p>Central Inventory Asset Tag</p>
          </div>
          <div class="asset-tag-body">
            <div class="mock-qr-barcode-display">
              <div class="mock-qr-barcode-display-right-corner"></div>
            </div>
            <div class="asset-tag-barcode-string">${item.barcode}</div>
            
            <div class="asset-tag-details">
              <div class="asset-tag-detail-row">
                <span><strong>ITEM CODE:</strong></span>
                <span>${item.id}</span>
              </div>
              <div class="asset-tag-detail-row">
                <span><strong>NAME:</strong></span>
                <span>${item.name.substring(0, 20)}${item.name.length > 20 ? '...' : ''}</span>
              </div>
              <div class="asset-tag-detail-row">
                <span><strong>CAT/TYPE:</strong></span>
                <span>${item.category} / ${item.type}</span>
              </div>
              <div class="asset-tag-detail-row">
                <span><strong>LOCATION:</strong></span>
                <span>${item.location}</span>
              </div>
            </div>
          </div>
        </div>
        <p style="font-size:0.8rem; color:var(--text-secondary); text-align:center; max-width:280px;">
          This tag can be printed and affixed to shelves or physical asset crates. Use the simulator scanner to verify.
        </p>
      </div>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Close</button>
      <button class="btn btn-primary" onclick="window.print()">
        <i data-lucide="printer" style="width:14px; height:14px; margin-right:4px;"></i>Print Tag
      </button>
    `;

    this.openModal("Asset barcode/QR Tag", bodyHtml, footerHtml);
  }

  // 6. LOCATION ITEMS DETAIL VIEW MODAL
  static openLocationItemsDetailModal(locationName) {
    const items = InventoryDB.getItems();
    const itemsHere = items.filter(i => i.location === locationName);

    const bodyHtml = `
      <div style="margin-bottom:16px;">
        <h4 style="font-size:1rem; margin-bottom:4px;">Storage Point: ${locationName}</h4>
        <p style="font-size:0.85rem; color:var(--text-muted)">Total items registered here: ${itemsHere.length}</p>
      </div>
      
      <div class="table-responsive">
        <table class="table-premium" style="font-size:0.85rem;">
          <thead>
            <tr>
              <th>Item Code</th>
              <th>Item Name</th>
              <th>Qty Available</th>
              <th>Classification</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHere.map(item => `
              <tr>
                <td><span class="item-code-cell">${item.id}</span></td>
                <td><strong>${item.name}</strong></td>
                <td>${item.quantity} ${item.uom}s</td>
                <td><span class="badge badge-info">${item.type}</span></td>
              </tr>
            `).join('') || `
              <tr>
                <td colspan="4" style="text-align:center; padding:24px; color:var(--text-muted);">No items currently physically cataloged at this location.</td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    `;

    this.openModal(`Location Audit details`, bodyHtml, `<button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Close</button>`);
  }

  // 7. CREATE LOCATION MODAL
  static openAddLocationModal() {
    const bodyHtml = `
      <form id="add-location-form">
        <div class="form-group">
          <label for="loc-name">Storage Location Designation *</label>
          <input type="text" class="form-control" id="loc-name" placeholder="e.g. Room 105, Shelf D" required>
        </div>
        <div class="form-group">
          <label for="loc-capacity">Maximum Capacity Units *</label>
          <input type="number" class="form-control" id="loc-capacity" min="1" value="100" required>
        </div>
      </form>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-primary" id="loc-submit-btn">Save Location</button>
    `;

    this.openModal("Create Storage Location", bodyHtml, footerHtml);

    document.getElementById('loc-submit-btn').addEventListener('click', () => {
      const form = document.getElementById('add-location-form');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const name = document.getElementById('loc-name').value.trim();
      const cap = parseInt(document.getElementById('loc-capacity').value);

      const userObj = this.getActiveUser();
      try {
        InventoryDB.addLocation(name, cap, userObj.name, userObj.role);
        this.closeModal();
        this.render();
        this.showToast(`Registered new storage facility: ${name}.`, "success");
      } catch (err) {
        this.openAlert("Validation Failed", err.message);
      }
    });
  }

  // 8. RAISE REQUEST MODAL
  static openRaiseRequestModal(items) {
    const bodyHtml = `
      <form id="raise-request-form">
        <div class="form-group">
          <label for="req-item">Select Material / Stock Asset *</label>
          <select class="form-control" id="req-item" required>
            <option value="">-- Choose Item from Master --</option>
            ${items.map(i => `<option value="${i.id}" data-type="${i.type}">${i.name} [Available: ${i.quantity} ${i.uom}]</option>`).join('')}
          </select>
        </div>

        <div class="form-group-grid">
          <div class="form-group">
            <label for="req-qty">Quantity Needed *</label>
            <input type="number" class="form-control" id="req-qty" min="1" value="1" required>
          </div>
          
          <div class="form-group" id="req-due-group" style="display:none">
            <label for="req-due">Due Date for Return (Reusables) *</label>
            <input type="date" class="form-control" id="req-due">
          </div>
        </div>
      </form>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-primary" id="req-submit-btn">Submit Request</button>
    `;

    this.openModal("Raise Storage Requisition", bodyHtml, footerHtml);

    // Watch item selection to show due date for Reusables
    const itemSelect = document.getElementById('req-item');
    const dueGroup = document.getElementById('req-due-group');
    const dueInput = document.getElementById('req-due');

    itemSelect.addEventListener('change', () => {
      const selectedOption = itemSelect.options[itemSelect.selectedIndex];
      const type = selectedOption.getAttribute('data-type');
      
      if (type === 'Reusable' || type === 'Fixed Asset') {
        dueGroup.style.display = 'block';
        dueInput.required = true;
      } else {
        dueGroup.style.display = 'none';
        dueInput.required = false;
      }
    });

    document.getElementById('req-submit-btn').addEventListener('click', () => {
      const form = document.getElementById('raise-request-form');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const itemId = itemSelect.value;
      const selectedOption = itemSelect.options[itemSelect.selectedIndex];
      const name = selectedOption.text.split('[')[0].trim();
      const qty = parseInt(document.getElementById('req-qty').value);
      const dueDate = dueGroup.style.display === 'block' ? dueInput.value : null;

      const userObj = this.getActiveUser();

      const newRequest = {
        id: `REQ-${Math.floor(1000 + Math.random() * 9000)}`,
        itemId,
        itemName: name,
        quantity: qty,
        requestedBy: `${userObj.name} (${userObj.label})`,
        role: userObj.role,
        status: "Pending",
        requestDate: new Date().toISOString().split('T')[0],
        dueDate: dueDate,
        issueDate: null,
        returnDate: null,
        approverComments: ""
      };

      InventoryDB.addRequest(newRequest, userObj.name, userObj.role);
      this.closeModal();
      this.render();
      this.showToast(`Request submitted for ${qty}x ${name}. Pending approval.`, "success");
    });
  }

  // 9. BARCODE SCANNER SIMULATION MODAL
  static openScanSimulatorModal() {
    const items = InventoryDB.getItems();
    const requests = InventoryDB.getRequests();

    const bodyHtml = `
      <div class="barcode-scanner-simulator">
        <div class="scanner-viewfinder">
          <div class="scanner-laser-line"></div>
          <div class="scanner-viewfinder-overlay">
            <p>SIMULATOR VIEWPORT ACTIVE</p>
          </div>
        </div>

        <div class="form-group" style="width:100%">
          <label for="scan-selection">Choose Asset Tag / Barcode to Align Camera</label>
          <select class="form-control" id="scan-selection">
            <option value="">-- Align Asset Barcode --</option>
            <optgroup label="Catalog Item Asset Tags">
              ${items.map(i => `<option value="ITEM:${i.id}">${i.barcode} - ${i.name}</option>`).join('')}
            </optgroup>
            <optgroup label="Requests Dispatch Tags">
              ${requests.filter(r => r.status === 'Approved' || r.status === 'Issued').map(r => `
                <option value="REQ:${r.id}">${r.id} - ${r.itemName} (${r.status})</option>
              `).join('')}
            </optgroup>
          </select>
        </div>
      </div>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Close</button>
      <button class="btn btn-primary" id="scan-simulate-btn" disabled>Scan Tag</button>
    `;

    this.openModal("Simulate Barcode / QR Scan", bodyHtml, footerHtml);

    const selectionEl = document.getElementById('scan-selection');
    const scanBtn = document.getElementById('scan-simulate-btn');

    selectionEl.addEventListener('change', () => {
      scanBtn.disabled = !selectionEl.value;
    });

    scanBtn.addEventListener('click', () => {
      const scanVal = selectionEl.value;
      if (!scanVal) return;

      // Synthesize beep sound via Web Audio API
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.value = 1200; // high beep frequency
        gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.15); // beep duration 150ms
      } catch (e) {
        console.warn("Web audio beep failed: ", e);
      }

      this.closeModal();

      const [type, code] = scanVal.split(':');
      if (type === 'ITEM') {
        currentTab = 'inventory';
        searchQueries.inventory = code;
        this.render();
        this.showToast(`Scan Successful: Item code "${code}" details loaded.`, "success");
      } else if (type === 'REQ') {
        currentTab = 'requests';
        this.render();
        this.showToast(`Scan Successful: Request "${code}" loaded. Ready for Store operation.`, "success");
        
        // Trigger specific action immediately depending on current request status
        const reqs = InventoryDB.getRequests();
        const activeReq = reqs.find(r => r.id === code);
        if (activeReq) {
          if (activeReq.status === 'Approved' && (currentRole === 'admin' || currentRole === 'super_admin')) {
            setTimeout(() => this.handleIssueRequest(code), 300);
          } else if (activeReq.status === 'Issued' && (currentRole === 'admin' || currentRole === 'super_admin')) {
            setTimeout(() => this.handleReturnRequest(code), 300);
          }
        }
      }
    });
  }

  // --- REQUEST TRANSACTIONS STATE ACTIONS ---
  
  static handleApproveRequest(reqId, targetStatus, levelLabel) {
    const requests = InventoryDB.getRequests();
    const req = requests.find(r => r.id === reqId);
    if (!req) return;

    const isLevel2 = targetStatus === 'Approved';
    const modalTitle = levelLabel || 'Approve Request';
    const btnLabel = isLevel2 ? 'Final Approve' : 'Approve';

    const bodyHtml = `
      <form id="approve-request-form">
        <div style="background-color: var(--bg-tertiary); padding: 14px; border-radius: var(--border-radius-md); margin-bottom: 20px;">
          <p style="font-size:0.9rem; margin-bottom:4px;"><strong>Item:</strong> ${req.itemName}</p>
          <p style="font-size:0.9rem; margin-bottom:4px;"><strong>Requested Qty:</strong> ${req.quantity}</p>
          <p style="font-size:0.9rem; margin-bottom:${isLevel2 ? '10px' : '0'};"><strong>Requested By:</strong> ${req.requestedBy}</p>
          ${isLevel2 ? `<p style="font-size:0.85rem; margin-top:10px; padding: 8px 10px; background:rgba(37,99,235,0.08); border-left:3px solid #2563eb; border-radius:4px;"><i data-lucide="message-square" style="width:12px;height:12px;vertical-align:middle;margin-right:4px;"></i><strong>Admin comments:</strong> ${req.approverComments || 'No comments provided'}</p>` : ''}
        </div>

        <div class="form-group">
          <label for="approve-comments">${isLevel2 ? 'Super Admin' : 'Admin'} Remarks *</label>
          <textarea class="form-control" id="approve-comments" placeholder="${isLevel2 ? 'Provide final approval notes or conditions.' : 'Specify approval reasoning or conditions.'}" required></textarea>
        </div>
      </form>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-success" id="approve-submit-btn">${btnLabel}</button>
    `;

    this.openModal(modalTitle, bodyHtml, footerHtml);

    document.getElementById('approve-submit-btn').addEventListener('click', () => {
      const commEl = document.getElementById('approve-comments');
      if (!commEl.value.trim()) {
        commEl.reportValidity();
        return;
      }
      
      const userObj = this.getActiveUser();
      InventoryDB.updateRequestStatus(reqId, targetStatus, commEl.value.trim(), userObj.name, userObj.role);
      this.closeModal();
      this.render();
      const msg = isLevel2
        ? `Request ${reqId} has been Final Approved — ready to issue stock.`
        : `Request ${reqId} approved by Admin. Awaiting Super Admin sign-off.`;
      this.showToast(msg, 'success');
    });
  }

  static handleRejectRequest(reqId) {
    const requests = InventoryDB.getRequests();
    const req = requests.find(r => r.id === reqId);
    if (!req) return;

    const bodyHtml = `
      <form id="reject-request-form">
        <div class="form-group">
          <label for="reject-comments">Rejection Reason *</label>
          <textarea class="form-control" id="reject-comments" placeholder="Please specify why this requisition was rejected." required></textarea>
        </div>
      </form>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-danger" id="reject-submit-btn">Confirm Reject</button>
    `;

    this.openModal(`Reject request ${reqId}`, bodyHtml, footerHtml);

    document.getElementById('reject-submit-btn').addEventListener('click', () => {
      const commEl = document.getElementById('reject-comments');
      if (!commEl.value.trim()) {
        commEl.reportValidity();
        return;
      }

      const userObj = this.getActiveUser();
      InventoryDB.updateRequestStatus(reqId, 'Rejected', commEl.value.trim(), userObj.name, userObj.role);
      this.closeModal();
      this.render();
      this.showToast(`Request ${reqId} was Rejected.`, "danger");
    });
  }

  static handleIssueRequest(reqId) {
    const requests = InventoryDB.getRequests();
    const req = requests.find(r => r.id === reqId);
    if (!req) return;

    // Verify stock availability
    const items = InventoryDB.getItems();
    const item = items.find(i => i.id === req.itemId);
    const available = item ? item.quantity : 0;

    if (available < req.quantity) {
      this.openAlert(
        "Insufficient Stock",
        `CRITICAL ERROR: Cannot dispatch stock. Only ${available} units are available for item "${req.itemName}", but ${req.quantity} units were requested. Please restock or adjust the request.`
      );
      return;
    }

    this.openConfirm(
      "Confirm Material Dispatch",
      `Are you sure you want to dispatch this inventory? This will deduct ${req.quantity} units of "${req.itemName}" from storage location "${item.location}".`,
      () => {
        const userObj = this.getActiveUser();
        try {
          InventoryDB.updateRequestStatus(reqId, 'Issued', req.approverComments, userObj.name, userObj.role);
          this.render();
          this.showToast(`Dispatched item ${req.itemName} (REQ ${reqId}) successfully.`, "success");
        } catch (err) {
          this.openAlert("Dispatch Failed", err.message);
        }
      }
    );
  }

  static handleReturnRequest(reqId) {
    const requests = InventoryDB.getRequests();
    const req = requests.find(r => r.id === reqId);
    if (!req) return;

    const bodyHtml = `
      <form id="return-request-form">
        <div style="background-color: var(--bg-tertiary); padding: 14px; border-radius: var(--border-radius-md); margin-bottom: 20px;">
          <p style="font-size:0.9rem; margin-bottom:4px;"><strong>Material:</strong> ${req.itemName}</p>
          <p style="font-size:0.9rem; margin-bottom:4px;"><strong>Issued Qty:</strong> ${req.quantity}</p>
          <p style="font-size:0.9rem;"><strong>Issued To:</strong> ${req.requestedBy}</p>
        </div>

        <div class="form-group">
          <label for="return-condition">Return Condition Assessment</label>
          <select class="form-control" id="return-condition" required>
            <option value="Excellent">Excellent</option>
            <option value="Good" selected>Good</option>
            <option value="Fair">Fair (Minor Wear)</option>
            <option value="Damaged">Damaged / Requires Repair</option>
          </select>
        </div>

        <div class="form-group">
          <label for="return-comments">Return Remarks</label>
          <input type="text" class="form-control" id="return-comments" placeholder="No issues, returned on time etc.">
        </div>
      </form>
    `;

    const footerHtml = `
      <button class="btn btn-secondary" onclick="window.UIObj.closeModal()">Cancel</button>
      <button class="btn btn-warning" id="return-submit-btn">Receive Return</button>
    `;

    this.openModal(`Return Intake: ${reqId}`, bodyHtml, footerHtml);

    document.getElementById('return-submit-btn').addEventListener('click', () => {
      const condition = document.getElementById('return-condition').value;
      const remarks = document.getElementById('return-comments').value.trim() || 'Returned';
      
      const userObj = this.getActiveUser();
      
      // Update request status
      InventoryDB.updateRequestStatus(reqId, 'Returned', `${remarks} [Condition: ${condition}]`, userObj.name, userObj.role);
      
      // Update item condition in DB if returned damaged
      if (condition === 'Damaged') {
        const items = InventoryDB.getItems();
        const item = items.find(i => i.id === req.itemId);
        if (item) {
          item.condition = 'Damaged';
          InventoryDB.saveItems(items);
          InventoryDB.addLog(userObj.name, userObj.role, `Asset ${item.name} (${item.id}) returned damaged from Request ${reqId}.`);
        }
      }

      this.closeModal();
      this.render();
      this.showToast(`Restocked returned items from request ${reqId} successfully.`, "success");
    });
  }
}

// Bind callbacks globally for HTML inline event triggers
window.UIObj = InventoryUI;
