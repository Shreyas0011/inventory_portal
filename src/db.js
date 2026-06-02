// Local Storage keys
const DB_ITEMS_KEY = 'college_inventory_items';
const DB_REQUESTS_KEY = 'college_inventory_requests';
const DB_LOGS_KEY = 'college_inventory_logs';
const DB_LOCATIONS_KEY = 'college_inventory_locations';

// Seed Data
const DEFAULT_ITEMS = [
  // Stationery (Consumable)
  {
    id: "ST-MARK-001",
    name: "Whiteboard Markers (Black)",
    category: "Stationery",
    type: "Consumable",
    uom: "Box of 10",
    quantity: 45,
    reorderLevel: 10,
    condition: "New",
    location: "Room 101, Shelf A",
    vendor: "Raj & Co. Stationery",
    expiryDate: null,
    barcode: "ST-MARK-001",
    serialNumber: "SN-MARK-9481"
  },
  {
    id: "ST-PAP-002",
    name: "A4 Printing Paper (80gsm)",
    category: "Stationery",
    type: "Consumable",
    uom: "Ream",
    quantity: 8,
    reorderLevel: 15,
    condition: "New",
    location: "Room 101, Shelf B",
    vendor: "Raj & Co. Stationery",
    expiryDate: null,
    barcode: "ST-PAP-002",
    serialNumber: "SN-PAPER-7382"
  },
  // Sports (Reusable)
  {
    id: "SP-BASK-001",
    name: "Spalding Basketball (Size 7)",
    category: "Sports",
    type: "Reusable",
    uom: "Piece",
    quantity: 12,
    reorderLevel: 3,
    condition: "Good",
    location: "Sports Locker B2",
    vendor: "Metro Sports Wear",
    expiryDate: null,
    barcode: "SP-BASK-001",
    serialNumber: "SN-BASK-1029"
  },
  {
    id: "SP-TT-002",
    name: "Table Tennis Rackets",
    category: "Sports",
    type: "Reusable",
    uom: "Pair",
    quantity: 15,
    reorderLevel: 4,
    condition: "Good",
    location: "Sports Locker A1",
    vendor: "Metro Sports Wear",
    expiryDate: null,
    barcode: "SP-TT-002",
    serialNumber: "SN-TTRAC-2384"
  },
  // Canteen (Consumable + Perishable)
  {
    id: "CN-MILK-001",
    name: "Amul Fresh Milk (1L)",
    category: "Canteen",
    type: "Perishable",
    uom: "Packet",
    quantity: 25,
    reorderLevel: 8,
    condition: "New",
    location: "Canteen Fridge 1",
    vendor: "Amul Dairy Distributor",
    expiryDate: "2026-06-08",
    barcode: "CN-MILK-001",
    serialNumber: "SN-MILK-6643"
  },
  {
    id: "CN-BREAD-002",
    name: "Sandwich Bread (Whole Wheat)",
    category: "Canteen",
    type: "Perishable",
    uom: "Loaf",
    quantity: 4,
    reorderLevel: 10,
    condition: "New",
    location: "Canteen Counter 2",
    vendor: "Modern Bread Agency",
    expiryDate: "2026-06-04",
    barcode: "CN-BREAD-002",
    serialNumber: "SN-BREAD-9041"
  },
  // Housekeeping (Consumable)
  {
    id: "HK-SOAP-001",
    name: "Liquid Handwash Soap (5L)",
    category: "Housekeeping",
    type: "Consumable",
    uom: "Can",
    quantity: 18,
    reorderLevel: 5,
    condition: "New",
    location: "Basement Hub, Shelf C",
    vendor: "SuperClean Products Ltd",
    expiryDate: null,
    barcode: "HK-SOAP-001",
    serialNumber: "SN-SOAP-0841"
  },
  {
    id: "HK-BAG-002",
    name: "Heavy Duty Trash Bags (Large)",
    category: "Housekeeping",
    type: "Consumable",
    uom: "Pack of 50",
    quantity: 35,
    reorderLevel: 10,
    condition: "New",
    location: "Basement Hub, Shelf A",
    vendor: "SuperClean Products Ltd",
    expiryDate: null,
    barcode: "HK-BAG-002",
    serialNumber: "SN-BAG-4412"
  },
  // Event Materials (Reusable)
  {
    id: "EV-SPK-001",
    name: "JBL Portable Sound System",
    category: "Event Materials",
    type: "Reusable",
    uom: "Set",
    quantity: 3,
    reorderLevel: 1,
    condition: "Excellent",
    location: "AV Lab Closet 2",
    vendor: "Harman Audio Distributors",
    expiryDate: null,
    barcode: "EV-SPK-001",
    serialNumber: "SN-SPK-3829"
  },
  {
    id: "EV-MIC-002",
    name: "Wireless Collar Mics (Dual Channels)",
    category: "Event Materials",
    type: "Reusable",
    uom: "Set",
    quantity: 5,
    reorderLevel: 2,
    condition: "Good",
    location: "AV Lab Drawer 4",
    vendor: "Harman Audio Distributors",
    expiryDate: null,
    barcode: "EV-MIC-002",
    serialNumber: "SN-MIC-8832"
  },
  // Shared Assets (Fixed Assets)
  {
    id: "SA-LAP-001",
    name: "Lenovo ThinkPad L14 (Intel i5)",
    category: "Shared Assets",
    type: "Fixed Asset",
    uom: "Unit",
    quantity: 10,
    reorderLevel: 2,
    condition: "Good",
    location: "AV Lab Cabinet A",
    vendor: "Lenovo Enterprise Partner",
    expiryDate: null,
    barcode: "SA-LAP-001",
    serialNumber: "SN-LAP-5561"
  },
  {
    id: "SA-CAM-002",
    name: "Canon DSLR EOS 1500D",
    category: "Shared Assets",
    type: "Fixed Asset",
    uom: "Set",
    quantity: 4,
    reorderLevel: 1,
    condition: "Excellent",
    location: "AV Lab Cabinet B",
    vendor: "Canon Pro Retailer",
    expiryDate: null,
    barcode: "SA-CAM-002",
    serialNumber: "SN-CAM-1994"
  }
];

