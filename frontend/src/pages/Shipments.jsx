import { useEffect, useState } from 'react'
import axios from 'axios'

function HeapPyramid({ heap }) {
  if (!heap.length) return (
    <div className="flex flex-col items-center justify-center py-10 opacity-50">
      <span className="text-4xl mb-2">🏔️</span>
      <p className="text-slate-400 text-sm italic font-medium">Priority Heap is currently empty.</p>
    </div>
  )

  const levels = []
  let i = 0, level = 1
  while (i < heap.length) {
    levels.push(heap.slice(i, i + level))
    i += level; level *= 2
  }

  const maxPri = Math.max(...heap.map(s => s.priority))

  return (
    <div className="space-y-4 py-4">
      {levels.map((row, li) => (
        <div key={li} className="flex justify-center gap-3 flex-wrap">
          {row.map((s, si) => {
            const pct = s.priority / maxPri
            const colorClass = pct > 0.8 ? 'border-orange-500 text-orange-700 bg-orange-50' : 
                               pct > 0.5 ? 'border-indigo-400 text-indigo-700 bg-indigo-50' : 
                                           'border-slate-300 text-slate-600 bg-slate-50'
            return (
              <div key={si} className={`rounded-xl border-2 ${colorClass} px-4 py-2 text-center min-w-[90px] shadow-sm transition-all hover:scale-110 cursor-default relative`}>
                <div className="text-lg font-black">{s.priority}</div>
                <div className="text-[9px] font-bold uppercase tracking-tighter opacity-70 truncate">{s.name}</div>
                {li === 0 && <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">ROOT</span>}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default function Shipments() {
  const [heap, setHeap]       = useState([])
  const [msg, setMsg]         = useState({ text:'', type:'' })

  const flash = (text, type='success') => { setMsg({text, type}); setTimeout(() => setMsg({text:'', type:''}), 4000) }
  const load  = async () => {
    try {
      const r = await axios.get('/api/shipment');
      setHeap(r.data.shipments || []);
    } catch (e) { console.error(e) }
  }

  useEffect(() => { load() }, [])

  const handleDispatch = async () => {
    try {
      const r = await axios.delete('/api/shipment/dispatch');
      flash(`🚚 Successfully Dispatched Cargo: ${r.data.dispatched?.name || 'Unknown'}`);
      load();
    } catch (e) { flash('No shipments available to dispatch', 'error') }
  }

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Shipment Log</h2>
          <p className="text-slate-500 mt-1">Manage the priority queue of items moved from Inventory to Dispatch.</p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="text-right">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Queue</p>
             <p className="text-xl font-black text-slate-800">{heap.length} Items</p>
          </div>
          <button onClick={load} className="btn-primary bg-slate-100 !text-slate-600 hover:bg-slate-200 shadow-none border border-slate-200">🔄 Sync</button>
        </div>
      </div>

      {msg.text && (
        <div className={`p-4 rounded-xl border flex items-center gap-3 transition-all shadow-sm ${msg.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-indigo-50 border-indigo-200 text-indigo-700'}`}>
          <span className="text-xl">{msg.type === 'error' ? '⚠️' : '🚚'}</span>
          <p className="text-sm font-semibold">{msg.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Dispatch Operations */}
        <div className="dashboard-card lg:col-span-1 flex flex-col justify-between">
           <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-2 h-5 bg-slate-900 rounded-full"></span>
                Dispatch Control
              </h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                Items appear here once they are moved from the **Inventory Console**. 
                The C++ Max-Heap ensures the cargo with the highest priority rank is always at the top of the pyramid.
              </p>
           </div>
           
           <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Top Priority Cargo</span>
                <span className="badge bg-orange-100 text-orange-600">Urgent</span>
              </div>
              <p className="text-lg font-black text-slate-900 truncate">{heap[0]?.name || 'No Cargo Ready'}</p>
              <p className="text-xs text-slate-500 mt-1">{heap[0] ? `Destination: ${heap[0].destination}` : 'Awaiting inventory picking...'}</p>
           </div>

           <button onClick={handleDispatch} disabled={heap.length === 0} 
             className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200 disabled:opacity-30 disabled:grayscale">
              <span className="text-xl">🛫</span> Finalize & Dispatch Root
           </button>
        </div>

        {/* Priority Heap Visualizer */}
        <div className="dashboard-card lg:col-span-2">
           <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Priority Heap Visualization</h3>
                <p className="text-xs text-slate-400">Live memory structure of the C++ binary heap.</p>
              </div>
              <div className="flex gap-2 text-[10px] font-bold uppercase tracking-tight">
                 <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> High Priority</div>
                 <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span> Standard</div>
              </div>
           </div>
           
           <div className="bg-slate-50 rounded-2xl border border-slate-100 p-8 min-h-[340px] flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
              <HeapPyramid heap={heap} />
           </div>
        </div>
      </div>

      {/* Shipment Log Table */}
      <div className="dashboard-card !p-0 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
           <h3 className="font-bold text-slate-800">Operational Priority Log</h3>
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">O(n log n) Sort Complexity</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white">
                <th className="table-header">Rank</th>
                <th className="table-header">Priority</th>
                <th className="table-header">Cargo Name</th>
                <th className="table-header">Destination</th>
                <th className="table-header">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {heap.map((s, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="table-cell font-bold text-slate-400">#{(i + 1).toString().padStart(2, '0')}</td>
                  <td className="table-cell">
                    <span className={`px-3 py-1 rounded-lg font-black text-sm border shadow-sm ${i === 0 ? 'bg-orange-50 border-orange-200 text-orange-600' : 'bg-white border-slate-200 text-slate-600'}`}>
                      {s.priority}
                    </span>
                  </td>
                  <td className="table-cell font-semibold text-slate-900">{s.name}</td>
                  <td className="table-cell text-slate-500 font-medium">{s.destination}</td>
                  <td className="table-cell">
                    {i === 0 ? (
                      <span className="flex items-center gap-1.5 text-orange-600 font-bold text-[10px] uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-ping"></span> Dispatching Next
                      </span>
                    ) : (
                      <span className="text-slate-300 font-bold text-[10px] uppercase tracking-widest">In Queue</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {heap.length === 0 && (
            <div className="py-20 text-center flex flex-col items-center">
               <span className="text-4xl grayscale mb-3">🚚</span>
               <p className="text-slate-400 text-sm italic">The shipping queue is empty. Go to Inventory to dispatch stock.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
