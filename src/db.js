// Local Storage keys
const DB_ITEMS_KEY = 'college_inventory_items';
const DB_REQUESTS_KEY = 'college_inventory_requests';
const DB_LOGS_KEY = 'college_inventory_logs';
const DB_LOCATIONS_KEY = 'college_inventory_locations';
const DB_VENDORS_KEY = 'college_inventory_vendors';
const DB_VENDOR_PRICING_KEY = 'college_inventory_vendor_pricing';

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

const DEFAULT_VENDORS = [
  { id: "VND-001", name: "Raj & Co. Stationery", contact: "Rajesh Kumar", email: "sales@rajstationery.com", phone: "+91 98765 43210", rating: 4.8, category: "Stationery", address: "G-12, Sector 4, Metro Plaza, Noida", status: "Active" },
  { id: "VND-002", name: "Metro Sports Wear", contact: "Vikram Malhotra", email: "metro.sports@gmail.com", phone: "+91 87654 32109", rating: 4.6, category: "Sports", address: "14/A, Khel Gaon Marg, New Delhi", status: "Active" },
  { id: "VND-003", name: "Amul Dairy Distributor", contact: "Suresh Patel", email: "amul.dist@dairy.in", phone: "+91 76543 21098", rating: 4.9, category: "Canteen", address: "Okhla Industrial Area Phase-III, New Delhi", status: "Active" },
  { id: "VND-004", name: "Modern Bread Agency", contact: "Joseph D'Souza", email: "modern.bread@bakery.org", phone: "+91 65432 10987", rating: 4.5, category: "Canteen", address: "Peeragarhi Industrial Area, Delhi", status: "Active" },
  { id: "VND-005", name: "SuperClean Products Ltd", contact: "Meera Nair", email: "wholesale@superclean.co.in", phone: "+91 54321 09876", rating: 4.7, category: "Housekeeping", address: "B-48, Sector 63, Noida", status: "Active" },
  { id: "VND-006", name: "Harman Audio Distributors", contact: "Anil Sharma", email: "partners@harmanaudio.in", phone: "+91 43210 98765", rating: 4.7, category: "Event Materials", address: "Connaught Place, Block-E, New Delhi", status: "Active" },
  { id: "VND-007", name: "Lenovo Enterprise Partner", contact: "Ravi Teja", email: "gov.sales@lenovopartner.com", phone: "+91 32109 87654", rating: 4.8, category: "Shared Assets", address: "Nehru Place, Tech Tower, New Delhi", status: "Active" },
  { id: "VND-008", name: "Canon Pro Retailer", contact: "Kiara Sen", email: "prosupport@canonretailer.com", phone: "+91 21098 76543", rating: 4.7, category: "Shared Assets", address: "Connaught Circle, New Delhi", status: "Active" },
  { id: "VND-009", name: "Apex Stationery Hub", contact: "Amit Saxena", email: "orders@apexstationery.com", phone: "+91 99998 88881", rating: 4.3, category: "Stationery", address: "Chandni Chowk, Delhi", status: "Active" },
  { id: "VND-010", name: "National Office Supplies", contact: "Sunil Grover", email: "info@nationaloffice.com", phone: "+91 98887 77772", rating: 4.4, category: "Stationery", address: "Vikas Marg, Laxmi Nagar, Delhi", status: "Active" },
  { id: "VND-011", name: "ProSports World", contact: "Arjun Dev", email: "info@prosportsworld.com", phone: "+91 97776 66663", rating: 4.5, category: "Sports", address: "Saket, Saket District Centre, New Delhi", status: "Active" },
  { id: "VND-012", name: "Elite Sports Goods", contact: "Rohan Khanna", email: "sales@elitesports.com", phone: "+91 96665 55554", rating: 4.2, category: "Sports", address: "Karol Bagh, Delhi", status: "Active" },
  { id: "VND-013", name: "Milkyway Dairy Agency", contact: "Gopal Yadav", email: "orders@milkywaydairy.com", phone: "+91 95554 44445", rating: 4.4, category: "Canteen", address: "Najafgarh Road, New Delhi", status: "Active" },
  { id: "VND-014", name: "Golden Crust Bakery", contact: "Manish Malhotra", email: "contact@goldencrust.com", phone: "+91 94443 33336", rating: 4.3, category: "Canteen", address: "Janakpuri, New Delhi", status: "Active" },
  { id: "VND-015", name: "Hygiene First Corp", contact: "Pooja Hegde", email: "sales@hygienefirst.com", phone: "+91 93332 22227", rating: 4.6, category: "Housekeeping", address: "Gurugram, Phase-V, Haryana", status: "Active" },
  { id: "VND-016", name: "Sound & Light Solutions", contact: "Rishabh Pant", email: "hire@soundlightsolutions.com", phone: "+91 92221 11118", rating: 4.4, category: "Event Materials", address: "Dwarka, Sector 10, New Delhi", status: "Active" },
  { id: "VND-017", name: "Systematix Tech Distributors", contact: "Karan Johar", email: "b2b@systematixtech.com", phone: "+91 91110 00009", rating: 4.6, category: "Shared Assets", address: "Noida Sector 2, Uttar Pradesh", status: "Active" },
  { id: "VND-018", name: "Pixel Perfect Camera Shop", contact: "Siddharth Malhotra", email: "rentals@pixelperfect.com", phone: "+91 90009 99990", rating: 4.3, category: "Shared Assets", address: "South Ext Part-I, New Delhi", status: "Active" }
];