const DEFAULT_REQUESTS = [
  {
    id: "REQ-1001",
    itemId: "ST-PAP-002",
    itemName: "A4 Printing Paper (80gsm)",
    quantity: 5,
    requestedBy: "Dr. Ramesh (CSE Department)",
    role: "department_coordinator",
    status: "Pending",
    requestDate: "2026-06-01",
    dueDate: null,
    issueDate: null,
    returnDate: null,
    approverComments: ""
  },
  {
    id: "REQ-1002",
    itemId: "SP-BASK-001",
    itemName: "Spalding Basketball (Size 7)",
    quantity: 2,
    requestedBy: "Rohan K. (Sports Club Rep)",
    role: "student_rep",
    status: "Approved",
    requestDate: "2026-06-01",
    dueDate: "2026-06-15",
    issueDate: null,
    returnDate: null,
    approverComments: "Approved for the upcoming inter-college matches."
  },
  {
    id: "REQ-1003",
    itemId: "SA-CAM-002",
    name: "Canon DSLR EOS 1500D",
    itemName: "Canon DSLR EOS 1500D",
    quantity: 1,
    requestedBy: "Kiara Sen (Photography Club)",
    role: "student_rep",
    status: "Issued",
    requestDate: "2026-05-30",
    dueDate: "2026-06-04",
    issueDate: "2026-05-31",
    returnDate: null,
    approverComments: "Camera must be returned in clean condition."
  },
  {
    id: "REQ-1004",
    itemId: "CN-BREAD-002",
    itemName: "Sandwich Bread (Whole Wheat)",
    quantity: 6, // Exceeding current quantity on purpose for validation testing!
    requestedBy: "Chef Joseph (Canteen Main)",
    role: "department_coordinator",
    status: "Pending",
    requestDate: "2026-06-02",
    dueDate: null,
    issueDate: null,
    returnDate: null,
    approverComments: ""
  }
];

const DEFAULT_LOGS = [
  {
    timestamp: "2026-05-30T10:15:00.000Z",
    user: "System",
    role: "super_admin",
    action: "System database initialized with default configurations."
  },
  {
    timestamp: "2026-05-31T09:30:00.000Z",
    user: "Prof. Anirudh (Faculty Approver)",
    role: "faculty_approver",
    action: "Approved Request REQ-1003 for Canon DSLR EOS 1500D."
  },
  {
    timestamp: "2026-05-31T11:00:00.000Z",
    user: "Mr. Murthy (Store Manager)",
    role: "store_manager",
    action: "Issued 1 unit of Canon DSLR EOS 1500D to Kiara Sen (REQ-1003)."
  }
];

const DEFAULT_LOCATIONS = [
  { name: "Room 101, Shelf A", capacity: 100, itemsCount: 1 },
  { name: "Room 101, Shelf B", capacity: 100, itemsCount: 1 },
  { name: "Sports Locker B2", capacity: 20, itemsCount: 1 },
  { name: "Sports Locker A1", capacity: 20, itemsCount: 1 },
  { name: "Canteen Fridge 1", capacity: 50, itemsCount: 1 },
  { name: "Canteen Counter 2", capacity: 50, itemsCount: 1 },
  { name: "Basement Hub, Shelf C", capacity: 80, itemsCount: 1 },
  { name: "Basement Hub, Shelf A", capacity: 80, itemsCount: 1 },
  { name: "AV Lab Closet 2", capacity: 10, itemsCount: 1 },
  { name: "AV Lab Drawer 4", capacity: 15, itemsCount: 1 },
  { name: "AV Lab Cabinet A", capacity: 10, itemsCount: 1 },
  { name: "AV Lab Cabinet B", capacity: 10, itemsCount: 1 }
];

