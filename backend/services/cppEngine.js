const { execFile } = require('child_process');
const path = require('path');
const fs = require('fs');

/**
 * Calls the compiled C++ WMS Engine
 * @param {string} module - inventory, shipment, graph, scheduler, knapsack
 * @param {string} action - add, pop, route, order, optimize
 * @param {object} data - JSON data to pass
 */
const callEngine = (module, action, data = {}) => {
  return new Promise((resolve, reject) => {
    // Force absolute path resolution to avoid spawn UNKNOWN
    const enginePath = path.resolve(__dirname, '../../cpp_engine/bin/wms_engine.exe');
    
    // Safety Check: Does the file exist?
    if (!fs.existsSync(enginePath)) {
        return reject(new Error(`C++ Engine binary not found at: ${enginePath}`));
    }

    const dataString = JSON.stringify(data);
    
    execFile(enginePath, [module, action, dataString], { 
        maxBuffer: 1024 * 1024 * 10,
        windowsHide: true // Prevents CMD popups on some Windows versions
    }, (error, stdout, stderr) => {
      if (error) {
        console.error('Engine Error:', stderr);
        return reject(error);
      }
      try {
        const response = JSON.parse(stdout);
        resolve(response);
      } catch (parseError) {
        console.error('JSON Parse Error:', stdout);
        reject(new Error('Failed to parse C++ engine output'));
      }
    });
  });
};

module.exports = { callEngine };
