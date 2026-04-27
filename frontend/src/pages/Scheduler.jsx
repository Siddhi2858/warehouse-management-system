import { useState } from 'react'
import axios from 'axios'

export default function Scheduler() {
  const [data, setData] = useState({ n: 5, edges: [] })
  const [edge, setEdge] = useState({ from: '', to: '' })
  const [result, setResult] = useState(null)
  const [msg, setMsg] = useState('')

  const addEdge = () => {
    if (!edge.from || !edge.to) return
    setData({ ...data, edges: [...data.edges, { from: +edge.from, to: +edge.to }] })
    setEdge({ from: '', to: '' })
  }

  const handleSolve = async () => {
    try {
      const r = await axios.post('/api/scheduler/order', data)
      setResult(r.data.schedule)
      setMsg('Task sequence calculated by C++ Topological Engine')
    } catch (e) { setMsg('Error: Cycle detected or invalid input') }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Task Scheduler</h2>
        <p className="text-slate-500 mt-1">Dependency management using C++ Kahn's Algorithm (Topological Sort).</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="dashboard-card lg:col-span-1">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-5 bg-purple-600 rounded-full"></span>
            Dependency Configuration
          </h3>
          
          <div className="space-y-6">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Total Number of Tasks</label>
              <input type="number" className="input-field" value={data.n} onChange={e=>setData({...data, n:+e.target.value})} />
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-4">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Add Constraint (A → B)</p>
              <div className="grid grid-cols-2 gap-2">
                <input className="input-field text-center" placeholder="A" value={edge.from} onChange={e=>setEdge({...edge, from: e.target.value})} />
                <input className="input-field text-center" placeholder="B" value={edge.to} onChange={e=>setEdge({...edge, to: e.target.value})} />
              </div>
              <button onClick={addEdge} className="w-full py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-purple-600 hover:border-purple-300 transition-all">+ Add Dependency</button>
            </div>

            <div className="space-y-2 max-h-40 overflow-y-auto">
               {data.edges.map((ed, i) => (
                 <div key={i} className="flex items-center justify-between px-3 py-2 bg-white border border-slate-100 rounded-lg text-xs font-medium">
                    <span className="text-slate-400 font-bold">Task {ed.from}</span>
                    <span className="text-purple-400">→</span>
                    <span className="text-slate-800 font-bold">Task {ed.to}</span>
                 </div>
               ))}
            </div>

            <button onClick={handleSolve} className="btn-primary w-full h-12 bg-purple-600 hover:bg-purple-700 shadow-purple-100">Solve Dependencies</button>
          </div>
        </div>

        <div className="dashboard-card lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Calculated Execution Sequence</h3>
          {result ? (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-4">
                {result.map((id, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-white border-2 border-purple-100 rounded-2xl shadow-sm flex flex-col items-center justify-center relative group hover:border-purple-500 transition-all">
                       <span className="text-[10px] font-bold text-slate-300 absolute top-1 left-1.5">#{i+1}</span>
                       <span className="text-xl font-black text-slate-800">{id}</span>
                    </div>
                    {i < result.length - 1 && <span className="text-xl text-slate-300">→</span>}
                  </div>
                ))}
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Logic Flow Trace</h4>
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  The C++ engine analyzed the task dependencies and verified it as a **Directed Acyclic Graph (DAG)**. 
                  Using Kahn's algorithm, it successfully identified a linear ordering where each task is executed only after its prerequisites.
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-20 border-2 border-dashed border-slate-100 rounded-2xl">
               <span className="text-5xl mb-4 grayscale opacity-30">⏳</span>
               <p className="text-slate-400 text-sm font-medium italic">Configure dependencies and solve to view sequence.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