// Database utility class
export class InventoryDB {
  static init() {
    if (!localStorage.getItem(DB_ITEMS_KEY)) {
      localStorage.setItem(DB_ITEMS_KEY, JSON.stringify(DEFAULT_ITEMS));
    } else {
      // Ensure existing items have a serialNumber (migration step)
      try {
        const items = JSON.parse(localStorage.getItem(DB_ITEMS_KEY));
        let updated = false;
        items.forEach(item => {
          if (!item.serialNumber) {
            const catCode = item.id ? item.id.split('-')[0] : 'GEN';
            const randNum = Math.floor(1000 + Math.random() * 9000);
            item.serialNumber = `SN-${catCode}-${randNum}`;
            updated = true;
          }
        });
        if (updated) {
          localStorage.setItem(DB_ITEMS_KEY, JSON.stringify(items));
        }
      } catch (err) {
        console.error("Migration error for item serial numbers:", err);
      }
    }
    if (!localStorage.getItem(DB_REQUESTS_KEY)) {
      localStorage.setItem(DB_REQUESTS_KEY, JSON.stringify(DEFAULT_REQUESTS));
    }
    if (!localStorage.getItem(DB_LOGS_KEY)) {
      localStorage.setItem(DB_LOGS_KEY, JSON.stringify(DEFAULT_LOGS));
    }
    if (!localStorage.getItem(DB_LOCATIONS_KEY)) {
      localStorage.setItem(DB_LOCATIONS_KEY, JSON.stringify(DEFAULT_LOCATIONS));
    }
  }

  // --- ITEMS API ---
  static getItems() {
    this.init();
    return JSON.parse(localStorage.getItem(DB_ITEMS_KEY));
  }

  static saveItems(items) {
    localStorage.setItem(DB_ITEMS_KEY, JSON.stringify(items));
  }

  static addItem(item, user, role) {
    const items = this.getItems();
    items.unshift(item);
    this.saveItems(items);
    this.addLog(user, role, `Added new item: ${item.name} (${item.id}) in ${item.location}`);
    this.recalculateLocations();
  }

  static updateItem(updatedItem, user, role) {
    const items = this.getItems();
    const index = items.findIndex(item => item.id === updatedItem.id);
    if (index !== -1) {
      const oldItem = items[index];
      items[index] = updatedItem;
      this.saveItems(items);
      this.addLog(user, role, `Updated item details for: ${updatedItem.name} (${updatedItem.id}). Quantity changed from ${oldItem.quantity} to ${updatedItem.quantity}.`);
      this.recalculateLocations();
    }
  }

  static recordDamageLoss(itemId, count, type, comments, user, role) {
    // type: "damaged" or "lost" or "retired"
    const items = this.getItems();
    const item = items.find(i => i.id === itemId);
    if (item) {
      const prevQty = item.quantity;
      item.quantity = Math.max(0, item.quantity - count);
      if (type === 'damaged') {
        item.condition = 'Damaged';
      }
      this.saveItems(items);
      this.addLog(user, role, `Marked ${count} unit(s) of ${item.name} (${item.id}) as ${type}. Reason: ${comments}. Qty changed ${prevQty} -> ${item.quantity}.`);
    }
  }

  static transferStock(itemId, quantityToMove, targetLocation, user, role) {
    const items = this.getItems();
    const item = items.find(i => i.id === itemId);
    if (item) {
      const oldLoc = item.location;
      if (item.quantity === quantityToMove) {
        item.location = targetLocation;
      } else {
        // Splitting item or adjusting qty
        item.quantity -= quantityToMove;
        // Search if target has this item code already
        const targetItemIndex = items.findIndex(i => i.id === itemId && i.location === targetLocation);
        if (targetItemIndex !== -1) {
          items[targetItemIndex].quantity += quantityToMove;
        } else {
          const newItem = { ...item, quantity: quantityToMove, location: targetLocation };
          items.unshift(newItem);
        }
      }
      this.saveItems(items);
      this.addLog(user, role, `Transferred ${quantityToMove} units of ${item.name} from ${oldLoc} to ${targetLocation}.`);
      this.recalculateLocations();
    }
  }

  // --- REQUESTS API ---
  static getRequests() {
    this.init();
    return JSON.parse(localStorage.getItem(DB_REQUESTS_KEY));
  }

  static saveRequests(requests) {
    localStorage.setItem(DB_REQUESTS_KEY, JSON.stringify(requests));
  }

