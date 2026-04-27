const { pool, query, initDB } = require('./database/db');
const express = require('express');
const cors = require('cors');
const inventoryRoutes = require('./routes/inventory');
const shipmentRoutes = require('./routes/shipment');
const graphRoutes = require('./routes/graph');
const knapsackRoutes = require('./routes/knapsack');
const schedulerRoutes = require('./routes/scheduler');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize MySQL
initDB();

// Routes
app.use('/api/inventory', inventoryRoutes);
app.use('/api/shipment', shipmentRoutes);
app.use('/api/graph', graphRoutes);
app.use('/api/knapsack', knapsackRoutes);
app.use('/api/scheduler', schedulerRoutes);

app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await query('SELECT 1 as connected');
    res.json({ 
      status: "ok", 
      database: "Connected ✅", 
      message: "WMS C++ Engine & MySQL Backend is running",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      status: "error", 
      database: "Disconnected ❌", 
      error: error.message,
      tip: "Make sure MySQL Server is running and your password in db.js is correct."
    });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
