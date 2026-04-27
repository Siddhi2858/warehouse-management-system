const mysql = require('mysql2/promise');

/**
 * MySQL Connection Configuration
 * UPDATE THESE VALUES to match your Local MySQL Setup in Workbench
 */
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',      // Default MySQL user
  password: 'Siddhi123',      // ENTER YOUR MYSQL PASSWORD HERE
  database: 'wms_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const initDB = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL Database');

    // Create Database if not exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS wms_db`);
    await connection.query(`USE wms_db`);

    // Products Table (AVL Tree Data)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        weight DOUBLE DEFAULT 0,
        value DOUBLE DEFAULT 0,
        quantity INT DEFAULT 0,
        zone VARCHAR(5),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_category (category)
      )
    `);

    // Shipments Table (Max-Heap Data)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS shipments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        destination VARCHAR(255) NOT NULL,
        priority INT DEFAULT 50,
        weight DOUBLE DEFAULT 0,
        status VARCHAR(50) DEFAULT 'pending',
        added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_priority (priority)
      )
    `);

    // Routes Table (Graph Data)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS routes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        from_node VARCHAR(100) NOT NULL,
        to_node VARCHAR(100) NOT NULL,
        distance DOUBLE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    connection.release();
    console.log('🚀 MySQL Schema Initialized Successfully');
  } catch (error) {
    console.error('❌ MySQL Initialization Error:', error.message);
    console.log('TIP: Make sure your MySQL Server is running and the password is correct in db.js');
  }
};

// Helper for promise-based queries
const query = (sql, params) => pool.execute(sql, params);

module.exports = { pool, query, initDB };
