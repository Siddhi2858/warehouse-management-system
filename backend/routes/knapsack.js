const router = require('express').Router();
const { callEngine } = require('../services/cppEngine');

// POST /api/knapsack - Container optimization (Matches Frontend)
router.post('/', async (req, res) => {
  try {
    const { items, capacity } = req.body;
    const result = await callEngine('knapsack', 'optimize', { items, capacity });
    res.json({
      success: true,
      maxValue: result.maxValue,
      selectedItems: result.selectedItems
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
