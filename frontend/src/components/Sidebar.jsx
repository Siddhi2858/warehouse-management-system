import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Package, Truck, MapPin, Box, Calendar,
  BarChart2, BookOpen, Warehouse
} from 'lucide-react'

const links = [
  { to: '/',              icon: LayoutDashboard, label: 'Dashboard',        dsa: '' },
  { to: '/inventory',     icon: Package,         label: 'Inventory',        dsa: 'AVL Tree' },
  { to: '/shipments',     icon: Truck,           label: 'Shipments',        dsa: 'Max Heap' },
  { to: '/routes',        icon: MapPin,          label: 'Route Optimizer',  dsa: 'Dijkstra' },
  { to: '/packing',       icon: Box,             label: 'Container Packing',dsa: 'Knapsack DP' },
  { to: '/scheduler',     icon: Calendar,        label: 'Scheduler',        dsa: 'Topo Sort' },
  { to: '/analytics',     icon: BarChart2,       label: 'Analytics',        dsa: 'Sorting' },
  { to: '/dsa-reference', icon: BookOpen,        label: 'DSA Reference',    dsa: 'All' },
]

export default function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-surface-800 border-r border-surface-600 flex flex-col z-50">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-surface-600">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-lg shadow-brand-900/60">
            <Warehouse size={20} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-white text-sm leading-none">WMS Pro</p>
            <p className="text-[10px] text-slate-400 mt-0.5">DSA-Powered Logistics</p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {links.map(({ to, icon: Icon, label, dsa }) => (
          <NavLink
            key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
               ${isActive
                 ? 'bg-brand-600/20 text-brand-400 border border-brand-600/30'
                 : 'text-slate-400 hover:text-slate-200 hover:bg-surface-700'}`
            }
          >
            <Icon size={17} className="shrink-0" />
            <span className="flex-1">{label}</span>
            {dsa && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-surface-600 text-slate-400 group-hover:text-slate-300 hidden xl:block">
                {dsa}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-surface-600">
        <p className="text-[10px] text-slate-500 leading-relaxed">
          AVL · Heap · Dijkstra · Kruskal<br/>
          Knapsack · BFS · DFS · Floyd-Warshall
        </p>
      </div>
    </aside>
  )
}
