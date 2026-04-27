import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function StatCard({ title, value, icon, trend, color }) {
  return (
    <div className="dashboard-card group">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-${color}-50 text-${color}-600 group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div className={`px-2 py-1 rounded text-[10px] font-bold bg-${color}-50 text-${color}-600 border border-${color}-100 uppercase tracking-tighter`}>
          {trend}
        </div>
      </div>
      <div>
        <h4 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{title}</h4>
        <p className="text-2xl font-extrabold text-slate-900">{value}</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [stats, setStats] = useState({ products: 0, shipments: 0, dbStatus: 'Pending' })
  const [recentProducts, setRecentProducts] = useState([])

  useEffect(() => {
    const fetch = async () => {
      try {
        const prod = await axios.get('/api/inventory');
        const ship = await axios.get('/api/shipment');
        setStats({ 
          products: prod.data.products?.length || 0,
          shipments: ship.data.shipments?.length || 0,
          dbStatus: 'Connected'
        });
        setRecentProducts(prod.data.products?.slice(-4).reverse() || []);
      } catch (e) { console.error(e) }
    }
    fetch()
  }, [])

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Overview</h2>
          <p className="text-slate-500 mt-1">Real-time inventory and shipping telemetry.</p>
        </div>
        <div className="bg-white border border-slate-200 p-2 rounded-xl flex items-center gap-6 px-6 shadow-sm">
           <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-slate-600 uppercase">C++ Engine</span>
           </div>
           <div className="h-4 w-px bg-slate-200"></div>
           <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-[10px] font-bold text-slate-600 uppercase">MySQL RDS</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Inventory SKU" value={stats.products} icon="📦" trend="+12% WoW" color="indigo" />
        <StatCard title="Active Shipments" value={stats.shipments} icon="🚚" trend="Live Feed" color="orange" />
        <StatCard title="Route Distance" value="Optimized" icon="📍" trend="Dijkstra" color="green" />
        <StatCard title="DB Status" value={stats.dbStatus} icon="⚡" trend="MySQL" color="slate" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="dashboard-card xl:col-span-2">
           <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Recently Added Inventory</h3>
                <p className="text-xs text-slate-400">The latest arrivals processed by the AVL Engine.</p>
              </div>
              <Link to="/inventory" className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors">
                View All
              </Link>
           </div>
           
           <div className="space-y-4">
              {recentProducts.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100/50 hover:bg-white hover:shadow-md transition-all group">
                   <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-xl">📦</div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{p.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SKU: {p.id} · ZONE {p.zone}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-sm font-black text-slate-900">${p.value}</p>
                      <p className="text-[10px] font-bold text-green-600 uppercase">{p.quantity} In Stock</p>
                   </div>
                </div>
              ))}
              {recentProducts.length === 0 && (
                <p className="text-center py-10 text-slate-400 italic text-sm">No recent products found.</p>
              )}
           </div>
        </div>

        <div className="dashboard-card">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Operations</h3>
          <div className="space-y-6 relative">
            <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-100"></div>
            {[
              { type: 'Shipment', action: 'New high-priority shipment added', time: '2 mins ago', color: 'orange' },
              { type: 'Inventory', action: 'AVL rotation performed (RR Case)', time: '12 mins ago', color: 'indigo' },
              { type: 'Database', action: 'MySQL snapshot created', time: '45 mins ago', color: 'green' },
              { type: 'Engine', action: 'C++ binary re-compiled successfully', time: '1 hour ago', color: 'slate' },
            ].map((activity, i) => (
              <div key={i} className="flex gap-4 relative pl-8">
                <div className={`absolute left-3 w-3 h-3 rounded-full border-2 border-white bg-${activity.color}-500 shadow-sm`}></div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">{activity.action}</p>
                  <p className="text-[10px] text-slate-400 mt-1 font-medium italic">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