  static addRequest(request, user, role) {
    const requests = this.getRequests();
    requests.unshift(request);
    this.saveRequests(requests);
    this.addLog(user, role, `Raised inventory request (${request.id}) for ${request.quantity}x ${request.itemName}.`);
  }

  static updateRequestStatus(requestId, status, comments, approverName, approverRole) {
    const requests = this.getRequests();
    const req = requests.find(r => r.id === requestId);
    if (req) {
      const oldStatus = req.status;
      req.status = status;
      req.approverComments = comments;

      // Handle stock adjustments based on transition
      if (status === 'Issued') {
        const items = this.getItems();
        const item = items.find(i => i.id === req.itemId);
        if (item) {
          if (item.quantity < req.quantity) {
            throw new Error(`Insufficient stock to issue ${req.itemName}. Available: ${item.quantity}.`);
          }
          item.quantity -= req.quantity;
          this.saveItems(items);
        }
        req.issueDate = new Date().toISOString().split('T')[0];
      } else if (status === 'Returned') {
        const items = this.getItems();
        const item = items.find(i => i.id === req.itemId);
        if (item) {
          item.quantity += req.quantity;
          this.saveItems(items);
        }
        req.returnDate = new Date().toISOString().split('T')[0];
      }

      this.saveRequests(requests);
      this.addLog(approverName, approverRole, `Updated Request ${requestId} status from '${oldStatus}' to '${status}'. Remarks: ${comments || 'None'}`);
    }
  }

  // --- LOCATIONS API ---
  static getLocations() {
    this.init();
    return JSON.parse(localStorage.getItem(DB_LOCATIONS_KEY));
  }

  static addLocation(name, capacity, user, role) {
    const locations = this.getLocations();
    if (locations.find(l => l.name.toLowerCase() === name.toLowerCase())) {
      throw new Error("Location already exists!");
    }
    locations.push({ name, capacity, itemsCount: 0 });
    localStorage.setItem(DB_LOCATIONS_KEY, JSON.stringify(locations));
    this.addLog(user, role, `Created storage location: ${name} (Capacity: ${capacity})`);
    this.recalculateLocations();
  }

  static recalculateLocations() {
    const items = this.getItems();
    const locations = this.getLocations();
    locations.forEach(loc => {
      const matchedItems = items.filter(item => item.location === loc.name);
      loc.itemsCount = matchedItems.reduce((acc, curr) => acc + curr.quantity, 0);
    });
    localStorage.setItem(DB_LOCATIONS_KEY, JSON.stringify(locations));
  }

  // --- AUDIT LOGS API ---
  static getLogs() {
    this.init();
    return JSON.parse(localStorage.getItem(DB_LOGS_KEY));
  }

  static addLog(user, role, action) {
    const logs = JSON.parse(localStorage.getItem(DB_LOGS_KEY)) || [];
    logs.unshift({
      timestamp: new Date().toISOString(),
      user,
      role,
      action
    });
    // Cap logs at 300 to save space
    if (logs.length > 300) {
      logs.pop();
    }
    localStorage.setItem(DB_LOGS_KEY, JSON.stringify(logs));
  }

  static clearLogs(user, role) {
    const newLogs = [{
      timestamp: new Date().toISOString(),
      user,
      role,
      action: "System log trail cleared by administrator."
    }];
    localStorage.setItem(DB_LOGS_KEY, JSON.stringify(newLogs));
  }

  // --- BACKUP & RESTORE ---
  static exportBackup() {
    const backupData = {
      items: this.getItems(),
      requests: this.getRequests(),
      logs: this.getLogs(),
      locations: this.getLocations(),
      exportedAt: new Date().toISOString()
    };
    return JSON.stringify(backupData, null, 2);
  }

  static importBackup(backupJsonString, user, role) {
    try {
      const data = JSON.parse(backupJsonString);
      if (data.items && data.requests && data.logs && data.locations) {
        localStorage.setItem(DB_ITEMS_KEY, JSON.stringify(data.items));
        localStorage.setItem(DB_REQUESTS_KEY, JSON.stringify(data.requests));
        localStorage.setItem(DB_LOGS_KEY, JSON.stringify(data.logs));
        localStorage.setItem(DB_LOCATIONS_KEY, JSON.stringify(data.locations));
        this.addLog(user, role, `Restored database from external backup file generated at ${data.exportedAt || 'unknown'}.`);
        return true;
      }
      return false;
    } catch (e) {
      console.error(e);
      return false;
    }
  }

  static resetDatabase(user, role) {
    localStorage.removeItem(DB_ITEMS_KEY);
    localStorage.removeItem(DB_REQUESTS_KEY);
    localStorage.removeItem(DB_LOGS_KEY);
    localStorage.removeItem(DB_LOCATIONS_KEY);
    this.init();
    this.addLog(user, role, "Database restored to standard factory settings.");
  }
}
