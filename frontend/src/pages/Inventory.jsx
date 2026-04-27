import { useEffect, useState } from 'react'
import axios from 'axios'

function AVLNode({ node, x, y, level, xOffset }) {
  if (!node) return null
  const r = 18
  const childY = y + 60
  const gap    = xOffset / 2
  const bfColor = node.bf === 0 ? '#10b981' : Math.abs(node.bf) === 1 ? '#f59e0b' : '#ef4444'

  return (
    <g>
      {node.left && (
        <line x1={x} y1={y} x2={x - gap} y2={childY} stroke="#cbd5e1" strokeWidth={1.5} />
      )}
      {node.right && (
        <line x1={x} y1={y} x2={x + gap} y2={childY} stroke="#cbd5e1" strokeWidth={1.5} />
      )}
      <circle cx={x} cy={y} r={r} fill="white" stroke="#4f46e5" strokeWidth={2.5} />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle"
        fill="#1e293b" fontSize={9} fontWeight="700">{node.id}</text>
      <text x={x} y={y + 25} textAnchor="middle" fill={bfColor} fontSize={7} fontWeight="bold">bf:{node.bf}</text>
      <AVLNode node={node.left}  x={x - gap} y={childY} level={level+1} xOffset={gap} />
      <AVLNode node={node.right} x={x + gap} y={childY} level={level+1} xOffset={gap} />
    </g>
  )
}

