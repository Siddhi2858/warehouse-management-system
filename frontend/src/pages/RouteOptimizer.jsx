import { useState } from 'react'
import axios from 'axios'

export default function RouteOptimizer() {
  const [nodes, setNodes]   = useState({ from: '', to: '', weight: 10 })
  const [result, setResult] = useState(null)
  const [msg, setMsg]       = useState('')

  const handleRoute = async (e) => {
    e.preventDefault()
    try {
      const r = await axios.post('/api/graph/shortest', nodes)
      setResult(r.data)
      setMsg('Shortest path calculated by C++ Graph Engine')
    } catch (e) { setMsg('Error calculating route') }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Logistics Network</h2>
        <p className="text-slate-500 mt-1">Optimize delivery paths using C++ Dijkstra's algorithm.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="dashboard-card lg:col-span-1">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-5 bg-blue-600 rounded-full"></span>
            Path Parameters
          </h3>
          <form onSubmit={handleRoute} className="space-y-5">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Departure Point</label>
              <input className="input-field" value={nodes.from} onChange={e=>setNodes({...nodes,from:e.target.value})} required placeholder="e.g. Warehouse-A" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Destination Node</label>
              <input className="input-field" value={nodes.to} onChange={e=>setNodes({...nodes,to:e.target.value})} required placeholder="e.g. Terminal-C" />
            </div>
            <button className="btn-primary w-full h-12 bg-blue-600 hover:bg-blue-700" type="submit">Calculate Optimal Path</button>
          </form>
        </div>

        <div className="dashboard-card lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Navigation Logic Output</h3>
          {result ? (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-6 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-3xl">📍</div>
                <div>
                   <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Total Optimization Distance</p>
                   <p className="text-3xl font-black text-slate-900">{result.distance} Units</p>
                </div>
              </div>
              
              <div className="relative pl-6 space-y-4">
                <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-slate-200"></div>
                {result.path.map((p, i) => (
                  <div key={i} className="flex items-center gap-4 relative">
                    <div className={`w-3 h-3 rounded-full border-2 border-white ${i === 0 || i === result.path.length-1 ? 'bg-blue-600 scale-125' : 'bg-slate-400 shadow-sm'}`}></div>
                    <div className="bg-white border border-slate-100 px-4 py-2 rounded-lg shadow-sm flex-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block">Step {i+1}</span>
                      <span className="text-sm font-bold text-slate-800">{p}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-2xl">
              <p className="text-slate-400 text-sm font-medium italic">Enter nodes to visualize the graph-optimized route.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
