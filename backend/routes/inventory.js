const router = require('express').Router();
const { callEngine } = require('../services/cppEngine');
const { query } = require('../database/db');

// GET /api/inventory - List all products
router.get('/', async (req, res) => {
  try {
    const [products] = await query('SELECT * FROM products ORDER BY id ASC');
    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/inventory/tree - Get the AVL Tree state
router.get('/tree', async (req, res) => {
  try {
    const result = await callEngine('inventory', 'add', {id: -1, name: "FETCH"});
    res.json({ success: true, tree: result.tree });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/inventory - ADD/UPDATE
router.post('/', async (req, res) => {
  try {
    const product = req.body;
    const result = await callEngine('inventory', 'add', product);
    
    const sql = `
      INSERT INTO products (id, name, category, weight, value, quantity, zone) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
      name=VALUES(name), category=VALUES(category), weight=VALUES(weight), 
      value=VALUES(value), quantity=VALUES(quantity), zone=VALUES(zone)
    `;
    await query(sql, [product.id, product.name, product.category, product.weight, product.value, product.quantity, product.zone]);
    
    res.json({ success: true, tree: result.tree });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 🚀 UPDATED: The Shipping Bridge now accepts Priority
router.post('/ship-item', async (req, res) => {
  try {
    const { id, priority } = req.body; // <-- Accept priority from UI
    
    const [rows] = await query('SELECT * FROM products WHERE id = ?', [id]);
    if (rows.length === 0 || rows[0].quantity <= 0) {
      return res.status(400).json({ success: false, error: 'Insufficient stock or item not found' });
    }
    
    const product = rows[0];
    const finalPriority = parseInt(priority) || 50;

    // 2. Decrement Inventory in DB
    await query('UPDATE products SET quantity = quantity - 1 WHERE id = ?', [id]);
    
    // 3. Add to Shipments in DB
    await query('INSERT INTO shipments (name, destination, priority, weight) VALUES (?, ?, ?, ?)', 
      [product.name, 'Default Dock', finalPriority, product.weight]
    );

    // 4. Update C++ Engines
    await callEngine('inventory', 'add', { ...product, quantity: product.quantity - 1 });
    await callEngine('shipment', 'add', { name: product.name, destination: 'Default Dock', priority: finalPriority, weight: product.weight });

    res.json({ success: true, message: `Shipped ${product.name} with priority ${finalPriority}` });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/inventory/:id - Delete
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await query('DELETE FROM products WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
