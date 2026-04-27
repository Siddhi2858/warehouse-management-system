# 🏭 WMS v3.0 — C++ Hybrid Engine Architecture

> **Industry-level Full-Stack System where Node.js handles the API and C++ handles the Intelligence.**

---

## 🏗️ The Hybrid Architecture

This project uses a **Multi-Language Bridge Architecture**:

1.  **Frontend**: React + Tailwind (Visualization Layer)
2.  **Backend**: Node.js + Express (Orchestration Layer)
3.  **Engine**: C++17 (Computation Layer)
4.  **Persistence**: SQLite (Storage Layer)

**Why C++?** 
JavaScript is great for APIs, but C++ is superior for heavy algorithmic computations (AVL rotations, Dijkstra, DP). By offloading DSA to a compiled C++ binary, we achieve near-instant execution for complex warehouse logic.

---

## 🧠 DSA Mapping (C++ Core)

| Module | C++ Implementation | Big-O (Time) | Use Case |
|---|---|---|---|
| **Inventory** | AVL Tree | `O(log n)` | Self-balancing product storage |
| **Priority** | Max-Heap | `O(log n)` | Shipment dispatch queue |
| **Routing** | Dijkstra's | `O((V+E)log V)`| Optimized delivery paths |
| **Packing** | 0/1 Knapsack | `O(n*W)` | Container space optimization |
| **Scheduling**| Kahn's Algorithm | `O(V+E)` | Task dependency management |
| **Security** | Custom Hash Table | `O(1) avg` | Ultra-fast ID lookups |

---

## 🚀 One-Click Start

**Run `START_CPP.bat`**
This script will:
1.  **Build** the C++ Engine from source (`g++`).
2.  **Launch** the Node.js API server.
3.  **Launch** the React Vite dashboard.
4.  **Open** your browser automatically.

---

## 🛠️ C++ Engine Interface

The backend communicates with the engine via a JSON Bridge:
`./wms_engine.exe <module> <action> <data_json>`

**Example Call:**
```bash
./wms_engine.exe inventory add '{"id":101, "name":"Drill"}'
```
**Response:**
```json
{"status": "success", "tree": {"id": 101, "name": "Drill", "left": null, "right": null}}
```
