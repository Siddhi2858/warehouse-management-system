-- =============================================
-- WMS MySQL SCHEMA SCRIPT
-- Copy and run this in MySQL Workbench
-- =============================================

CREATE DATABASE IF NOT EXISTS wms_db;
USE wms_db;

-- 1. Products Table (AVL Tree Logic)
CREATE TABLE IF NOT EXISTS products (
    id INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    weight DOUBLE DEFAULT 0,
    value DOUBLE DEFAULT 0,
    quantity INT DEFAULT 0,
    zone VARCHAR(5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Shipments Table (Max-Heap Logic)
CREATE TABLE IF NOT EXISTS shipments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    destination VARCHAR(255) NOT NULL,
    priority INT DEFAULT 50,
    weight DOUBLE DEFAULT 0,
    status VARCHAR(50) DEFAULT 'pending',
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Routes Table (Graph Logic)
CREATE TABLE IF NOT EXISTS routes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    from_node VARCHAR(100) NOT NULL,
    to_node VARCHAR(100) NOT NULL,
    distance DOUBLE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indices for performance (B+ Trees)
CREATE INDEX idx_products_cat ON products(category);
CREATE INDEX idx_shipments_pri ON shipments(priority);

-- SEED DATA (Optional)
INSERT IGNORE INTO products (id, name, category, weight, value, quantity, zone) VALUES 
(101, 'Industrial Motor', 'Machinery', 45.5, 1200, 10, 'A'),
(102, 'Conveyor Belt', 'Equipment', 120.0, 3500, 5, 'C'),
(103, 'Safety Sensor', 'Electronics', 0.5, 150, 50, 'B');

SELECT 'WMS Database Setup Complete' as Result;
