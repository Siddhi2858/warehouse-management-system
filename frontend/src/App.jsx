import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
import Shipments from './pages/Shipments'
import RouteOptimizer from './pages/RouteOptimizer'
import ContainerPacking from './pages/ContainerPacking'

import Analytics from './pages/Analytics'
import ProductDirectory from './pages/ProductDirectory'


function SidebarItem({ to, icon, label }) {
  return (
    <NavLink to={to} className={({ isActive }) => isActive ? 'sidebar-link-active' : 'sidebar-link'}>
      <span className="text-xl">{icon}</span>
      <span className="text-sm">{label}</span>
    </NavLink>
  )
}

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50">
        {/* SIDEBAR */}
        <aside className="w-64 bg-white border-r border-slate-200 sticky top-0 h-screen flex flex-col">
          <div className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-xl font-bold">W</div>
              <div>
                <h1 className="text-lg font-bold text-slate-900 leading-tight">WMS Pro</h1>
                <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Core Engine v3.0</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            <SidebarItem to="/" icon="📊" label="Overview" />
            <div className="pt-4 pb-2 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Operational Core</div>
            <SidebarItem to="/inventory" icon="📦" label="Inventory" />
            <SidebarItem to="/shipments" icon="🚚" label="Shipments" />
            <SidebarItem to="/route" icon="📍" label="Routes" />
            <div className="pt-4 pb-2 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Optimizers</div>
            <SidebarItem to="/packing" icon="🍱" label="Packing" />
            <SidebarItem to="/directory" icon="📋" label="Directory" />


          </nav>

          <div className="p-4 border-t border-slate-100">
            <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-xs">C++</div>
              <div>
                <p className="text-xs font-bold text-slate-700">CPP Engine</p>
                <p className="text-[10px] text-green-600 font-medium italic">Connected</p>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="flex-1 flex flex-col">
          <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm shadow-slate-100/50">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <span>Main Console</span>
              <span>/</span>
              <span className="text-slate-900 font-medium capitalize">WMS Management System</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900 leading-none">System Admin</p>
                <p className="text-[10px] text-slate-500">Warehouse Lead</p>
              </div>
              <div className="w-9 h-9 bg-slate-100 rounded-full border border-slate-200"></div>
            </div>
          </header>

          <main className="p-8">
            <div className="max-w-7xl mx-auto">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/shipments" element={<Shipments />} />
                <Route path="/route" element={<RouteOptimizer />} />
                <Route path="/packing" element={<ContainerPacking />} />

                <Route path="/analytics" element={<Analytics />} />
                <Route path="/directory" element={<ProductDirectory />} />

              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  )
}

export default App