export default function Inventory() {
  const [products, setProducts] = useState([])
  const [tree, setTree]         = useState(null)
  const [form, setForm]         = useState({ id:'', name:'', category:'', weight:'', value:'', quantity:'', zone:'A' })
  const [msg, setMsg]           = useState({ text: '', type: '' })
  
  const [modal, setModal] = useState({ open: false, item: null, priority: 50 })
  const [shipments, setShipments] = useState([])

  const flash = (text, type='success') => { setMsg({text, type}); setTimeout(() => setMsg({text:'', type:''}), 4000) }

  const load = async () => {
    try {
      const [r, t, s] = await Promise.all([
        axios.get('/api/inventory'),
        axios.get('/api/inventory/tree'),
        axios.get('/api/shipment')
      ]);
      setProducts(r.data.products);
      setTree(t.data.tree);
      setShipments(s.data.shipments || []);
    } catch (e) { console.error(e) }
  }

  useEffect(() => { load() }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      const r = await axios.post('/api/inventory', { ...form, id: +form.id, weight: +form.weight, value: +form.value, quantity: +form.quantity })
      setTree(r.data.tree);
      setForm({ id:'', name:'', category:'', weight:'', value:'', quantity:'', zone:'A' })
      load();
      flash('Product processed by C++ AVL Engine');
    } catch (e) { flash(e.response?.data?.error || e.message, 'error') }
  }

  const confirmShip = async () => {
    const pVal = parseInt(modal.priority);
    // Optimistically close modal to fulfill "should get close" immediately
    const targetItem = modal.item;
    setModal({ open: false, item: null, priority: 50 });
    
    try {
      await axios.post('/api/inventory/ship-item', { 
        id: targetItem.id, 
        priority: pVal
      });
      load();
      flash(`🚀 Shipped ${targetItem.name} with Priority ${pVal}!`);
    } catch (e) { 
      flash(e.response?.data?.error || 'Insufficient stock', 'error');
      load(); // Reload to sync state if failed
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/inventory/${id}`);
      load();
      flash('🗑️ Product removed from system');
    } catch (e) { console.error(e) }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      {modal.open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="p-8 pb-0">
                <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center text-3xl mb-6">🛫</div>
                <h3 className="text-2xl font-black text-slate-900">Authorize Dispatch</h3>
                <p className="text-slate-500 mt-2">You are moving <span className="font-bold text-slate-800">{modal.item.name}</span> to shipping.</p>
              </div>

              <div className="p-8 space-y-6">
                 <div>
                    <div className="flex justify-between items-end mb-4">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Priority Rank</label>
                      <span className="text-3xl font-black text-orange-600">{modal.priority}</span>
                    </div>
                    <input type="range" min="1" max="100" value={modal.priority} onChange={e=>setModal({...modal, priority: e.target.value})} 
                      className="w-full accent-orange-500 h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer" />
                 </div>

                 <div className="grid grid-cols-2 gap-4 pt-4">
                    <button onClick={()=>setModal({open:false, item:null, priority:50})} className="py-3 px-6 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-colors">Cancel</button>
                    <button onClick={confirmShip} className="py-4 px-6 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95">Confirm Ship</button>
                 </div>
              </div>
           </div>
        </div>
      )}

      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Inventory Management</h2>
          <p className="text-slate-500 mt-1">Manage warehouse stock with C++ optimized AVL Tree balancing.</p>
        </div>
      </div>

      {msg.text && (
        <div className={`p-4 rounded-xl border flex items-center gap-3 transition-all shadow-sm ${msg.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-indigo-50 border-indigo-200 text-indigo-700'}`}>
          <span className="text-xl">{msg.type === 'error' ? '⚠️' : '🎯'}</span>
          <p className="text-sm font-semibold">{msg.text}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="dashboard-card lg:col-span-1">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-5 bg-indigo-600 rounded-full"></span>
            Add Stock Item
          </h3>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Product Name</label>
                <input className="input-field" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required placeholder="e.g. Industrial Drill" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">SKU / ID</label>
                <input className="input-field" value={form.id} onChange={e=>setForm({...form,id:e.target.value})} required placeholder="1001" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Zone</label>
                <select className="input-field" value={form.zone} onChange={e=>setForm({...form,zone:e.target.value})}>
                  {['A','B','C','D'].map(z => <option key={z}>{z}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Quantity</label>
                <input className="input-field" type="number" value={form.quantity} onChange={e=>setForm({...form,quantity:e.target.value})} placeholder="0" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Value ($)</label>
                <input className="input-field" type="number" value={form.value} onChange={e=>setForm({...form,value:e.target.value})} placeholder="0.00" />
              </div>
            </div>
            <button className="btn-primary w-full mt-4 h-12" type="submit">Process & Insert</button>
          </form>
        </div>

        <div className="dashboard-card lg:col-span-2 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-5 bg-green-500 rounded-full"></span>
            C++ AVL Core Visualization
          </h3>
          <div className="flex-1 bg-slate-50 rounded-xl border border-slate-100 relative overflow-hidden flex items-center justify-center p-4">
            {tree ? (
              <svg width="100%" height="240" viewBox="0 0 600 240">
                <AVLNode node={tree} x={300} y={40} level={0} xOffset={120} />
              </svg>
            ) : (
              <div className="text-center">
                <p className="text-slate-400 text-sm italic">Engine memory is clear.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="dashboard-card overflow-hidden !p-0">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-bold text-slate-800">Stock Directory</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-header">SKU / ID</th>
                <th className="table-header">Product Info</th>
                <th className="table-header">Quantity</th>
                <th className="table-header">Total Value</th>
                <th className="table-header">Zone</th>
                <th className="table-header text-right pr-10">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="table-cell font-mono font-bold text-indigo-600">{p.id}</td>
                  <td className="table-cell font-semibold text-slate-900">{p.name}</td>
                  <td className="table-cell">
                    <span className={`px-2 py-1 rounded text-[11px] font-bold ${p.quantity < 5 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                      {p.quantity} Units
                    </span>
                  </td>
                  <td className="table-cell font-bold text-slate-900">${p.value}</td>
                  <td className="table-cell">
                    <div className="w-6 h-6 bg-slate-100 rounded text-[10px] flex items-center justify-center font-bold text-slate-600 border border-slate-200">{p.zone}</div>
                  </td>
                  <td className="table-cell text-right pr-6 space-x-3">
                    {shipments.some(s => s.name === p.name) ? (
                      <span className="text-[10px] font-bold text-orange-500 uppercase bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">In Queue</span>
                    ) : (
                      <button onClick={() => setModal({open:true, item:p, priority:50})} className="text-indigo-600 font-bold text-xs hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-all">🚀 Ship Item</button>
                    )}
                    <button onClick={() => handleDelete(p.id)} className="text-slate-400 hover:text-red-500 transition-colors">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
