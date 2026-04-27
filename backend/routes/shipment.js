const router = require('express').Router();
const { callEngine } = require('../services/cppEngine');
const { query } = require('../database/db');

// GET /api/shipment - Get all shipments (initialize heap)
router.get('/', async (req, res) => {
  try {
    const [rows] = await query('SELECT * FROM shipments ORDER BY priority DESC');
    res.json({ success: true, shipments: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/shipment - Push to Heap (Matches Frontend)
router.post('/', async (req, res) => {
  try {
    const shipment = req.body;
    
    // 1. C++ Logic
    const result = await callEngine('shipment', 'add', shipment);
    
    // 2. MySQL Persistence
    await query(`INSERT INTO shipments (name, destination, priority, weight) VALUES (?, ?, ?, ?)`, 
      [shipment.name, shipment.destination, shipment.priority, shipment.weight]
    );
    
    res.json({ success: true, heap: result.heap });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /api/shipment/dispatch - Pop from Heap
router.delete('/dispatch', async (req, res) => {
  try {
    const result = await callEngine('shipment', 'pop', {});
    
    // Remove the highest priority one from DB (simplified)
    await query(`DELETE FROM shipments ORDER BY priority DESC LIMIT 1`);
    
    res.json({
      success: true,
      dispatched: result.top,
      heap: result.heap || []
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/shipment/sorted - Heap Sort
router.get('/sorted', async (req, res) => {
  try {
    const [rows] = await query('SELECT * FROM shipments ORDER BY priority DESC');
    res.json({ success: true, shipments: rows });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
