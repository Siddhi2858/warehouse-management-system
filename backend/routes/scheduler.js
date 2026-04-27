const router = require('express').Router();
const { callEngine } = require('../services/cppEngine');

// POST /api/scheduler/order - Topological Sort
router.post('/order', async (req, res) => {
  try {
    const { n, edges } = req.body;
    const result = await callEngine('scheduler', 'order', { n, edges });
    res.json({
      success: true,
      schedule: result.order
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
