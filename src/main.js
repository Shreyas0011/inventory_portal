import './style.css';
import { InventoryDB } from './db.js';
import { InventoryUI } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize State
  InventoryDB.init();

  // 2. Initialize UI Controller
  InventoryUI.init();
});