const DEFAULT_PRICING = [
  // Whiteboard Markers (Black) (ST-MARK-001)
  { vendorId: "VND-001", itemId: "ST-MARK-001", price: 180, deliveryDays: 2, status: "In Stock" },
  { vendorId: "VND-009", itemId: "ST-MARK-001", price: 190, deliveryDays: 3, status: "In Stock" },
  { vendorId: "VND-010", itemId: "ST-MARK-001", price: 175, deliveryDays: 1, status: "In Stock" },
  { vendorId: "VND-005", itemId: "ST-MARK-001", price: 205, deliveryDays: 2, status: "In Stock" },

  // A4 Printing Paper (80gsm) (ST-PAP-002)
  { vendorId: "VND-001", itemId: "ST-PAP-002", price: 240, deliveryDays: 1, status: "In Stock" },
  { vendorId: "VND-009", itemId: "ST-PAP-002", price: 235, deliveryDays: 2, status: "In Stock" },
  { vendorId: "VND-010", itemId: "ST-PAP-002", price: 225, deliveryDays: 2, status: "In Stock" },
  { vendorId: "VND-005", itemId: "ST-PAP-002", price: 250, deliveryDays: 3, status: "Out of Stock" },

  // Spalding Basketball (Size 7) (SP-BASK-001)
  { vendorId: "VND-002", itemId: "SP-BASK-001", price: 1200, deliveryDays: 3, status: "In Stock" },
  { vendorId: "VND-011", itemId: "SP-BASK-001", price: 1150, deliveryDays: 2, status: "In Stock" },
  { vendorId: "VND-012", itemId: "SP-BASK-001", price: 1250, deliveryDays: 4, status: "In Stock" },

  // Table Tennis Rackets (SP-TT-002)
  { vendorId: "VND-002", itemId: "SP-TT-002", price: 450, deliveryDays: 2, status: "In Stock" },
  { vendorId: "VND-011", itemId: "SP-TT-002", price: 480, deliveryDays: 1, status: "In Stock" },
  { vendorId: "VND-012", itemId: "SP-TT-002", price: 420, deliveryDays: 3, status: "In Stock" },

  // Amul Fresh Milk (1L) (CN-MILK-001)
  { vendorId: "VND-003", itemId: "CN-MILK-001", price: 62, deliveryDays: 1, status: "In Stock" },
  { vendorId: "VND-013", itemId: "CN-MILK-001", price: 64, deliveryDays: 1, status: "In Stock" },
  { vendorId: "VND-004", itemId: "CN-MILK-001", price: 66, deliveryDays: 1, status: "In Stock" },

  // Sandwich Bread (Whole Wheat) (CN-BREAD-002)
  { vendorId: "VND-004", itemId: "CN-BREAD-002", price: 40, deliveryDays: 1, status: "In Stock" },
  { vendorId: "VND-014", itemId: "CN-BREAD-002", price: 38, deliveryDays: 1, status: "In Stock" },
  { vendorId: "VND-003", itemId: "CN-BREAD-002", price: 42, deliveryDays: 2, status: "In Stock" },

  // Liquid Handwash Soap (5L) (HK-SOAP-001)
  { vendorId: "VND-005", itemId: "HK-SOAP-001", price: 350, deliveryDays: 2, status: "In Stock" },
  { vendorId: "VND-015", itemId: "HK-SOAP-001", price: 330, deliveryDays: 3, status: "In Stock" },
  { vendorId: "VND-010", itemId: "HK-SOAP-001", price: 370, deliveryDays: 1, status: "In Stock" },

  // Heavy Duty Trash Bags (Large) (HK-BAG-002)
  { vendorId: "VND-005", itemId: "HK-BAG-002", price: 180, deliveryDays: 1, status: "In Stock" },
  { vendorId: "VND-015", itemId: "HK-BAG-002", price: 170, deliveryDays: 2, status: "In Stock" },
  { vendorId: "VND-009", itemId: "HK-BAG-002", price: 190, deliveryDays: 2, status: "In Stock" },

  // JBL Portable Sound System (EV-SPK-001)
  { vendorId: "VND-006", itemId: "EV-SPK-001", price: 15000, deliveryDays: 4, status: "In Stock" },
  { vendorId: "VND-016", itemId: "EV-SPK-001", price: 14500, deliveryDays: 5, status: "In Stock" },
  { vendorId: "VND-007", itemId: "EV-SPK-001", price: 16000, deliveryDays: 3, status: "Out of Stock" },

  // Wireless Collar Mics (Dual Channels) (EV-MIC-002)
  { vendorId: "VND-006", itemId: "EV-MIC-002", price: 3800, deliveryDays: 3, status: "In Stock" },
  { vendorId: "VND-016", itemId: "EV-MIC-002", price: 3600, deliveryDays: 4, status: "In Stock" },
  { vendorId: "VND-007", itemId: "EV-MIC-002", price: 4000, deliveryDays: 2, status: "In Stock" },

  // Lenovo ThinkPad L14 (Intel i5) (SA-LAP-001)
  { vendorId: "VND-007", itemId: "SA-LAP-001", price: 54000, deliveryDays: 5, status: "In Stock" },
  { vendorId: "VND-017", itemId: "SA-LAP-001", price: 53000, deliveryDays: 7, status: "In Stock" },
  { vendorId: "VND-006", itemId: "SA-LAP-001", price: 56000, deliveryDays: 4, status: "In Stock" },

  // Canon DSLR EOS 1500D (SA-CAM-002)
  { vendorId: "VND-008", itemId: "SA-CAM-002", price: 32000, deliveryDays: 3, status: "In Stock" },
  { vendorId: "VND-018", itemId: "SA-CAM-002", price: 31000, deliveryDays: 5, status: "In Stock" },
  { vendorId: "VND-017", itemId: "SA-CAM-002", price: 32500, deliveryDays: 4, status: "In Stock" }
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
    if (!localStorage.getItem(DB_VENDORS_KEY)) {
      localStorage.setItem(DB_VENDORS_KEY, JSON.stringify(DEFAULT_VENDORS));
    }
    if (!localStorage.getItem(DB_VENDOR_PRICING_KEY)) {
      localStorage.setItem(DB_VENDOR_PRICING_KEY, JSON.stringify(DEFAULT_PRICING));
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

  // --- VENDORS API ---
  static getVendors() {
    this.init();
    return JSON.parse(localStorage.getItem(DB_VENDORS_KEY)) || [];
  }

  static saveVendors(vendors) {
    localStorage.setItem(DB_VENDORS_KEY, JSON.stringify(vendors));
  }

  static addVendor(vendor, user, role) {
    const vendors = this.getVendors();
    vendors.unshift(vendor);
    this.saveVendors(vendors);
    this.addLog(user, role, `Registered new vendor: ${vendor.name} (${vendor.id})`);
  }

  static updateVendor(updatedVendor, user, role) {
    const vendors = this.getVendors();
    const index = vendors.findIndex(v => v.id === updatedVendor.id);
    if (index !== -1) {
      vendors[index] = updatedVendor;
      this.saveVendors(vendors);
      this.addLog(user, role, `Updated vendor details for: ${updatedVendor.name} (${updatedVendor.id})`);
    }
  }

  static deleteVendor(vendorId, user, role) {
    const vendors = this.getVendors();
    const vendor = vendors.find(v => v.id === vendorId);
    if (vendor) {
      const updated = vendors.filter(v => v.id !== vendorId);
      this.saveVendors(updated);
      
      // Also delete price offers from this vendor
      const pricing = this.getVendorPricing();
      const updatedPricing = pricing.filter(p => p.vendorId !== vendorId);
      this.saveVendorPricing(updatedPricing);
      
      this.addLog(user, role, `De-registered vendor: ${vendor.name} (${vendorId}) and removed all their price offers.`);
    }
  }

  // --- VENDOR PRICING API ---
  static getVendorPricing() {
    this.init();
    return JSON.parse(localStorage.getItem(DB_VENDOR_PRICING_KEY)) || [];
  }

  static saveVendorPricing(pricing) {
    localStorage.setItem(DB_VENDOR_PRICING_KEY, JSON.stringify(pricing));
  }

  static addOrUpdatePriceOffer(offer, user, role) {
    const pricing = this.getVendorPricing();
    const index = pricing.findIndex(p => p.vendorId === offer.vendorId && p.itemId === offer.itemId);
    const vendors = this.getVendors();
    const vendor = vendors.find(v => v.id === offer.vendorId);
    const vendorName = vendor ? vendor.name : offer.vendorId;
    
    if (index !== -1) {
      const oldPrice = pricing[index].price;
      pricing[index] = offer;
      this.saveVendorPricing(pricing);
      this.addLog(user, role, `Updated pricing for ${offer.itemId} from ${vendorName}: price changed from ₹${oldPrice} to ₹${offer.price}`);
    } else {
      pricing.push(offer);
      this.saveVendorPricing(pricing);
      this.addLog(user, role, `Added new pricing offer for ${offer.itemId} from ${vendorName}: ₹${offer.price}`);
    }
  }

  static deletePriceOffer(vendorId, itemId, user, role) {
    const pricing = this.getVendorPricing();
    const index = pricing.findIndex(p => p.vendorId === vendorId && p.itemId === itemId);
    if (index !== -1) {
      const vendors = this.getVendors();
      const vendor = vendors.find(v => v.id === vendorId);
      const vendorName = vendor ? vendor.name : vendorId;
      
      pricing.splice(index, 1);
      this.saveVendorPricing(pricing);
      this.addLog(user, role, `Removed pricing offer for ${itemId} from ${vendorName}`);
      return true;
    }
    return false;
  }

  // --- BACKUP & RESTORE ---
  static exportBackup() {
    const backupData = {
      items: this.getItems(),
      requests: this.getRequests(),
      logs: this.getLogs(),
      locations: this.getLocations(),
      vendors: this.getVendors(),
      vendorPricing: this.getVendorPricing(),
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
        if (data.vendors) localStorage.setItem(DB_VENDORS_KEY, JSON.stringify(data.vendors));
        if (data.vendorPricing) localStorage.setItem(DB_VENDOR_PRICING_KEY, JSON.stringify(data.vendorPricing));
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
    localStorage.removeItem(DB_VENDORS_KEY);
    localStorage.removeItem(DB_VENDOR_PRICING_KEY);
    this.init();
    this.addLog(user, role, "Database restored to standard factory settings.");
  }
}
