const router = require('express').Router();
const { callEngine } = require('../services/cppEngine');

// POST /api/graph/shortest - Route optimization
router.post('/shortest', async (req, res) => {
  try {
    const { from, to, weight } = req.body;
    const result = await callEngine('graph', 'route', { from, to, weight });
    res.json({
      success: true,
      path: result.path,
      distance: result.distance
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
